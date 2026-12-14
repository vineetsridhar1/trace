import type { Context } from "../context.js";
import type {
  AgentStatus,
  CodingTool,
  ConvertSessionGroupInput,
  DesignElementStylesInput,
  SessionFilters,
  StartSessionInput,
  UpdateSessionDefaultsInput,
} from "@trace/gql";
import type { CodingTool as CodingToolEnum } from "@prisma/client";
import { sessionPullRequestService } from "../services/session-pull-request.js";
import { sessionService } from "../services/session.js";
import { sessionRouter } from "../lib/session-router.js";
import { runtimeAccessService } from "../services/runtime-access.js";
import { BUILTIN_SLASH_COMMANDS, type BridgeSkillInfo } from "@trace/shared";
import { prisma } from "../lib/db.js";
import { AuthenticationError, toGraphQLError } from "../lib/errors.js";
import { pubsub, topics } from "../lib/pubsub.js";
import { assertOrgAccess, requireOrgContext } from "../lib/require-org.js";
import {
  deriveSessionGroupStatus,
  type SessionGroupStatusSource,
} from "../lib/session-group-status.js";
import { assertChannelAccess, assertScopeAccess, canViewSessionGroup } from "../services/access.js";
import { designCommitPreviewUrl } from "../lib/design-preview-url.js";
import { animationCommitPreviewUrl } from "../lib/animation-preview-url.js";
import { sessionMessageService } from "../services/session-message.js";
import { resolveActor } from "../services/actor.js";

export const sessionQueries = {
  sessionGroupPullRequestStatuses: (_: unknown, args: { ids: string[] }, ctx: Context) =>
    sessionPullRequestService.getStatuses(args.ids, requireOrgContext(ctx), ctx.userId),
  sessionGroups: (
    _: unknown,
    args: {
      channelId: string;
      archived?: boolean | null;
      status?: string | null;
      includeActiveMerged?: boolean | null;
    },
    ctx: Context,
  ) => {
    return sessionService.listGroups(args.channelId, requireOrgContext(ctx), ctx.userId, {
      archived: args.archived ?? undefined,
      status: args.status ?? undefined,
      includeActiveMerged: args.includeActiveMerged ?? undefined,
    });
  },
  appSessionGroups: (
    _: unknown,
    args: { organizationId: string; includeArchived?: boolean | null },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    return sessionService.listAppGroups(
      args.organizationId,
      ctx.userId,
      args.includeArchived ?? false,
    );
  },
  designSessionGroups: (
    _: unknown,
    args: { organizationId: string; includeArchived?: boolean | null },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    return sessionService.listDesignGroups(
      args.organizationId,
      ctx.userId,
      args.includeArchived ?? false,
    );
  },
  pdfSessionGroups: (
    _: unknown,
    args: { organizationId: string; includeArchived?: boolean | null },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    return sessionService.listPdfGroups(
      args.organizationId,
      ctx.userId,
      args.includeArchived ?? false,
    );
  },
  animationSessionGroups: (
    _: unknown,
    args: { organizationId: string; includeArchived?: boolean | null },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    return sessionService.listAnimationGroups(
      args.organizationId,
      ctx.userId,
      args.includeArchived ?? false,
    );
  },
  sessionGroup: (_: unknown, args: { id: string }, ctx: Context) => {
    return sessionService.getGroup(args.id, requireOrgContext(ctx), ctx.userId);
  },
  hiddenSessionTabs: (_: unknown, args: { sessionGroupId: string }, ctx: Context) =>
    sessionService.listHiddenTabs(args.sessionGroupId, requireOrgContext(ctx), ctx.userId),
  sessions: (
    _: unknown,
    args: { organizationId: string; filters?: SessionFilters },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    const filters = args.filters ? { ...args.filters } : undefined;
    return sessionService.list(args.organizationId, ctx.userId, filters);
  },
  session: (_: unknown, args: { id: string }, ctx: Context) => {
    return sessionService.get(args.id, requireOrgContext(ctx), ctx.userId);
  },
  sessionMessages: async (
    _: unknown,
    args: {
      sessionId: string;
      before?: Date | null;
      beforeMessageId?: string | null;
      limit?: number | null;
    },
    ctx: Context,
  ) => {
    await assertScopeAccess("session", args.sessionId, ctx.userId, requireOrgContext(ctx));
    return sessionMessageService.list(
      args.sessionId,
      args.before ?? undefined,
      args.beforeMessageId ?? undefined,
      args.limit ?? undefined,
    );
  },
  mySessions: (
    _: unknown,
    args: {
      organizationId: string;
      agentStatus?: AgentStatus | null;
      includeMerged?: boolean | null;
      includeArchived?: boolean | null;
    },
    ctx: Context,
  ) => {
    assertOrgAccess(ctx, args.organizationId);
    return sessionService.listByUser(args.organizationId, ctx.userId, {
      agentStatus: args.agentStatus ?? undefined,
      includeMerged: args.includeMerged ?? true,
      includeArchived: args.includeArchived ?? true,
    });
  },
  searchSessions: (
    _: unknown,
    args: { query: string; channelId?: string | null },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.search(orgId, ctx.userId, args.query, args.channelId ?? undefined);
  },
  availableSessionRuntimes: (_: unknown, args: { sessionId: string }, ctx: Context) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.listAvailableRuntimes(args.sessionId, orgId, ctx.userId);
  },
  availableRuntimes: (
    _: unknown,
    args: { tool: CodingToolEnum; sessionGroupId?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.listRuntimesForTool(
      args.tool,
      orgId,
      ctx.userId,
      args.sessionGroupId ?? undefined,
    );
  },
  repoBranches: (
    _: unknown,
    args: { repoId: string; runtimeInstanceId?: string | null; sessionGroupId?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.listBranches(
      args.repoId,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
      args.sessionGroupId ?? undefined,
    );
  },
  repoWorktrees: (
    _: unknown,
    args: { repoId: string; runtimeInstanceId?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.listRepoWorktrees(
      args.repoId,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  sessionGroupFiles: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.listFiles(args.sessionGroupId, orgId, ctx.userId);
  },
  sessionGroupFileTree: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.listFileTree(args.sessionGroupId, orgId, ctx.userId);
  },
  sessionGroupDirectoryEntries: (
    _: unknown,
    args: { sessionGroupId: string; directoryPath: string; depth?: number | null },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.listDirectoryEntries(
      args.sessionGroupId,
      args.directoryPath,
      args.depth ?? undefined,
      orgId,
      ctx.userId,
    );
  },
  sessionGroupFileContent: (
    _: unknown,
    args: { sessionGroupId: string; filePath: string },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.readFile(args.sessionGroupId, args.filePath, orgId, ctx.userId);
  },
  pdfSessionPreviewUrl: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.pdfPreviewUrl(args.sessionGroupId, orgId, ctx.userId);
  },
  pdfSessionDownloadUrl: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.pdfDownloadUrl(args.sessionGroupId, orgId, ctx.userId);
  },
  sessionGroupFileContentWithSource: (
    _: unknown,
    args: { sessionGroupId: string; filePath: string },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.readFileWithSource(args.sessionGroupId, args.filePath, orgId, ctx.userId);
  },
  designElementTextSource: async (
    _: unknown,
    args: { sessionGroupId: string; filePath: string; elementId: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.readDesignElementTextSource(
        args.sessionGroupId,
        args.filePath,
        args.elementId,
        requireOrgContext(ctx),
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  designElementStyleSource: async (
    _: unknown,
    args: { sessionGroupId: string; elementId: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.readDesignElementStyleSource(
        args.sessionGroupId,
        args.elementId,
        requireOrgContext(ctx),
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  sessionGroupBranchDiff: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.branchDiff(args.sessionGroupId, orgId, ctx.userId);
  },
  sessionGroupFileAtRef: (
    _: unknown,
    args: { sessionGroupId: string; filePath: string; ref: string },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    return sessionService.readFileAtRef(
      args.sessionGroupId,
      args.filePath,
      args.ref,
      orgId,
      ctx.userId,
    );
  },
  linkedCheckoutStatus: (
    _: unknown,
    args: { sessionGroupId: string; repoId: string; runtimeInstanceId?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.getLinkedCheckoutStatus(
      args.sessionGroupId,
      args.repoId,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  linkedCheckoutChangedFile: (
    _: unknown,
    args: {
      sessionGroupId: string;
      repoId: string;
      filePath: string;
      runtimeInstanceId?: string | null;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.getLinkedCheckoutChangedFile(
      args.sessionGroupId,
      args.repoId,
      args.filePath,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  sessionGroupWorktreeChanges: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.listWorktreeChanges(args.sessionGroupId, orgId, ctx.userId);
  },
  sessionSlashCommands: async (_: unknown, args: { sessionId: string }, ctx: Context) => {
    if (!ctx.userId) throw new AuthenticationError();

    const orgId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, orgId);
    const session = await prisma.session.findFirst({
      where: { id: args.sessionId, organizationId: orgId },
      select: {
        id: true,
        tool: true,
        workdir: true,
        sessionGroupId: true,
        connection: true,
        sessionGroup: { select: { connection: true, workdir: true } },
      },
    });
    if (!session || session.tool === "pi") return [];

    const runtimeConnection = session.sessionGroup
      ? session.sessionGroup.connection
      : session.connection;
    const runtimeInstanceId =
      runtimeConnection &&
      typeof runtimeConnection === "object" &&
      !Array.isArray(runtimeConnection) &&
      typeof (runtimeConnection as { runtimeInstanceId?: unknown }).runtimeInstanceId === "string"
        ? ((runtimeConnection as { runtimeInstanceId?: string }).runtimeInstanceId ?? null)
        : null;
    const boundRuntime = sessionRouter.getRuntimeForSession(args.sessionId);
    const runtime = runtimeInstanceId
      ? sessionRouter.getRuntimeMetadata(runtimeInstanceId, orgId)
      : session.sessionGroup
        ? null
        : boundRuntime;

    // Try to get skills from bridge
    let skills: BridgeSkillInfo[] = [];
    let canUseBridgeSkills = true;
    if (runtimeInstanceId) {
      const access = await runtimeAccessService.getAccessState({
        userId: ctx.userId,
        organizationId: orgId,
        runtimeInstanceId,
        sessionGroupId: session.sessionGroupId ?? undefined,
      });
      canUseBridgeSkills = access.hostingMode !== "local" || access.allowed;
    }
    if (runtime && canUseBridgeSkills) {
      try {
        skills = await sessionRouter.listSkills(runtime.key, args.sessionId, {
          workdirHint: session.sessionGroup?.workdir ?? session.workdir ?? undefined,
          includeUserSkills: true,
          includeProjectSkills: true,
        });
      } catch {
        skills = [];
      }
    }

    // Merge built-in commands with bridge skills
    const commands: Array<{ name: string; description: string; source: string; category: string }> =
      [];

    const builtins =
      session.tool === "claude_code"
        ? BUILTIN_SLASH_COMMANDS
        : BUILTIN_SLASH_COMMANDS.filter((cmd) => cmd.category === "special");
    for (const cmd of builtins) {
      commands.push({
        name: cmd.name,
        description: cmd.description,
        source: "builtin",
        category: cmd.category,
      });
    }

    // Add bridge skills
    for (const skill of skills) {
      commands.push({
        name: skill.name,
        description: skill.description,
        source: skill.source === "user" ? "user_skill" : "project_skill",
        category: "passthrough",
      });
    }

    return commands;
  },
};

export const sessionMutations = {
  startSession: async (_: unknown, args: { input: StartSessionInput }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    if (args.input.channelId) {
      await assertChannelAccess(args.input.channelId, ctx.userId, orgId);
    }
    return sessionService.start({
      ...args.input,
      imageKeys: args.input.attachmentKeys ?? undefined,
      organizationId: orgId,
      createdById: ctx.userId,
      actorType: ctx.actorType,
      clientSource: ctx.clientSource,
    });
  },
  convertSessionGroup: (_: unknown, args: { input: ConvertSessionGroupInput }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    if (!ctx.userId) throw new AuthenticationError();
    return sessionService.convertGroup({
      ...args.input,
      organizationId: orgId,
      actorId: ctx.userId,
      actorType: ctx.actorType,
    });
  },
  importWorktree: (
    _: unknown,
    args: { sessionId: string; worktreePath: string; branch?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    return sessionService.importWorktree(
      args.sessionId,
      args.worktreePath,
      requireOrgContext(ctx),
      ctx.userId,
      args.branch ?? undefined,
    );
  },
  forkSession: (_: unknown, args: { eventId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    if (!ctx.userId) throw new AuthenticationError();
    return sessionService.forkSession({
      eventId: args.eventId,
      organizationId: orgId,
      createdById: ctx.userId,
      actorType: ctx.actorType,
      clientSource: ctx.clientSource,
    });
  },
  runSession: async (
    _: unknown,
    args: { id: string; prompt?: string | null; interactionMode?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.run(args.id, args.prompt, args.interactionMode ?? undefined, {
        userId: ctx.userId,
        organizationId: requireOrgContext(ctx),
        clientSource: ctx.clientSource,
        actorType: ctx.actorType,
      });
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  terminateSession: async (_: unknown, args: { id: string }, ctx: Context) => {
    await assertScopeAccess("session", args.id, ctx.userId, requireOrgContext(ctx));
    return sessionService.terminate(args.id, ctx.actorType, ctx.userId);
  },
  dismissSession: async (_: unknown, args: { id: string }, ctx: Context) => {
    await assertScopeAccess("session", args.id, ctx.userId, requireOrgContext(ctx));
    return sessionService.dismiss(args.id, ctx.actorType, ctx.userId);
  },
  deleteSession: async (_: unknown, args: { id: string }, ctx: Context) => {
    await assertScopeAccess("session", args.id, ctx.userId, requireOrgContext(ctx));
    return sessionService.delete(args.id, ctx.actorType, ctx.userId);
  },
  archiveSessionGroup: (_: unknown, args: { id: string }, ctx: Context) => {
    return sessionService.archiveGroup(args.id, requireOrgContext(ctx), ctx.actorType, ctx.userId);
  },
  linkSessionPullRequest: async (
    _: unknown,
    args: { sessionId: string; prUrl: string },
    ctx: Context,
  ) => {
    const organizationId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, organizationId);
    try {
      return await sessionService.linkPullRequest({
        sessionId: args.sessionId,
        prUrl: args.prUrl,
        organizationId,
        actorId: ctx.userId,
      });
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  renameSessionGroup: (_: unknown, args: { id: string; name: string }, ctx: Context) => {
    return sessionService.renameGroup(
      args.id,
      requireOrgContext(ctx),
      args.name,
      ctx.actorType,
      ctx.userId,
    );
  },
  updateSessionGroupVisibility: (
    _: unknown,
    args: { id: string; visibility: "public" | "private" },
    ctx: Context,
  ) => {
    return sessionService.updateGroupVisibility(
      args.id,
      requireOrgContext(ctx),
      args.visibility,
      ctx.actorType,
      ctx.userId,
    );
  },
  deleteSessionGroup: (_: unknown, args: { id: string }, ctx: Context) => {
    return sessionService.deleteGroup(args.id, requireOrgContext(ctx), ctx.actorType, ctx.userId);
  },
  updateSessionConfig: (
    _: unknown,
    args: {
      sessionId: string;
      tool?: CodingTool | null;
      model?: string | null;
      reasoningEffort?: string | null;
      hosting?: string | null;
      runtimeInstanceId?: string | null;
      designSystemVersionId?: string | null;
    },
    ctx: Context,
  ) => {
    return sessionService.updateConfig(
      args.sessionId,
      requireOrgContext(ctx),
      {
        tool: args.tool ?? undefined,
        model: args.model ?? undefined,
        reasoningEffort: args.reasoningEffort ?? undefined,
        hosting: args.hosting ?? undefined,
        runtimeInstanceId: args.runtimeInstanceId ?? undefined,
        designSystemVersionId: args.designSystemVersionId,
      },
      ctx.actorType,
      ctx.userId,
    );
  },
  updateSessionDefaults: (
    _: unknown,
    args: { input: UpdateSessionDefaultsInput },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    return sessionService.updateDefaults(ctx.userId, args.input);
  },
  hideSessionTab: async (_: unknown, args: { sessionId: string }, ctx: Context) => {
    if (!ctx.userId) throw new AuthenticationError();
    const organizationId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, organizationId);
    return sessionService.hideTab(args.sessionId, organizationId, ctx.userId, ctx.actorType);
  },
  restoreSessionTab: async (_: unknown, args: { sessionId: string }, ctx: Context) => {
    if (!ctx.userId) throw new AuthenticationError();
    const organizationId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, organizationId);
    return sessionService.restoreTab(args.sessionId, organizationId, ctx.userId, ctx.actorType);
  },
  sendSessionMessage: async (
    _: unknown,
    args: {
      sessionId: string;
      text: string;
      attachmentKeys?: string[] | null;
      imageKeys?: string[] | null;
      interactionMode?: string | null;
      clientMutationId?: string | null;
    },
    ctx: Context,
  ) => {
    await assertScopeAccess("session", args.sessionId, ctx.userId, requireOrgContext(ctx));
    try {
      return await sessionService.sendMessage({
        sessionId: args.sessionId,
        text: args.text,
        imageKeys: args.attachmentKeys ?? args.imageKeys ?? undefined,
        actorType: ctx.actorType,
        actorId: ctx.userId,
        interactionMode: args.interactionMode ?? undefined,
        clientMutationId: args.clientMutationId ?? undefined,
        clientSource: ctx.clientSource,
        restoreClosedTab: true,
      });
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  attachDesignToSession: async (
    _: unknown,
    args: { sessionId: string; designSessionGroupId: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    await assertScopeAccess("session", args.sessionId, ctx.userId, requireOrgContext(ctx));
    try {
      return await sessionService.attachDesignToSession({
        sessionId: args.sessionId,
        designSessionGroupId: args.designSessionGroupId,
        organizationId: requireOrgContext(ctx),
        userId: ctx.userId,
        actorType: ctx.actorType,
        clientSource: ctx.clientSource,
      });
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  retrySessionConnection: (_: unknown, args: { sessionId: string }, ctx: Context) => {
    return sessionService.retryConnection(
      args.sessionId,
      requireOrgContext(ctx),
      ctx.actorType,
      ctx.userId,
    );
  },
  retrySessionGroupSetup: (_: unknown, args: { id: string }, ctx: Context) => {
    return sessionService.retrySessionGroupSetup(
      args.id,
      requireOrgContext(ctx),
      ctx.actorType,
      ctx.userId,
    );
  },
  moveSessionToRuntime: (
    _: unknown,
    args: {
      sessionId: string;
      runtimeInstanceId: string;
      conflictStrategy?: "COMMIT" | "DISCARD" | null;
      commitMessage?: string | null;
    },
    ctx: Context,
  ) => {
    return sessionService
      .moveToRuntime(
        args.sessionId,
        args.runtimeInstanceId,
        requireOrgContext(ctx),
        ctx.actorType,
        ctx.userId,
        {
          conflictStrategy: args.conflictStrategy?.toLowerCase() as
            | "commit"
            | "discard"
            | undefined,
          commitMessage: args.commitMessage,
        },
      )
      .catch((error: unknown) => {
        throw toGraphQLError(error);
      });
  },
  moveSessionToCloud: (
    _: unknown,
    args: {
      sessionId: string;
      conflictStrategy?: "COMMIT" | "DISCARD" | null;
      commitMessage?: string | null;
    },
    ctx: Context,
  ) => {
    return sessionService
      .moveToCloud(args.sessionId, requireOrgContext(ctx), ctx.actorType, ctx.userId, {
        conflictStrategy: args.conflictStrategy?.toLowerCase() as "commit" | "discard" | undefined,
        commitMessage: args.commitMessage,
      })
      .catch((error: unknown) => {
        throw toGraphQLError(error);
      });
  },
  saveSessionGroupFile: (
    _: unknown,
    args: { sessionGroupId: string; filePath: string; content: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.saveFile(
      args.sessionGroupId,
      args.filePath,
      args.content,
      orgId,
      ctx.userId,
    );
  },
  updatePdfSessionFormat: (
    _: unknown,
    args: { sessionGroupId: string; width: number; height: number; unit: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    return sessionService.updatePdfFormat(
      args.sessionGroupId,
      { width: args.width, height: args.height, unit: args.unit },
      requireOrgContext(ctx),
      ctx.userId,
    );
  },
  requestPdfSessionExport: (_: unknown, args: { sessionGroupId: string }, ctx: Context) => {
    return sessionService.requestPdfExport(args.sessionGroupId, requireOrgContext(ctx), ctx.userId);
  },
  updateDesignElementText: async (
    _: unknown,
    args: {
      sessionGroupId: string;
      filePath: string;
      elementId: string;
      text: string;
      expectedSourceHash: string;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.updateDesignElementText(
        args,
        requireOrgContext(ctx),
        ctx.actorType,
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  updateDesignElementStyles: async (
    _: unknown,
    args: {
      sessionGroupId: string;
      elementId: string;
      styles: DesignElementStylesInput;
      expectedSourceHash: string;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.updateDesignElementStyles(
        args,
        requireOrgContext(ctx),
        ctx.actorType,
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  saveManualElementEdit: async (
    _: unknown,
    args: {
      sessionGroupId: string;
      input: {
        filePath: string;
        elementId: string;
        text?: string | null;
        expectedTextSourceHash?: string | null;
        styles?: DesignElementStylesInput | null;
        expectedStyleSourceHash?: string | null;
      };
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.saveManualElementEdit(
        { sessionGroupId: args.sessionGroupId, ...args.input },
        requireOrgContext(ctx),
        ctx.actorType,
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  saveManualElementEdits: async (
    _: unknown,
    args: {
      sessionGroupId: string;
      inputs: Array<{
        filePath: string;
        elementId: string;
        text?: string | null;
        expectedTextSourceHash?: string | null;
        styles?: DesignElementStylesInput | null;
        expectedStyleSourceHash?: string | null;
      }>;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    try {
      return await sessionService.saveManualElementEdits(
        args.sessionGroupId,
        args.inputs,
        requireOrgContext(ctx),
        ctx.actorType,
        ctx.userId,
      );
    } catch (error) {
      throw toGraphQLError(error);
    }
  },
  commitSessionGroupFileChanges: (
    _: unknown,
    args: { sessionGroupId: string; message?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.commitFileChanges(
      args.sessionGroupId,
      args.message ?? undefined,
      orgId,
      ctx.userId,
    );
  },
  revertSessionGroupFileChange: (
    _: unknown,
    args: { sessionGroupId: string; filePath: string },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.revertFileChange(args.sessionGroupId, args.filePath, orgId, ctx.userId);
  },
  linkLinkedCheckoutRepo: (
    _: unknown,
    args: {
      sessionGroupId: string;
      repoId: string;
      localPath: string;
      runtimeInstanceId?: string | null;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.linkLinkedCheckoutRepo(
      args.sessionGroupId,
      args.repoId,
      args.localPath,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  syncLinkedCheckout: (
    _: unknown,
    args: {
      sessionGroupId: string;
      repoId: string;
      branch: string;
      runtimeInstanceId?: string | null;
      commitSha?: string | null;
      autoSyncEnabled?: boolean | null;
      conflictStrategy?: "DISCARD" | "COMMIT" | "REBASE" | "STASH" | null;
      commitMessage?: string | null;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.syncLinkedCheckout(
      args.sessionGroupId,
      args.repoId,
      args.branch,
      orgId,
      ctx.userId,
      {
        runtimeInstanceId: args.runtimeInstanceId ?? undefined,
        commitSha: args.commitSha ?? undefined,
        autoSyncEnabled: args.autoSyncEnabled ?? undefined,
        conflictStrategy:
          args.conflictStrategy === "DISCARD"
            ? "discard"
            : args.conflictStrategy === "COMMIT"
              ? "commit"
              : args.conflictStrategy === "REBASE"
                ? "rebase"
                : args.conflictStrategy === "STASH"
                  ? "stash"
                  : undefined,
        commitMessage: args.commitMessage ?? undefined,
      },
    );
  },
  commitLinkedCheckoutChanges: (
    _: unknown,
    args: {
      sessionGroupId: string;
      repoId: string;
      runtimeInstanceId?: string | null;
      message?: string | null;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.commitLinkedCheckoutChanges(
      args.sessionGroupId,
      args.repoId,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
      args.message ?? undefined,
    );
  },
  restoreLinkedCheckout: (
    _: unknown,
    args: { sessionGroupId: string; repoId: string; runtimeInstanceId?: string | null },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.restoreLinkedCheckout(
      args.sessionGroupId,
      args.repoId,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  setLinkedCheckoutAutoSync: (
    _: unknown,
    args: {
      sessionGroupId: string;
      repoId: string;
      enabled: boolean;
      runtimeInstanceId?: string | null;
    },
    ctx: Context,
  ) => {
    if (!ctx.userId) throw new AuthenticationError();
    const orgId = requireOrgContext(ctx);
    return sessionService.setLinkedCheckoutAutoSync(
      args.sessionGroupId,
      args.repoId,
      args.enabled,
      orgId,
      ctx.userId,
      args.runtimeInstanceId ?? undefined,
    );
  },
  queueSessionMessage: async (
    _: unknown,
    args: {
      sessionId: string;
      text: string;
      attachmentKeys?: string[] | null;
      imageKeys?: string[] | null;
      interactionMode?: string | null;
    },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, orgId);
    return sessionService.queueMessage({
      sessionId: args.sessionId,
      text: args.text,
      imageKeys: args.attachmentKeys ?? args.imageKeys ?? undefined,
      actorId: ctx.userId,
      actorType: ctx.actorType,
      interactionMode: args.interactionMode ?? undefined,
      organizationId: orgId,
      clientSource: ctx.clientSource,
      restoreClosedTab: true,
    });
  },
  removeQueuedMessage: async (_: unknown, args: { id: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    const sessionId = await sessionService.getQueuedMessageSessionId(args.id, orgId);
    await assertScopeAccess("session", sessionId, ctx.userId, orgId);
    return sessionService.removeQueuedMessage(args.id, ctx.userId, orgId);
  },
  steerQueuedMessage: async (_: unknown, args: { id: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    const sessionId = await sessionService.getQueuedMessageSessionId(args.id, orgId);
    await assertScopeAccess("session", sessionId, ctx.userId, orgId);
    return sessionService.steerQueuedMessage(args.id, ctx.userId, orgId);
  },
  updateQueuedMessage: async (_: unknown, args: { id: string; text: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    const sessionId = await sessionService.getQueuedMessageSessionId(args.id, orgId);
    await assertScopeAccess("session", sessionId, ctx.userId, orgId);
    return sessionService.updateQueuedMessage(args.id, args.text, ctx.userId, orgId);
  },
  clearQueuedMessages: async (_: unknown, args: { sessionId: string }, ctx: Context) => {
    const orgId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, orgId);
    return sessionService.clearQueuedMessages(args.sessionId, ctx.userId, orgId);
  },
  reorderQueuedMessages: async (
    _: unknown,
    args: { sessionId: string; ids: string[] },
    ctx: Context,
  ) => {
    const orgId = requireOrgContext(ctx);
    await assertScopeAccess("session", args.sessionId, ctx.userId, orgId);
    return sessionService.reorderQueuedMessages(args.sessionId, args.ids, ctx.userId, orgId);
  },
};

export const sessionTypeResolvers = {
  SessionGroup: {
    designPreviewUrl: (group: { id: string; designPreviewKey?: string | null }) =>
      group.designPreviewKey ? designCommitPreviewUrl(group.id) : null,
    animationPreviewUrl: (group: { id: string; animationPreviewKey?: string | null }) =>
      group.animationPreviewKey ? animationCommitPreviewUrl(group.id) : null,
    status: async (
      group: {
        id: string;
        prUrl?: string | null;
        archivedAt?: string | Date | null;
        sessions?: SessionGroupStatusSource[];
      },
      _args: unknown,
      ctx: Context,
    ) => {
      const sessions = Array.isArray(group.sessions)
        ? group.sessions
        : ((
            (await ctx.sessionGroupLoader.load(group.id)) as {
              sessions?: SessionGroupStatusSource[];
            } | null
          )?.sessions ?? []);
      return deriveSessionGroupStatus(sessions, group.archivedAt ?? null, group.prUrl ?? null);
    },
    sessions: async (group: { id: string; sessions?: unknown[] }, _args: unknown, ctx: Context) => {
      if (Array.isArray(group.sessions)) return group.sessions;
      return (
        ((await ctx.sessionGroupLoader.load(group.id)) as { sessions?: unknown[] } | null)
          ?.sessions ?? []
      );
    },
    reviews: async (group: { id: string }) => {
      return prisma.review.findMany({
        where: { sourceSessionGroupId: group.id, status: "open" },
        orderBy: { updatedAt: "desc" },
      });
    },
    owner: async (
      group: { owner?: unknown; ownerUser?: unknown; ownerUserId?: string },
      _args: unknown,
      ctx: Context,
    ) => {
      if (group.owner) return group.owner;
      if (group.ownerUser) return group.ownerUser;
      if (!group.ownerUserId) return null;
      return ctx.userLoader.load(group.ownerUserId);
    },
    forkedFromSessionGroup: async (
      group: { forkedFromSessionGroup?: unknown; forkedFromSessionGroupId?: string | null },
      _args: unknown,
      ctx: Context,
    ) => {
      if (!ctx.userId) return null;
      if (group.forkedFromSessionGroup) {
        const sourceGroup = group.forkedFromSessionGroup as {
          ownerUserId?: string | null;
          visibility?: "public" | "private" | null;
        };
        return canViewSessionGroup(sourceGroup, ctx.userId) ? group.forkedFromSessionGroup : null;
      }
      if (!group.forkedFromSessionGroupId) return null;
      const sourceGroup = (await ctx.sessionGroupLoader.load(group.forkedFromSessionGroupId)) as {
        ownerUserId?: string | null;
        visibility?: "public" | "private" | null;
      } | null;
      if (!sourceGroup || !canViewSessionGroup(sourceGroup, ctx.userId)) return null;
      return sourceGroup;
    },
  },
  Session: {
    connection: async (
      session: {
        connection?: unknown;
        sessionGroupId?: string | null;
        sessionGroup?: { connection?: unknown } | null;
      },
      _args: unknown,
      ctx: Context,
    ) => {
      if (session.sessionGroup && "connection" in session.sessionGroup) {
        return session.sessionGroup.connection;
      }
      if (!session.sessionGroupId) return session.connection ?? null;
      const group = (await ctx.sessionGroupLoader.load(session.sessionGroupId)) as {
        connection?: unknown;
      } | null;
      return group?.connection ?? null;
    },
    projects: async (session: { id: string }, _args: unknown, ctx: Context) => {
      requireOrgContext(ctx);
      return ctx.sessionProjectsLoader.load(session.id);
    },
    inputTokens: (session: { inputTokens?: bigint | number | null }) =>
      typeof session.inputTokens === "bigint"
        ? Number(session.inputTokens)
        : (session.inputTokens ?? 0),
    outputTokens: (session: { outputTokens?: bigint | number | null }) =>
      typeof session.outputTokens === "bigint"
        ? Number(session.outputTokens)
        : (session.outputTokens ?? 0),
    cacheReadTokens: (session: { cacheReadTokens?: bigint | number | null }) =>
      typeof session.cacheReadTokens === "bigint"
        ? Number(session.cacheReadTokens)
        : (session.cacheReadTokens ?? 0),
    cacheCreationTokens: (session: { cacheCreationTokens?: bigint | number | null }) =>
      typeof session.cacheCreationTokens === "bigint"
        ? Number(session.cacheCreationTokens)
        : (session.cacheCreationTokens ?? 0),
    tickets: (session: { id: string }, _args: unknown, ctx: Context) =>
      ctx.sessionTicketsLoader.load(session.id),
    queuedMessages: async (session: { id: string }) => {
      return prisma.queuedMessage.findMany({
        where: { sessionId: session.id },
        orderBy: { position: "asc" },
      });
    },
    artifacts: async (session: { id: string }) => {
      return prisma.artifact.findMany({
        where: { sessionId: session.id },
        orderBy: { createdAt: "asc" },
      });
    },
  },
  QueuedMessage: {
    attachmentKeys: (message: { imageKeys: string[] }) => message.imageKeys,
  },
  SessionMessage: {
    actor: (message: { actorType: string; actorId: string }, _args: unknown, ctx: Context) =>
      resolveActor(message, ctx.userLoader),
  },
};

export const sessionSubscriptions = {
  sessionPortsChanged: {
    subscribe: async (
      _: unknown,
      args: { sessionId: string; organizationId: string },
      ctx: Context,
    ) => {
      assertOrgAccess(ctx, args.organizationId);
      await assertScopeAccess("session", args.sessionId, ctx.userId, ctx.organizationId);
      return pubsub.asyncIterator(topics.sessionPorts(args.sessionId));
    },
  },
  sessionStatusChanged: {
    subscribe: async (
      _: unknown,
      args: { sessionId: string; organizationId: string },
      ctx: Context,
    ) => {
      assertOrgAccess(ctx, args.organizationId);
      await assertScopeAccess("session", args.sessionId, ctx.userId, ctx.organizationId);
      return pubsub.asyncIterator(topics.sessionStatus(args.sessionId));
    },
  },
};
