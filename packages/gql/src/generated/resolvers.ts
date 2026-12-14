import { JsonValue } from "../json";
import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from "graphql";
import { Context } from "../context";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  DateTime: { input: string; output: string };
  JSON: { input: JsonValue; output: JsonValue };
};

export type Actor = {
  __typename?: "Actor";
  avatarUrl?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  type: ActorType;
};

export type ActorType = "agent" | "system" | "user";

export type AddChannelMemberInput = {
  channelId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
};

export type AddChatMemberInput = {
  chatId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
};

export type AgentEnvironment = {
  __typename?: "AgentEnvironment";
  adapterType: AgentEnvironmentAdapterType;
  config: Scalars["JSON"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  enabled: Scalars["Boolean"]["output"];
  id: Scalars["ID"]["output"];
  isDefault: Scalars["Boolean"]["output"];
  name: Scalars["String"]["output"];
  orgId: Scalars["ID"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
};

export type AgentEnvironmentAdapterType = "local" | "provisioned";

export type AgentEnvironmentTestResult = {
  __typename?: "AgentEnvironmentTestResult";
  message?: Maybe<Scalars["String"]["output"]>;
  ok: Scalars["Boolean"]["output"];
};

export type AgentStatus = "active" | "done" | "failed" | "not_started" | "stopped";

export type ApiTokenProvider = "anthropic" | "github" | "openai" | "ssh_key";

export type ApiTokenStatus = {
  __typename?: "ApiTokenStatus";
  isSet: Scalars["Boolean"]["output"];
  provider: ApiTokenProvider;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
};

export type AppDeployment = {
  __typename?: "AppDeployment";
  appSlug: Scalars["String"]["output"];
  commitSha: Scalars["String"]["output"];
  completedAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  errorMessage?: Maybe<Scalars["String"]["output"]>;
  externalJobId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  imageDigest?: Maybe<Scalars["String"]["output"]>;
  queuedAt: Scalars["DateTime"]["output"];
  repoId: Scalars["ID"]["output"];
  serviceName?: Maybe<Scalars["String"]["output"]>;
  sessionGroupId: Scalars["ID"]["output"];
  spec: Scalars["JSON"]["output"];
  startedAt?: Maybe<Scalars["DateTime"]["output"]>;
  staticPrefix?: Maybe<Scalars["String"]["output"]>;
  status: AppDeploymentStatus;
  target: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  url?: Maybe<Scalars["String"]["output"]>;
};

export type AppDeploymentStatus =
  | "building"
  | "deploying"
  | "failed"
  | "live"
  | "queued"
  | "stopped"
  | "superseded";

export type AppIntegrationBinding = {
  __typename?: "AppIntegrationBinding";
  allowedMethods: Array<Scalars["String"]["output"]>;
  allowedPathPrefixes: Array<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  executionIdentity: IntegrationExecutionIdentity;
  id: Scalars["ID"]["output"];
  integrationId?: Maybe<Scalars["String"]["output"]>;
  label: Scalars["String"]["output"];
  provider: Scalars["String"]["output"];
  providerConfigKey: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  sharedConnection?: Maybe<IntegrationConnection>;
  sharedConnectionId?: Maybe<Scalars["ID"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
};

export type ApplicationProcessStatus =
  | "exited"
  | "failed"
  | "running"
  | "starting"
  | "stopped"
  | "stopping";

export type Artifact = {
  __typename?: "Artifact";
  bundleDigest: Scalars["String"]["output"];
  byteSize: Scalars["Int"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  id: Scalars["ID"]["output"];
  key: Scalars["String"]["output"];
  manifest: ArtifactManifest;
  organizationId: Scalars["ID"]["output"];
  session: Session;
  sessionId: Scalars["ID"]["output"];
  type: Scalars["String"]["output"];
};

export type ArtifactApprovalAction = "KEEP_CONTEXT" | "NEW_SESSION";

export type ArtifactApprovalResult = {
  __typename?: "ArtifactApprovalResult";
  artifact: Artifact;
  implementationSession: Session;
};

export type ArtifactFile = {
  __typename?: "ArtifactFile";
  digest: Scalars["String"]["output"];
  mediaType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
  size: Scalars["Int"]["output"];
};

export type ArtifactManifest = {
  __typename?: "ArtifactManifest";
  files: Array<ArtifactFile>;
  schemaVersion: Scalars["Int"]["output"];
};

export type BranchDiffFile = {
  __typename?: "BranchDiffFile";
  additions: Scalars["Int"]["output"];
  deletions: Scalars["Int"]["output"];
  path: Scalars["String"]["output"];
  status: Scalars["String"]["output"];
};

export type BridgeAccessCapability = "session" | "terminal";

export type BridgeAccessGrant = {
  __typename?: "BridgeAccessGrant";
  capabilities: Array<BridgeAccessCapability>;
  createdAt: Scalars["DateTime"]["output"];
  expiresAt?: Maybe<Scalars["DateTime"]["output"]>;
  grantedByUser: User;
  granteeUser: User;
  id: Scalars["ID"]["output"];
  revokedAt?: Maybe<Scalars["DateTime"]["output"]>;
  scopeType: BridgeAccessScopeType;
  sessionGroup?: Maybe<SessionGroup>;
};

export type BridgeAccessRequest = {
  __typename?: "BridgeAccessRequest";
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  ownerUser: User;
  requestedCapabilities: Array<BridgeAccessCapability>;
  requestedExpiresAt?: Maybe<Scalars["DateTime"]["output"]>;
  requesterUser: User;
  resolvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  resolvedByUser?: Maybe<User>;
  scopeType: BridgeAccessScopeType;
  sessionGroup?: Maybe<SessionGroup>;
  status: BridgeAccessRequestStatus;
};

export type BridgeAccessRequestStatus = "approved" | "denied" | "pending";

export type BridgeAccessScopeType = "all_sessions" | "session_group";

export type BridgeRuntime = {
  __typename?: "BridgeRuntime";
  accessGrants: Array<BridgeAccessGrant>;
  accessRequests: Array<BridgeAccessRequest>;
  connected: Scalars["Boolean"]["output"];
  connectedAt?: Maybe<Scalars["DateTime"]["output"]>;
  disconnectedAt?: Maybe<Scalars["DateTime"]["output"]>;
  hostingMode: HostingMode;
  id: Scalars["ID"]["output"];
  instanceId: Scalars["ID"]["output"];
  label: Scalars["String"]["output"];
  lastSeenAt: Scalars["DateTime"]["output"];
  /**
   * Currently-attached linked checkouts on this bridge, one per repo at most.
   * Empty when nothing is synced or the bridge is offline. Sourced from the
   * in-memory router cache, which is warmed on bridge connect.
   */
  linkedCheckouts: Array<LinkedCheckoutStatus>;
  metadata?: Maybe<Scalars["JSON"]["output"]>;
  ownerUser: User;
  registeredRepoIds: Array<Scalars["ID"]["output"]>;
};

export type BridgeRuntimeAccess = {
  __typename?: "BridgeRuntimeAccess";
  allowed: Scalars["Boolean"]["output"];
  bridgeRuntimeId?: Maybe<Scalars["ID"]["output"]>;
  capabilities: Array<BridgeAccessCapability>;
  connected: Scalars["Boolean"]["output"];
  expiresAt?: Maybe<Scalars["DateTime"]["output"]>;
  hostingMode?: Maybe<HostingMode>;
  isOwner: Scalars["Boolean"]["output"];
  label?: Maybe<Scalars["String"]["output"]>;
  ownerUser?: Maybe<User>;
  pendingRequest?: Maybe<BridgeAccessRequest>;
  runtimeInstanceId: Scalars["ID"]["output"];
  scopeType?: Maybe<BridgeAccessScopeType>;
  sessionGroupId?: Maybe<Scalars["ID"]["output"]>;
};

export type Channel = {
  __typename?: "Channel";
  baseBranch?: Maybe<Scalars["String"]["output"]>;
  groupId?: Maybe<Scalars["ID"]["output"]>;
  id: Scalars["ID"]["output"];
  memberCount: Scalars["Int"]["output"];
  members: Array<ChannelMember>;
  messages: Array<Event>;
  name: Scalars["String"]["output"];
  owner?: Maybe<User>;
  position: Scalars["Int"]["output"];
  projects: Array<Project>;
  repo?: Maybe<Repo>;
  runScripts?: Maybe<Scalars["JSON"]["output"]>;
  setupScript?: Maybe<Scalars["String"]["output"]>;
  type: ChannelType;
  viewerIsMember: Scalars["Boolean"]["output"];
  visibility: ChannelVisibility;
};

export type ChannelMessagesArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type ChannelGroup = {
  __typename?: "ChannelGroup";
  channels: Array<Channel>;
  id: Scalars["ID"]["output"];
  isCollapsed: Scalars["Boolean"]["output"];
  name: Scalars["String"]["output"];
  position: Scalars["Int"]["output"];
};

export type ChannelMember = {
  __typename?: "ChannelMember";
  joinedAt: Scalars["DateTime"]["output"];
  user: User;
};

export type ChannelType = "coding" | "text";

export type ChannelVisibility = "private" | "public";

export type Chat = {
  __typename?: "Chat";
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  id: Scalars["ID"]["output"];
  members: Array<ChatMember>;
  messages: Array<Message>;
  name?: Maybe<Scalars["String"]["output"]>;
  type: ChatType;
  updatedAt: Scalars["DateTime"]["output"];
};

export type ChatMessagesArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type ChatMember = {
  __typename?: "ChatMember";
  joinedAt: Scalars["DateTime"]["output"];
  user: User;
};

export type ChatType = "dm" | "group";

export type CodexAuthMethod = "access_token" | "api_key" | "chatgpt_session";

export type CodexCredentialStatus = {
  __typename?: "CodexCredentialStatus";
  method: CodexAuthMethod;
  updatedAt: Scalars["DateTime"]["output"];
};

export type CodingTool =
  | "antigravity"
  | "claude_code"
  | "codex"
  | "cursor_composer"
  | "custom"
  | "pi";

export type CollapsedSessionEvents = {
  __typename?: "CollapsedSessionEvents";
  actionCount: Scalars["Int"]["output"];
  endEventId: Scalars["ID"]["output"];
  endTimestamp: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  startEventId: Scalars["ID"]["output"];
  startTimestamp: Scalars["DateTime"]["output"];
};

export type ConnectionsBridge = {
  __typename?: "ConnectionsBridge";
  bridge: BridgeRuntime;
  /** Whether the calling user has terminal capability on this bridge. */
  canTerminal: Scalars["Boolean"]["output"];
  repos: Array<ConnectionsRepoEntry>;
};

export type ConnectionsRepoEntry = {
  __typename?: "ConnectionsRepoEntry";
  /** Channel used to authorize terminal creation + source of runScripts. */
  channel: Channel;
  linkedCheckout?: Maybe<LinkedCheckoutStatus>;
  repo: Repo;
  runScripts?: Maybe<Scalars["JSON"]["output"]>;
};

export type ConvertSessionGroupInput = {
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  kind: SessionGroupKind;
  model?: InputMaybe<Scalars["String"]["input"]>;
  projectId?: InputMaybe<Scalars["ID"]["input"]>;
  reasoningEffort?: InputMaybe<Scalars["String"]["input"]>;
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
  tool?: InputMaybe<CodingTool>;
};

export type CreateAgentEnvironmentInput = {
  adapterType: AgentEnvironmentAdapterType;
  config: Scalars["JSON"]["input"];
  enabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  isDefault?: InputMaybe<Scalars["Boolean"]["input"]>;
  name: Scalars["String"]["input"];
  orgId: Scalars["ID"]["input"];
};

export type CreateChannelGroupInput = {
  name: Scalars["String"]["input"];
  organizationId: Scalars["ID"]["input"];
  position?: InputMaybe<Scalars["Int"]["input"]>;
};

export type CreateChannelInput = {
  baseBranch?: InputMaybe<Scalars["String"]["input"]>;
  groupId?: InputMaybe<Scalars["ID"]["input"]>;
  name: Scalars["String"]["input"];
  organizationId: Scalars["ID"]["input"];
  position?: InputMaybe<Scalars["Int"]["input"]>;
  projectIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
  type?: InputMaybe<ChannelType>;
  visibility?: InputMaybe<ChannelVisibility>;
};

export type CreateChatInput = {
  memberIds: Array<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateDesignSystemInput = {
  branch?: InputMaybe<Scalars["String"]["input"]>;
  environmentId?: InputMaybe<Scalars["ID"]["input"]>;
  name: Scalars["String"]["input"];
  repoId: Scalars["ID"]["input"];
  sourcePath?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateNangoConnectSessionInput = {
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  integrationId: Scalars["String"]["input"];
  kind?: InputMaybe<IntegrationConnectionKind>;
};

export type CreateOrganizationInput = {
  name: Scalars["String"]["input"];
};

export type CreateProjectInput = {
  name: Scalars["String"]["input"];
  organizationId: Scalars["ID"]["input"];
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type CreateRepoInput = {
  defaultBranch?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  organizationId: Scalars["ID"]["input"];
  remoteUrl?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateReviewThreadInput = {
  anchor?: InputMaybe<ReviewAnchorInput>;
  body: Scalars["String"]["input"];
  guideChapterId?: InputMaybe<Scalars["String"]["input"]>;
  reviewId: Scalars["ID"]["input"];
  scope: ReviewThreadScope;
  snapshotId: Scalars["ID"]["input"];
};

export type CreateTicketInput = {
  assigneeIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  labels?: InputMaybe<Array<Scalars["String"]["input"]>>;
  organizationId: Scalars["ID"]["input"];
  priority?: InputMaybe<Priority>;
  projectId?: InputMaybe<Scalars["ID"]["input"]>;
  title: Scalars["String"]["input"];
};

export type DeliveryResult =
  | "delivered"
  | "delivery_failed"
  | "no_runtime"
  | "runtime_disconnected"
  | "session_unbound";

export type DeployAppSessionInput = {
  buildCommand?: InputMaybe<Scalars["String"]["input"]>;
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  database?: InputMaybe<Scalars["Boolean"]["input"]>;
  healthPath?: InputMaybe<Scalars["String"]["input"]>;
  migrationCommand?: InputMaybe<Scalars["String"]["input"]>;
  outputDirectory?: InputMaybe<Scalars["String"]["input"]>;
  port?: InputMaybe<Scalars["Int"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
  startCommand?: InputMaybe<Scalars["String"]["input"]>;
  target: Scalars["String"]["input"];
};

export type DesignElementStyleEditResult = {
  __typename?: "DesignElementStyleEditResult";
  elementId: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  sourceHash: Scalars["String"]["output"];
  styles: DesignElementStyles;
};

export type DesignElementStyleSource = {
  __typename?: "DesignElementStyleSource";
  elementId: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  sourceHash: Scalars["String"]["output"];
  styles: DesignElementStyles;
};

export type DesignElementStyles = {
  __typename?: "DesignElementStyles";
  alignItems?: Maybe<Scalars["String"]["output"]>;
  alignSelf?: Maybe<Scalars["String"]["output"]>;
  aspectRatio?: Maybe<Scalars["String"]["output"]>;
  backgroundColor?: Maybe<Scalars["String"]["output"]>;
  borderColor?: Maybe<Scalars["String"]["output"]>;
  borderRadius?: Maybe<Scalars["Int"]["output"]>;
  borderStyle?: Maybe<Scalars["String"]["output"]>;
  borderWidth?: Maybe<Scalars["Int"]["output"]>;
  bottom?: Maybe<Scalars["String"]["output"]>;
  boxShadow?: Maybe<Scalars["String"]["output"]>;
  boxSizing?: Maybe<Scalars["String"]["output"]>;
  color?: Maybe<Scalars["String"]["output"]>;
  cursor?: Maybe<Scalars["String"]["output"]>;
  display?: Maybe<Scalars["String"]["output"]>;
  filter?: Maybe<Scalars["String"]["output"]>;
  flexDirection?: Maybe<Scalars["String"]["output"]>;
  flexGrow?: Maybe<Scalars["Float"]["output"]>;
  fontFamily?: Maybe<Scalars["String"]["output"]>;
  fontSize?: Maybe<Scalars["Int"]["output"]>;
  fontStyle?: Maybe<Scalars["String"]["output"]>;
  fontWeight?: Maybe<Scalars["Int"]["output"]>;
  gap?: Maybe<Scalars["Int"]["output"]>;
  height?: Maybe<Scalars["String"]["output"]>;
  justifyContent?: Maybe<Scalars["String"]["output"]>;
  left?: Maybe<Scalars["String"]["output"]>;
  letterSpacing?: Maybe<Scalars["Int"]["output"]>;
  lineHeight?: Maybe<Scalars["Int"]["output"]>;
  marginBottom?: Maybe<Scalars["Int"]["output"]>;
  marginLeft?: Maybe<Scalars["Int"]["output"]>;
  marginRight?: Maybe<Scalars["Int"]["output"]>;
  marginTop?: Maybe<Scalars["Int"]["output"]>;
  maxHeight?: Maybe<Scalars["String"]["output"]>;
  maxWidth?: Maybe<Scalars["String"]["output"]>;
  minHeight?: Maybe<Scalars["String"]["output"]>;
  minWidth?: Maybe<Scalars["String"]["output"]>;
  objectFit?: Maybe<Scalars["String"]["output"]>;
  opacity?: Maybe<Scalars["Float"]["output"]>;
  overflow?: Maybe<Scalars["String"]["output"]>;
  paddingBottom?: Maybe<Scalars["Int"]["output"]>;
  paddingLeft?: Maybe<Scalars["Int"]["output"]>;
  paddingRight?: Maybe<Scalars["Int"]["output"]>;
  paddingTop?: Maybe<Scalars["Int"]["output"]>;
  paddingX?: Maybe<Scalars["Int"]["output"]>;
  paddingY?: Maybe<Scalars["Int"]["output"]>;
  pointerEvents?: Maybe<Scalars["String"]["output"]>;
  position?: Maybe<Scalars["String"]["output"]>;
  right?: Maybe<Scalars["String"]["output"]>;
  textAlign?: Maybe<Scalars["String"]["output"]>;
  textDecoration?: Maybe<Scalars["String"]["output"]>;
  textOverflow?: Maybe<Scalars["String"]["output"]>;
  textShadow?: Maybe<Scalars["String"]["output"]>;
  textTransform?: Maybe<Scalars["String"]["output"]>;
  top?: Maybe<Scalars["String"]["output"]>;
  transform?: Maybe<Scalars["String"]["output"]>;
  whiteSpace?: Maybe<Scalars["String"]["output"]>;
  width?: Maybe<Scalars["String"]["output"]>;
  zIndex?: Maybe<Scalars["String"]["output"]>;
};

export type DesignElementStylesInput = {
  alignItems?: InputMaybe<Scalars["String"]["input"]>;
  alignSelf?: InputMaybe<Scalars["String"]["input"]>;
  aspectRatio?: InputMaybe<Scalars["String"]["input"]>;
  backgroundColor?: InputMaybe<Scalars["String"]["input"]>;
  borderColor?: InputMaybe<Scalars["String"]["input"]>;
  borderRadius?: InputMaybe<Scalars["Int"]["input"]>;
  borderStyle?: InputMaybe<Scalars["String"]["input"]>;
  borderWidth?: InputMaybe<Scalars["Int"]["input"]>;
  bottom?: InputMaybe<Scalars["String"]["input"]>;
  boxShadow?: InputMaybe<Scalars["String"]["input"]>;
  boxSizing?: InputMaybe<Scalars["String"]["input"]>;
  color?: InputMaybe<Scalars["String"]["input"]>;
  cursor?: InputMaybe<Scalars["String"]["input"]>;
  display?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<Scalars["String"]["input"]>;
  flexDirection?: InputMaybe<Scalars["String"]["input"]>;
  flexGrow?: InputMaybe<Scalars["Float"]["input"]>;
  fontFamily?: InputMaybe<Scalars["String"]["input"]>;
  fontSize?: InputMaybe<Scalars["Int"]["input"]>;
  fontStyle?: InputMaybe<Scalars["String"]["input"]>;
  fontWeight?: InputMaybe<Scalars["Int"]["input"]>;
  gap?: InputMaybe<Scalars["Int"]["input"]>;
  height?: InputMaybe<Scalars["String"]["input"]>;
  justifyContent?: InputMaybe<Scalars["String"]["input"]>;
  left?: InputMaybe<Scalars["String"]["input"]>;
  letterSpacing?: InputMaybe<Scalars["Int"]["input"]>;
  lineHeight?: InputMaybe<Scalars["Int"]["input"]>;
  marginBottom?: InputMaybe<Scalars["Int"]["input"]>;
  marginLeft?: InputMaybe<Scalars["Int"]["input"]>;
  marginRight?: InputMaybe<Scalars["Int"]["input"]>;
  marginTop?: InputMaybe<Scalars["Int"]["input"]>;
  maxHeight?: InputMaybe<Scalars["String"]["input"]>;
  maxWidth?: InputMaybe<Scalars["String"]["input"]>;
  minHeight?: InputMaybe<Scalars["String"]["input"]>;
  minWidth?: InputMaybe<Scalars["String"]["input"]>;
  objectFit?: InputMaybe<Scalars["String"]["input"]>;
  opacity?: InputMaybe<Scalars["Float"]["input"]>;
  overflow?: InputMaybe<Scalars["String"]["input"]>;
  paddingBottom?: InputMaybe<Scalars["Int"]["input"]>;
  paddingLeft?: InputMaybe<Scalars["Int"]["input"]>;
  paddingRight?: InputMaybe<Scalars["Int"]["input"]>;
  paddingTop?: InputMaybe<Scalars["Int"]["input"]>;
  paddingX?: InputMaybe<Scalars["Int"]["input"]>;
  paddingY?: InputMaybe<Scalars["Int"]["input"]>;
  pointerEvents?: InputMaybe<Scalars["String"]["input"]>;
  position?: InputMaybe<Scalars["String"]["input"]>;
  right?: InputMaybe<Scalars["String"]["input"]>;
  textAlign?: InputMaybe<Scalars["String"]["input"]>;
  textDecoration?: InputMaybe<Scalars["String"]["input"]>;
  textOverflow?: InputMaybe<Scalars["String"]["input"]>;
  textShadow?: InputMaybe<Scalars["String"]["input"]>;
  textTransform?: InputMaybe<Scalars["String"]["input"]>;
  top?: InputMaybe<Scalars["String"]["input"]>;
  transform?: InputMaybe<Scalars["String"]["input"]>;
  whiteSpace?: InputMaybe<Scalars["String"]["input"]>;
  width?: InputMaybe<Scalars["String"]["input"]>;
  zIndex?: InputMaybe<Scalars["String"]["input"]>;
};

export type DesignElementTextEditResult = {
  __typename?: "DesignElementTextEditResult";
  elementId: Scalars["String"]["output"];
  filePath: Scalars["String"]["output"];
  previousText: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  sourceHash: Scalars["String"]["output"];
  text: Scalars["String"]["output"];
};

export type DesignElementTextSource = {
  __typename?: "DesignElementTextSource";
  elementId: Scalars["String"]["output"];
  filePath: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  sourceHash: Scalars["String"]["output"];
  text: Scalars["String"]["output"];
};

export type DesignPreviewStatus = "captured" | "failed" | "pending" | "publishing" | "unavailable";

export type DesignSystem = {
  __typename?: "DesignSystem";
  activeVersion?: Maybe<DesignSystemVersion>;
  activeVersionId?: Maybe<Scalars["ID"]["output"]>;
  archivedAt?: Maybe<Scalars["DateTime"]["output"]>;
  authoringSessionGroup: SessionGroup;
  authoringSessionGroupId: Scalars["ID"]["output"];
  commitArtifactError?: Maybe<Scalars["String"]["output"]>;
  commitArtifactStatus?: Maybe<DesignSystemCommitArtifactStatus>;
  createdAt: Scalars["DateTime"]["output"];
  createdById: Scalars["ID"]["output"];
  description?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  latestCommitArtifact?: Maybe<DesignSystemCommitArtifact>;
  latestCommitArtifactId?: Maybe<Scalars["ID"]["output"]>;
  latestPushedCommitSha?: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  organizationId: Scalars["ID"]["output"];
  publishAttemptedAt?: Maybe<Scalars["DateTime"]["output"]>;
  publishError?: Maybe<Scalars["String"]["output"]>;
  publishStatus: DesignSystemPublishStatus;
  publishedCommitSha?: Maybe<Scalars["String"]["output"]>;
  slug: Scalars["String"]["output"];
  sourceBranch?: Maybe<Scalars["String"]["output"]>;
  sourceCommitSha?: Maybe<Scalars["String"]["output"]>;
  sourcePath?: Maybe<Scalars["String"]["output"]>;
  sourceRepo?: Maybe<Repo>;
  sourceRepoId?: Maybe<Scalars["ID"]["output"]>;
  status: DesignSystemStatus;
  updatedAt: Scalars["DateTime"]["output"];
};

export type DesignSystemCommitArtifact = {
  __typename?: "DesignSystemCommitArtifact";
  byteSize?: Maybe<Scalars["Int"]["output"]>;
  commitSha: Scalars["String"]["output"];
  contentDigest?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdById?: Maybe<Scalars["ID"]["output"]>;
  designSystem: DesignSystem;
  designSystemId: Scalars["ID"]["output"];
  error?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  packageDigest?: Maybe<Scalars["String"]["output"]>;
  packageValid?: Maybe<Scalars["Boolean"]["output"]>;
  savedAt?: Maybe<Scalars["DateTime"]["output"]>;
  sequence: Scalars["Int"]["output"];
  status: DesignSystemCommitArtifactStatus;
  storageKey: Scalars["String"]["output"];
  validationSummary?: Maybe<Scalars["JSON"]["output"]>;
};

export type DesignSystemCommitArtifactConnection = {
  __typename?: "DesignSystemCommitArtifactConnection";
  edges: Array<DesignSystemCommitArtifactEdge>;
  endCursor?: Maybe<Scalars["String"]["output"]>;
  hasNextPage: Scalars["Boolean"]["output"];
};

export type DesignSystemCommitArtifactEdge = {
  __typename?: "DesignSystemCommitArtifactEdge";
  cursor: Scalars["String"]["output"];
  node: DesignSystemCommitArtifact;
};

export type DesignSystemCommitArtifactStatus = "failed" | "pending" | "saved" | "saving";

export type DesignSystemPublishStatus = "failed" | "idle" | "published" | "publishing";

export type DesignSystemStatus = "archived" | "draft" | "ready";

export type DesignSystemVersion = {
  __typename?: "DesignSystemVersion";
  authoringSessionGroupId: Scalars["ID"]["output"];
  byteSize: Scalars["Int"]["output"];
  contentDigest: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdById: Scalars["ID"]["output"];
  designSystem: DesignSystem;
  designSystemCommitArtifact: DesignSystemCommitArtifact;
  designSystemCommitArtifactId: Scalars["ID"]["output"];
  designSystemId: Scalars["ID"]["output"];
  id: Scalars["ID"]["output"];
  manifest: Scalars["JSON"]["output"];
  sourceCommitSha?: Maybe<Scalars["String"]["output"]>;
  storageKey: Scalars["String"]["output"];
  validationSummary: Scalars["JSON"]["output"];
  version: Scalars["Int"]["output"];
  workbenchCommitSha: Scalars["String"]["output"];
};

export type EndpointTrafficCaptureMode = "full" | "headers" | "metadata";

export type EndpointTrafficEntry = {
  __typename?: "EndpointTrafficEntry";
  completedAt?: Maybe<Scalars["DateTime"]["output"]>;
  durationMs?: Maybe<Scalars["Int"]["output"]>;
  endpointId: Scalars["ID"]["output"];
  error?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  requestBodyBytes?: Maybe<Scalars["Int"]["output"]>;
  requestBodyPreview?: Maybe<Scalars["String"]["output"]>;
  requestHeaders?: Maybe<Scalars["JSON"]["output"]>;
  requestMethod: Scalars["String"]["output"];
  requestPath: Scalars["String"]["output"];
  requestQuery?: Maybe<Scalars["String"]["output"]>;
  requestTruncated: Scalars["Boolean"]["output"];
  responseBodyBytes?: Maybe<Scalars["Int"]["output"]>;
  responseBodyPreview?: Maybe<Scalars["String"]["output"]>;
  responseHeaders?: Maybe<Scalars["JSON"]["output"]>;
  responseStatus?: Maybe<Scalars["Int"]["output"]>;
  responseTruncated: Scalars["Boolean"]["output"];
  startedAt: Scalars["DateTime"]["output"];
};

export type EnqueueReviewInquiryInput = {
  anchor?: InputMaybe<Scalars["JSON"]["input"]>;
  context?: InputMaybe<Scalars["JSON"]["input"]>;
  question: Scalars["String"]["input"];
  reviewId: Scalars["ID"]["input"];
  snapshotId: Scalars["ID"]["input"];
  sourceKind: ReviewInquirySourceKind;
};

export type EntityType = "channel" | "chat" | "message" | "session" | "ticket";

export type Event = {
  __typename?: "Event";
  actor: Actor;
  eventType: EventType;
  id: Scalars["ID"]["output"];
  metadata?: Maybe<Scalars["JSON"]["output"]>;
  parentId?: Maybe<Scalars["ID"]["output"]>;
  payload: Scalars["JSON"]["output"];
  scopeId: Scalars["ID"]["output"];
  scopeType: ScopeType;
  timestamp: Scalars["DateTime"]["output"];
};

export type EventType =
  | "agent_environment_created"
  | "agent_environment_deleted"
  | "agent_environment_updated"
  | "animation_preview_updated"
  | "app_deployment_queued"
  | "app_deployment_updated"
  | "app_integration_binding_updated"
  | "app_integration_request_executed"
  | "app_integration_request_started"
  | "application_config_updated"
  | "artifact_approved"
  | "artifact_created"
  | "bridge_access_request_resolved"
  | "bridge_access_requested"
  | "bridge_access_revoked"
  | "bridge_access_updated"
  | "channel_created"
  | "channel_deleted"
  | "channel_group_created"
  | "channel_group_deleted"
  | "channel_group_updated"
  | "channel_member_added"
  | "channel_member_removed"
  | "channel_updated"
  | "chat_created"
  | "chat_member_added"
  | "chat_member_removed"
  | "chat_renamed"
  | "design_element_styles_updated"
  | "design_element_text_updated"
  | "design_preview_updated"
  | "design_system_archived"
  | "design_system_commit_artifact_created"
  | "design_system_commit_artifact_updated"
  | "design_system_created"
  | "design_system_publish_updated"
  | "design_system_updated"
  | "design_system_version_created"
  | "entity_linked"
  | "inbox_item_created"
  | "inbox_item_resolved"
  | "integration_connection_created"
  | "integration_connection_deleted"
  | "integration_connection_updated"
  | "managed_git_token_minted"
  | "manual_element_saved"
  | "member_joined"
  | "member_left"
  | "message_deleted"
  | "message_edited"
  | "message_sent"
  | "organization_created"
  | "pdf_export_updated"
  | "queued_message_added"
  | "queued_message_removed"
  | "queued_message_updated"
  | "queued_messages_cleared"
  | "queued_messages_drained"
  | "queued_messages_reordered"
  | "repo_created"
  | "repo_deleted"
  | "repo_updated"
  | "review_comment_created"
  | "review_delivery_failed"
  | "review_delivery_started"
  | "review_delivery_succeeded"
  | "review_guide_failed"
  | "review_guide_saved"
  | "review_inquiry_cancelled"
  | "review_inquiry_completed"
  | "review_inquiry_enqueued"
  | "review_inquiry_failed"
  | "review_inquiry_resolved"
  | "review_inquiry_started"
  | "review_opened"
  | "review_snapshot_created"
  | "review_snapshot_marked_current"
  | "review_thread_created"
  | "review_thread_reanchored"
  | "review_thread_resolved"
  | "review_thread_updated"
  | "review_updated"
  | "session_application_log_appended"
  | "session_application_process_failed"
  | "session_application_process_started"
  | "session_application_process_stopped"
  | "session_converted"
  | "session_deleted"
  | "session_endpoint_access_updated"
  | "session_endpoint_created"
  | "session_endpoint_forwarding_disabled"
  | "session_endpoint_forwarding_enabled"
  | "session_endpoint_rotated"
  | "session_endpoint_traffic_capture_updated"
  | "session_group_archived"
  | "session_group_renamed"
  | "session_group_visibility_updated"
  | "session_output"
  | "session_paused"
  | "session_pr_closed"
  | "session_pr_merged"
  | "session_pr_opened"
  | "session_resumed"
  | "session_runtime_connected"
  | "session_runtime_connecting"
  | "session_runtime_deprovision_failed"
  | "session_runtime_disconnected"
  | "session_runtime_provisioning"
  | "session_runtime_reconnected"
  | "session_runtime_start_failed"
  | "session_runtime_start_requested"
  | "session_runtime_start_timed_out"
  | "session_runtime_stopped"
  | "session_runtime_stopping"
  | "session_setup_script_completed"
  | "session_setup_script_failed"
  | "session_setup_script_started"
  | "session_started"
  | "session_tab_hidden"
  | "session_tab_restored"
  | "session_terminated"
  | "terminal_created"
  | "terminal_destroyed"
  | "ticket_assigned"
  | "ticket_commented"
  | "ticket_created"
  | "ticket_linked"
  | "ticket_unassigned"
  | "ticket_unlinked"
  | "ticket_updated"
  | "workspace_browser_open_requested";

export type HiddenSessionTab = {
  __typename?: "HiddenSessionTab";
  hiddenAt: Scalars["DateTime"]["output"];
  sessionId: Scalars["ID"]["output"];
};

export type HostingMode = "cloud" | "local";

export type InboxItem = {
  __typename?: "InboxItem";
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  itemType: InboxItemType;
  payload: Scalars["JSON"]["output"];
  resolvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  sourceId: Scalars["ID"]["output"];
  sourceType: Scalars["String"]["output"];
  status: InboxItemStatus;
  summary?: Maybe<Scalars["String"]["output"]>;
  title: Scalars["String"]["output"];
  userId: Scalars["ID"]["output"];
};

export type InboxItemStatus = "active" | "dismissed" | "expired" | "resolved";

export type InboxItemType = "plan" | "question";

export type IntegrationConnection = {
  __typename?: "IntegrationConnection";
  createdAt: Scalars["DateTime"]["output"];
  displayName: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  kind: IntegrationConnectionKind;
  lastError?: Maybe<Scalars["String"]["output"]>;
  ownerUserId: Scalars["ID"]["output"];
  provider: Scalars["String"]["output"];
  providerConfigKey: Scalars["String"]["output"];
  status: IntegrationConnectionStatus;
  updatedAt: Scalars["DateTime"]["output"];
};

export type IntegrationConnectionKind = "personal" | "service";

export type IntegrationConnectionStatus = "active" | "error" | "revoked";

export type IntegrationExecutionIdentity = "service" | "shared" | "viewer";

export type LinkedCheckoutActionResult = {
  __typename?: "LinkedCheckoutActionResult";
  error?: Maybe<Scalars["String"]["output"]>;
  errorCode?: Maybe<LinkedCheckoutErrorCode>;
  ok: Scalars["Boolean"]["output"];
  status: LinkedCheckoutStatus;
};

export type LinkedCheckoutChangedFile = {
  __typename?: "LinkedCheckoutChangedFile";
  additions: Scalars["Int"]["output"];
  contentTruncated: Scalars["Boolean"]["output"];
  deletions: Scalars["Int"]["output"];
  diff: Scalars["String"]["output"];
  modifiedContent: Scalars["String"]["output"];
  originalContent: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
  status: Scalars["String"]["output"];
  truncated: Scalars["Boolean"]["output"];
};

export type LinkedCheckoutErrorCode = "DIRTY_ROOT_CHECKOUT" | "DIRTY_WORKTREE";

export type LinkedCheckoutStatus = {
  __typename?: "LinkedCheckoutStatus";
  attachedSessionGroup?: Maybe<SessionGroup>;
  attachedSessionGroupId?: Maybe<Scalars["ID"]["output"]>;
  autoSyncEnabled: Scalars["Boolean"]["output"];
  changedFiles: Array<LinkedCheckoutChangedFile>;
  changedFilesTotalCount: Scalars["Int"]["output"];
  changedFilesTruncated: Scalars["Boolean"]["output"];
  currentBranch?: Maybe<Scalars["String"]["output"]>;
  currentCommitSha?: Maybe<Scalars["String"]["output"]>;
  hasUncommittedChanges: Scalars["Boolean"]["output"];
  isAttached: Scalars["Boolean"]["output"];
  lastSyncError?: Maybe<Scalars["String"]["output"]>;
  lastSyncedCommitSha?: Maybe<Scalars["String"]["output"]>;
  repo?: Maybe<Repo>;
  repoId: Scalars["ID"]["output"];
  repoPath?: Maybe<Scalars["String"]["output"]>;
  restoreBranch?: Maybe<Scalars["String"]["output"]>;
  restoreCommitSha?: Maybe<Scalars["String"]["output"]>;
  targetBranch?: Maybe<Scalars["String"]["output"]>;
};

export type LinkedCheckoutSyncConflictStrategy = "COMMIT" | "DISCARD" | "REBASE" | "STASH";

export type ManualElementEditInput = {
  elementId: Scalars["String"]["input"];
  expectedStyleSourceHash?: InputMaybe<Scalars["String"]["input"]>;
  expectedTextSourceHash?: InputMaybe<Scalars["String"]["input"]>;
  filePath: Scalars["String"]["input"];
  styles?: InputMaybe<DesignElementStylesInput>;
  text?: InputMaybe<Scalars["String"]["input"]>;
};

export type ManualElementEditResult = {
  __typename?: "ManualElementEditResult";
  commitSha: Scalars["String"]["output"];
  elementId: Scalars["String"]["output"];
  filePath: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  styleSourceHash?: Maybe<Scalars["String"]["output"]>;
  styles?: Maybe<DesignElementStyles>;
  text?: Maybe<Scalars["String"]["output"]>;
  textSourceHash?: Maybe<Scalars["String"]["output"]>;
};

export type Message = {
  __typename?: "Message";
  actor: Actor;
  channelId?: Maybe<Scalars["ID"]["output"]>;
  chatId?: Maybe<Scalars["ID"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  deletedAt?: Maybe<Scalars["DateTime"]["output"]>;
  editedAt?: Maybe<Scalars["DateTime"]["output"]>;
  html?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  latestReplyAt?: Maybe<Scalars["DateTime"]["output"]>;
  mentions?: Maybe<Scalars["JSON"]["output"]>;
  parentMessageId?: Maybe<Scalars["ID"]["output"]>;
  replyCount: Scalars["Int"]["output"];
  text: Scalars["String"]["output"];
  threadRepliers: Array<Actor>;
  updatedAt: Scalars["DateTime"]["output"];
};

/**
 * A search hit spanning chat/channel messages and session conversation events.
 * Exactly one of chatId / channelId / sessionId identifies where the hit lives.
 */
export type MessageSearchHit = {
  __typename?: "MessageSearchHit";
  actor: Actor;
  channelId?: Maybe<Scalars["ID"]["output"]>;
  chatId?: Maybe<Scalars["ID"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  sessionGroupId?: Maybe<Scalars["ID"]["output"]>;
  sessionId?: Maybe<Scalars["ID"]["output"]>;
  text: Scalars["String"]["output"];
};

export type MoveChannelInput = {
  channelId: Scalars["ID"]["input"];
  groupId?: InputMaybe<Scalars["ID"]["input"]>;
  position: Scalars["Int"]["input"];
};

export type Mutation = {
  __typename?: "Mutation";
  addChannelMember: Channel;
  addChatMember: Chat;
  addOrgMember: OrgMember;
  approveArtifact: ArtifactApprovalResult;
  approveBridgeAccessRequest: BridgeAccessGrant;
  archiveDesignSystem: DesignSystem;
  archiveSessionGroup?: Maybe<SessionGroup>;
  assignTicket: Ticket;
  /**
   * Copy the source of a design-kind session group into the target session's
   * workspace (under .trace/designs/<slug>/) and message the agent to implement
   * it. Repeatable — used from the empty-state "Implement these designs" box and
   * mid-session. Returns the message Event that kicks off the agent.
   */
  attachDesignToSession: Event;
  attachRepoRemote: Repo;
  cancelReviewInquiry: ReviewInquiry;
  clearEndpointTraffic: Scalars["Boolean"]["output"];
  clearQueuedMessages: Scalars["Boolean"]["output"];
  commentOnTicket: Event;
  commitLinkedCheckoutChanges: LinkedCheckoutActionResult;
  commitSessionGroupFileChanges: Scalars["String"]["output"];
  convertSessionGroup: Session;
  createAgentEnvironment: AgentEnvironment;
  createChannel: Channel;
  createChannelGroup: ChannelGroup;
  createChannelTerminal: Terminal;
  createChat: Chat;
  createDesignSystem: DesignSystem;
  createNangoConnectSession: NangoConnectSession;
  createOrganization: OrgMember;
  createProject: Project;
  createRepo: Repo;
  createReviewThread: ReviewThread;
  createSessionEndpointPreview: SessionEndpointPreview;
  createTerminal: Terminal;
  createTicket: Ticket;
  deleteAgentEnvironment: Scalars["Boolean"]["output"];
  deleteApiToken: Scalars["Boolean"]["output"];
  deleteAppIntegrationBinding: Scalars["Boolean"]["output"];
  deleteChannel: Scalars["Boolean"]["output"];
  deleteChannelGroup: Scalars["Boolean"]["output"];
  deleteChannelMessage: Message;
  deleteChatMessage: Message;
  deleteCodexCredential: Scalars["Boolean"]["output"];
  deleteIntegrationConnection: Scalars["Boolean"]["output"];
  deleteOrgSecret: Scalars["Boolean"]["output"];
  deleteRepo: Scalars["Boolean"]["output"];
  deleteSession: Session;
  deleteSessionGroup: Scalars["Boolean"]["output"];
  denyBridgeAccessRequest: BridgeAccessRequest;
  deployAppSession: AppDeployment;
  destroyTerminal: Scalars["Boolean"]["output"];
  disableSessionEndpointForwarding: SessionEndpoint;
  dismissInboxItem: InboxItem;
  dismissSession: Session;
  editChannelMessage: Message;
  editChatMessage: Message;
  editReviewComment: ReviewComment;
  enableSessionEndpointForwarding: SessionEndpoint;
  enqueueReviewInquiry: ReviewInquiry;
  forkSession: Session;
  forwardSessionPort: SessionEndpoint;
  hideSessionTab: HiddenSessionTab;
  /** Adopt an existing local worktree into a not-yet-started session's group (local hosting only). */
  importWorktree: SessionGroup;
  joinChannel: Channel;
  leaveChannel: Channel;
  leaveChat: Chat;
  linkChannelRepo: Channel;
  linkEntityToProject: Project;
  linkLinkedCheckoutRepo: LinkedCheckoutActionResult;
  linkSessionPullRequest: SessionGroup;
  linkTicket: Ticket;
  moveChannel: Channel;
  moveSessionToCloud: Session;
  moveSessionToRuntime: Session;
  muteScope: Participant;
  openReviewForPullRequest: Review;
  openWorkspaceBrowser: Scalars["Boolean"]["output"];
  queueSessionMessage: QueuedMessage;
  reanchorReviewThread: ReviewThread;
  refreshDesignSystemSource: DesignSystem;
  refreshReviewSnapshot: Review;
  registerPushToken: Scalars["Boolean"]["output"];
  registerRepo: Repo;
  registerRepoWebhook: Repo;
  removeOrgMember: Scalars["Boolean"]["output"];
  removeQueuedMessage: Scalars["Boolean"]["output"];
  renameChat: Chat;
  renameSessionGroup: SessionGroup;
  reorderChannelGroups: Array<ChannelGroup>;
  reorderChannels: Array<Channel>;
  reorderQueuedMessages: Array<QueuedMessage>;
  replyToReviewThread: ReviewComment;
  requestBridgeAccess: BridgeAccessRequest;
  requestPdfSessionExport: Scalars["Boolean"]["output"];
  resizeTerminal: Scalars["Boolean"]["output"];
  resolveReviewInquiry: ReviewInquiry;
  resolveReviewThread: ReviewThread;
  restartSessionProcess: SessionApplicationProcess;
  restoreLinkedCheckout: LinkedCheckoutActionResult;
  restoreSessionTab: Scalars["Boolean"]["output"];
  retryDesignSystemCommitArtifact: DesignSystem;
  retrySessionConnection: Session;
  retrySessionGroupSetup: SessionGroup;
  revertSessionGroupFileChange: Scalars["Boolean"]["output"];
  revokeBridgeAccessGrant: BridgeAccessGrant;
  rotateSessionEndpoint: SessionEndpoint;
  runSession: Session;
  runSessionGroupSetupScript: Scalars["Boolean"]["output"];
  saveDesignSystem: DesignSystemVersion;
  saveManualElementEdit: ManualElementEditResult;
  saveManualElementEdits: Array<ManualElementEditResult>;
  saveReviewGuide: ReviewGuide;
  saveSessionGroupFile: Scalars["Boolean"]["output"];
  sendChannelMessage: Message;
  sendChatMessage: Message;
  sendMessage: Event;
  sendSessionMessage: Event;
  sendTerminalInput: Scalars["Boolean"]["output"];
  setApiToken: ApiTokenStatus;
  setCodexCredential: CodexCredentialStatus;
  setLinkedCheckoutAutoSync: LinkedCheckoutActionResult;
  setOrgSecret: OrgSecret;
  setReviewThreadSelected: ReviewThread;
  startSession: Session;
  startSessionApplication: Array<SessionApplicationProcess>;
  startSessionProcess: SessionApplicationProcess;
  steerQueuedMessage: Event;
  stopSessionApplication: Array<SessionApplicationProcess>;
  stopSessionProcess: SessionApplicationProcess;
  submitReviewToProvider: ReviewDelivery;
  subscribe: Participant;
  syncLinkedCheckout: LinkedCheckoutActionResult;
  terminateSession: Session;
  testAgentEnvironment: AgentEnvironmentTestResult;
  unassignTicket: Ticket;
  unlinkTicket: Ticket;
  unmuteScope: Participant;
  unregisterPushToken: Scalars["Boolean"]["output"];
  unregisterRepoWebhook: Repo;
  unsubscribe: Scalars["Boolean"]["output"];
  updateAgentEnvironment: AgentEnvironment;
  updateBridgeAccessGrant: BridgeAccessGrant;
  updateChannel: Channel;
  updateChannelGroup: ChannelGroup;
  updateDesignElementStyles: DesignElementStyleEditResult;
  updateDesignElementText: DesignElementTextEditResult;
  updateOrgMemberRole: OrgMember;
  updatePdfSessionFormat: Scalars["Boolean"]["output"];
  updateQueuedMessage: QueuedMessage;
  updateRepo: Repo;
  updateSessionConfig: Session;
  updateSessionDefaults: User;
  updateSessionEndpointTrafficCapture: SessionEndpoint;
  updateSessionGroupVisibility: SessionGroup;
  updateTicket: Ticket;
  upsertAppIntegrationBinding: AppIntegrationBinding;
};

export type MutationAddChannelMemberArgs = {
  input: AddChannelMemberInput;
};

export type MutationAddChatMemberArgs = {
  input: AddChatMemberInput;
};

export type MutationAddOrgMemberArgs = {
  organizationId: Scalars["ID"]["input"];
  role?: InputMaybe<UserRole>;
  userId: Scalars["ID"]["input"];
};

export type MutationApproveArtifactArgs = {
  action: ArtifactApprovalAction;
  artifactId: Scalars["ID"]["input"];
  prompt: Scalars["String"]["input"];
};

export type MutationApproveBridgeAccessRequestArgs = {
  capabilities?: InputMaybe<Array<BridgeAccessCapability>>;
  expiresAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  requestId: Scalars["ID"]["input"];
  scopeType?: InputMaybe<BridgeAccessScopeType>;
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationArchiveDesignSystemArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationArchiveSessionGroupArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationAssignTicketArgs = {
  ticketId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
};

export type MutationAttachDesignToSessionArgs = {
  designSessionGroupId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type MutationAttachRepoRemoteArgs = {
  remoteUrl: Scalars["String"]["input"];
  repoId: Scalars["ID"]["input"];
};

export type MutationCancelReviewInquiryArgs = {
  inquiryId: Scalars["ID"]["input"];
};

export type MutationClearEndpointTrafficArgs = {
  endpointId: Scalars["ID"]["input"];
};

export type MutationClearQueuedMessagesArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type MutationCommentOnTicketArgs = {
  text: Scalars["String"]["input"];
  ticketId: Scalars["ID"]["input"];
};

export type MutationCommitLinkedCheckoutChangesArgs = {
  message?: InputMaybe<Scalars["String"]["input"]>;
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationCommitSessionGroupFileChangesArgs = {
  message?: InputMaybe<Scalars["String"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationConvertSessionGroupArgs = {
  input: ConvertSessionGroupInput;
};

export type MutationCreateAgentEnvironmentArgs = {
  input: CreateAgentEnvironmentInput;
};

export type MutationCreateChannelArgs = {
  input: CreateChannelInput;
};

export type MutationCreateChannelGroupArgs = {
  input: CreateChannelGroupInput;
};

export type MutationCreateChannelTerminalArgs = {
  bridgeRuntimeId: Scalars["ID"]["input"];
  channelId: Scalars["ID"]["input"];
  cols: Scalars["Int"]["input"];
  rows: Scalars["Int"]["input"];
};

export type MutationCreateChatArgs = {
  input: CreateChatInput;
};

export type MutationCreateDesignSystemArgs = {
  input: CreateDesignSystemInput;
};

export type MutationCreateNangoConnectSessionArgs = {
  input: CreateNangoConnectSessionInput;
};

export type MutationCreateOrganizationArgs = {
  input: CreateOrganizationInput;
};

export type MutationCreateProjectArgs = {
  input: CreateProjectInput;
};

export type MutationCreateRepoArgs = {
  input: CreateRepoInput;
};

export type MutationCreateReviewThreadArgs = {
  input: CreateReviewThreadInput;
};

export type MutationCreateSessionEndpointPreviewArgs = {
  endpointId: Scalars["ID"]["input"];
};

export type MutationCreateTerminalArgs = {
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  cols: Scalars["Int"]["input"];
  openInWorkspace?: InputMaybe<Scalars["Boolean"]["input"]>;
  rows: Scalars["Int"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type MutationCreateTicketArgs = {
  input: CreateTicketInput;
};

export type MutationDeleteAgentEnvironmentArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteApiTokenArgs = {
  provider: ApiTokenProvider;
};

export type MutationDeleteAppIntegrationBindingArgs = {
  id: Scalars["ID"]["input"];
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationDeleteChannelArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteChannelGroupArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteChannelMessageArgs = {
  messageId: Scalars["ID"]["input"];
};

export type MutationDeleteChatMessageArgs = {
  messageId: Scalars["ID"]["input"];
};

export type MutationDeleteIntegrationConnectionArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteOrgSecretArgs = {
  id: Scalars["ID"]["input"];
  orgId: Scalars["ID"]["input"];
};

export type MutationDeleteRepoArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteSessionArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteSessionGroupArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDenyBridgeAccessRequestArgs = {
  requestId: Scalars["ID"]["input"];
};

export type MutationDeployAppSessionArgs = {
  input: DeployAppSessionInput;
};

export type MutationDestroyTerminalArgs = {
  terminalId: Scalars["ID"]["input"];
};

export type MutationDisableSessionEndpointForwardingArgs = {
  endpointId: Scalars["ID"]["input"];
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationDismissInboxItemArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDismissSessionArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationEditChannelMessageArgs = {
  html: Scalars["String"]["input"];
  messageId: Scalars["ID"]["input"];
};

export type MutationEditChatMessageArgs = {
  html: Scalars["String"]["input"];
  messageId: Scalars["ID"]["input"];
};

export type MutationEditReviewCommentArgs = {
  body: Scalars["String"]["input"];
  commentId: Scalars["ID"]["input"];
};

export type MutationEnableSessionEndpointForwardingArgs = {
  accessMode?: InputMaybe<SessionEndpointAccessMode>;
  endpointId: Scalars["ID"]["input"];
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationEnqueueReviewInquiryArgs = {
  input: EnqueueReviewInquiryInput;
};

export type MutationForkSessionArgs = {
  eventId: Scalars["ID"]["input"];
};

export type MutationForwardSessionPortArgs = {
  accessMode?: InputMaybe<SessionEndpointAccessMode>;
  label?: InputMaybe<Scalars["String"]["input"]>;
  port: Scalars["Int"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationHideSessionTabArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type MutationImportWorktreeArgs = {
  branch?: InputMaybe<Scalars["String"]["input"]>;
  sessionId: Scalars["ID"]["input"];
  worktreePath: Scalars["String"]["input"];
};

export type MutationJoinChannelArgs = {
  channelId: Scalars["ID"]["input"];
};

export type MutationLeaveChannelArgs = {
  channelId: Scalars["ID"]["input"];
};

export type MutationLeaveChatArgs = {
  chatId: Scalars["ID"]["input"];
};

export type MutationLinkChannelRepoArgs = {
  baseBranch?: InputMaybe<Scalars["String"]["input"]>;
  channelId: Scalars["ID"]["input"];
  repoId: Scalars["ID"]["input"];
};

export type MutationLinkEntityToProjectArgs = {
  entityId: Scalars["ID"]["input"];
  entityType: EntityType;
  projectId: Scalars["ID"]["input"];
};

export type MutationLinkLinkedCheckoutRepoArgs = {
  localPath: Scalars["String"]["input"];
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationLinkSessionPullRequestArgs = {
  prUrl: Scalars["String"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type MutationLinkTicketArgs = {
  entityId: Scalars["ID"]["input"];
  entityType: EntityType;
  ticketId: Scalars["ID"]["input"];
};

export type MutationMoveChannelArgs = {
  input: MoveChannelInput;
};

export type MutationMoveSessionToCloudArgs = {
  commitMessage?: InputMaybe<Scalars["String"]["input"]>;
  conflictStrategy?: InputMaybe<SessionMoveConflictStrategy>;
  sessionId: Scalars["ID"]["input"];
};

export type MutationMoveSessionToRuntimeArgs = {
  commitMessage?: InputMaybe<Scalars["String"]["input"]>;
  conflictStrategy?: InputMaybe<SessionMoveConflictStrategy>;
  runtimeInstanceId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type MutationMuteScopeArgs = {
  scopeId: Scalars["ID"]["input"];
  scopeType: Scalars["String"]["input"];
};

export type MutationOpenReviewForPullRequestArgs = {
  pullRequestUrl: Scalars["String"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type MutationOpenWorkspaceBrowserArgs = {
  sessionGroupId: Scalars["ID"]["input"];
  url: Scalars["String"]["input"];
};

export type MutationQueueSessionMessageArgs = {
  attachmentKeys?: InputMaybe<Array<Scalars["String"]["input"]>>;
  imageKeys?: InputMaybe<Array<Scalars["String"]["input"]>>;
  interactionMode?: InputMaybe<Scalars["String"]["input"]>;
  sessionId: Scalars["ID"]["input"];
  text: Scalars["String"]["input"];
};

export type MutationReanchorReviewThreadArgs = {
  anchor: ReviewAnchorInput;
  threadId: Scalars["ID"]["input"];
};

export type MutationRefreshDesignSystemSourceArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationRefreshReviewSnapshotArgs = {
  reviewId: Scalars["ID"]["input"];
};

export type MutationRegisterPushTokenArgs = {
  platform: PushPlatform;
  token: Scalars["String"]["input"];
};

export type MutationRegisterRepoArgs = {
  input: CreateRepoInput;
};

export type MutationRegisterRepoWebhookArgs = {
  repoId: Scalars["ID"]["input"];
};

export type MutationRemoveOrgMemberArgs = {
  organizationId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
};

export type MutationRemoveQueuedMessageArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationRenameChatArgs = {
  chatId: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type MutationRenameSessionGroupArgs = {
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type MutationReorderChannelGroupsArgs = {
  input: ReorderChannelGroupsInput;
};

export type MutationReorderChannelsArgs = {
  input: ReorderChannelsInput;
};

export type MutationReorderQueuedMessagesArgs = {
  ids: Array<Scalars["ID"]["input"]>;
  sessionId: Scalars["ID"]["input"];
};

export type MutationReplyToReviewThreadArgs = {
  body: Scalars["String"]["input"];
  threadId: Scalars["ID"]["input"];
};

export type MutationRequestBridgeAccessArgs = {
  requestedCapabilities?: InputMaybe<Array<BridgeAccessCapability>>;
  requestedExpiresAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  runtimeInstanceId: Scalars["ID"]["input"];
  scopeType: BridgeAccessScopeType;
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationRequestPdfSessionExportArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationResizeTerminalArgs = {
  cols: Scalars["Int"]["input"];
  rows: Scalars["Int"]["input"];
  terminalId: Scalars["ID"]["input"];
};

export type MutationResolveReviewInquiryArgs = {
  inquiryId: Scalars["ID"]["input"];
  resolved: Scalars["Boolean"]["input"];
};

export type MutationResolveReviewThreadArgs = {
  resolved: Scalars["Boolean"]["input"];
  threadId: Scalars["ID"]["input"];
};

export type MutationRestartSessionProcessArgs = {
  appConfigId: Scalars["ID"]["input"];
  processConfigId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationRestoreLinkedCheckoutArgs = {
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationRestoreSessionTabArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type MutationRetryDesignSystemCommitArtifactArgs = {
  designSystemId: Scalars["ID"]["input"];
};

export type MutationRetrySessionConnectionArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type MutationRetrySessionGroupSetupArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationRevertSessionGroupFileChangeArgs = {
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationRevokeBridgeAccessGrantArgs = {
  grantId: Scalars["ID"]["input"];
};

export type MutationRotateSessionEndpointArgs = {
  endpointId: Scalars["ID"]["input"];
};

export type MutationRunSessionArgs = {
  id: Scalars["ID"]["input"];
  interactionMode?: InputMaybe<Scalars["String"]["input"]>;
  prompt?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationRunSessionGroupSetupScriptArgs = {
  scriptId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSaveDesignSystemArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationSaveManualElementEditArgs = {
  input: ManualElementEditInput;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSaveManualElementEditsArgs = {
  inputs: Array<ManualElementEditInput>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSaveReviewGuideArgs = {
  content: Scalars["JSON"]["input"];
  inquiryId: Scalars["ID"]["input"];
};

export type MutationSaveSessionGroupFileArgs = {
  content: Scalars["String"]["input"];
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSendChannelMessageArgs = {
  channelId: Scalars["ID"]["input"];
  html?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["ID"]["input"]>;
  text?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationSendChatMessageArgs = {
  chatId: Scalars["ID"]["input"];
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  html?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["ID"]["input"]>;
  text?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationSendMessageArgs = {
  channelId: Scalars["ID"]["input"];
  parentId?: InputMaybe<Scalars["ID"]["input"]>;
  text: Scalars["String"]["input"];
};

export type MutationSendSessionMessageArgs = {
  attachmentKeys?: InputMaybe<Array<Scalars["String"]["input"]>>;
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  imageKeys?: InputMaybe<Array<Scalars["String"]["input"]>>;
  interactionMode?: InputMaybe<Scalars["String"]["input"]>;
  sessionId: Scalars["ID"]["input"];
  text: Scalars["String"]["input"];
};

export type MutationSendTerminalInputArgs = {
  data: Scalars["String"]["input"];
  terminalId: Scalars["ID"]["input"];
};

export type MutationSetApiTokenArgs = {
  input: SetApiTokenInput;
};

export type MutationSetCodexCredentialArgs = {
  input: SetCodexCredentialInput;
};

export type MutationSetLinkedCheckoutAutoSyncArgs = {
  enabled: Scalars["Boolean"]["input"];
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSetOrgSecretArgs = {
  input: SetOrgSecretInput;
};

export type MutationSetReviewThreadSelectedArgs = {
  selected: Scalars["Boolean"]["input"];
  threadId: Scalars["ID"]["input"];
};

export type MutationStartSessionArgs = {
  input: StartSessionInput;
};

export type MutationStartSessionApplicationArgs = {
  appConfigId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationStartSessionProcessArgs = {
  appConfigId: Scalars["ID"]["input"];
  processConfigId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSteerQueuedMessageArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationStopSessionApplicationArgs = {
  appConfigId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationStopSessionProcessArgs = {
  appConfigId: Scalars["ID"]["input"];
  processConfigId: Scalars["ID"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationSubmitReviewToProviderArgs = {
  input: SubmitReviewInput;
};

export type MutationSubscribeArgs = {
  scopeId: Scalars["ID"]["input"];
  scopeType: Scalars["String"]["input"];
};

export type MutationSyncLinkedCheckoutArgs = {
  autoSyncEnabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  branch: Scalars["String"]["input"];
  commitMessage?: InputMaybe<Scalars["String"]["input"]>;
  commitSha?: InputMaybe<Scalars["String"]["input"]>;
  conflictStrategy?: InputMaybe<LinkedCheckoutSyncConflictStrategy>;
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type MutationTerminateSessionArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationTestAgentEnvironmentArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationUnassignTicketArgs = {
  ticketId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
};

export type MutationUnlinkTicketArgs = {
  entityId: Scalars["ID"]["input"];
  entityType: EntityType;
  ticketId: Scalars["ID"]["input"];
};

export type MutationUnmuteScopeArgs = {
  scopeId: Scalars["ID"]["input"];
  scopeType: Scalars["String"]["input"];
};

export type MutationUnregisterPushTokenArgs = {
  token: Scalars["String"]["input"];
};

export type MutationUnregisterRepoWebhookArgs = {
  repoId: Scalars["ID"]["input"];
};

export type MutationUnsubscribeArgs = {
  scopeId: Scalars["ID"]["input"];
  scopeType: Scalars["String"]["input"];
};

export type MutationUpdateAgentEnvironmentArgs = {
  input: UpdateAgentEnvironmentInput;
};

export type MutationUpdateBridgeAccessGrantArgs = {
  capabilities: Array<BridgeAccessCapability>;
  grantId: Scalars["ID"]["input"];
};

export type MutationUpdateChannelArgs = {
  id: Scalars["ID"]["input"];
  input: UpdateChannelInput;
};

export type MutationUpdateChannelGroupArgs = {
  id: Scalars["ID"]["input"];
  input: UpdateChannelGroupInput;
};

export type MutationUpdateDesignElementStylesArgs = {
  elementId: Scalars["String"]["input"];
  expectedSourceHash: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
  styles: DesignElementStylesInput;
};

export type MutationUpdateDesignElementTextArgs = {
  elementId: Scalars["String"]["input"];
  expectedSourceHash: Scalars["String"]["input"];
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
  text: Scalars["String"]["input"];
};

export type MutationUpdateOrgMemberRoleArgs = {
  organizationId: Scalars["ID"]["input"];
  role: UserRole;
  userId: Scalars["ID"]["input"];
};

export type MutationUpdatePdfSessionFormatArgs = {
  height: Scalars["Float"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
  unit: Scalars["String"]["input"];
  width: Scalars["Float"]["input"];
};

export type MutationUpdateQueuedMessageArgs = {
  id: Scalars["ID"]["input"];
  text: Scalars["String"]["input"];
};

export type MutationUpdateRepoArgs = {
  id: Scalars["ID"]["input"];
  input: UpdateRepoInput;
};

export type MutationUpdateSessionConfigArgs = {
  designSystemVersionId?: InputMaybe<Scalars["ID"]["input"]>;
  hosting?: InputMaybe<HostingMode>;
  model?: InputMaybe<Scalars["String"]["input"]>;
  reasoningEffort?: InputMaybe<Scalars["String"]["input"]>;
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionId: Scalars["ID"]["input"];
  tool?: InputMaybe<CodingTool>;
};

export type MutationUpdateSessionDefaultsArgs = {
  input: UpdateSessionDefaultsInput;
};

export type MutationUpdateSessionEndpointTrafficCaptureArgs = {
  endpointId: Scalars["ID"]["input"];
  mode: EndpointTrafficCaptureMode;
};

export type MutationUpdateSessionGroupVisibilityArgs = {
  id: Scalars["ID"]["input"];
  visibility: SessionGroupVisibility;
};

export type MutationUpdateTicketArgs = {
  id: Scalars["ID"]["input"];
  input: UpdateTicketInput;
};

export type MutationUpsertAppIntegrationBindingArgs = {
  input: UpsertAppIntegrationBindingInput;
};

export type NangoConnectSession = {
  __typename?: "NangoConnectSession";
  connectLink: Scalars["String"]["output"];
  expiresAt: Scalars["DateTime"]["output"];
};

export type Notification = {
  __typename?: "Notification";
  id: Scalars["ID"]["output"];
  message: Scalars["String"]["output"];
  timestamp: Scalars["DateTime"]["output"];
  type: Scalars["String"]["output"];
};

export type OrgMember = {
  __typename?: "OrgMember";
  joinedAt: Scalars["DateTime"]["output"];
  organization: Organization;
  role: UserRole;
  user: User;
};

export type OrgSecret = {
  __typename?: "OrgSecret";
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  orgId: Scalars["ID"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
};

export type Organization = {
  __typename?: "Organization";
  agentEnvironments: Array<AgentEnvironment>;
  channels: Array<Channel>;
  id: Scalars["ID"]["output"];
  members: Array<OrgMember>;
  name: Scalars["String"]["output"];
  projects: Array<Project>;
  repos: Array<Repo>;
};

export type Participant = {
  __typename?: "Participant";
  muted: Scalars["Boolean"]["output"];
  scopeId: Scalars["ID"]["output"];
  scopeType: Scalars["String"]["output"];
  subscribedAt: Scalars["DateTime"]["output"];
  user: User;
  userId: Scalars["ID"]["output"];
};

export type PortEndpoint = {
  __typename?: "PortEndpoint";
  label: Scalars["String"]["output"];
  port: Scalars["Int"]["output"];
  status: Scalars["String"]["output"];
  url: Scalars["String"]["output"];
};

export type Priority = "high" | "low" | "medium" | "urgent";

export type Project = {
  __typename?: "Project";
  channels: Array<Channel>;
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  repo?: Maybe<Repo>;
  sessions: Array<Session>;
  tickets: Array<Ticket>;
};

export type PullRequestCheckStatus = "failure" | "pending" | "success" | "unknown";

export type PullRequestReviewStatus = "approved" | "changes_requested" | "pending" | "unknown";

export type PushPlatform = "android" | "ios";

export type Query = {
  __typename?: "Query";
  agentEnvironments: Array<AgentEnvironment>;
  /** Animation-kind session groups for the org (the sidebar Animations section). */
  animationSessionGroups: Array<SessionGroup>;
  appDeployments: Array<AppDeployment>;
  appIntegrationBindings: Array<AppIntegrationBinding>;
  /**
   * App-kind session groups for the org. Apps have no channel, so this is their
   * listing surface (the sidebar Apps section).
   */
  appSessionGroups: Array<SessionGroup>;
  artifacts: Array<Artifact>;
  availableRuntimes: Array<SessionRuntimeInstance>;
  availableSessionRuntimes: Array<SessionRuntimeInstance>;
  bridgeRuntimeAccess: BridgeRuntimeAccess;
  channel?: Maybe<Channel>;
  channelGroups: Array<ChannelGroup>;
  channelMessages: Array<Message>;
  channelTerminals: Array<Terminal>;
  channels: Array<Channel>;
  chat?: Maybe<Chat>;
  chatMessages: Array<Message>;
  chats: Array<Chat>;
  designElementStyleSource: DesignElementStyleSource;
  designElementTextSource: DesignElementTextSource;
  /** Design-kind session groups for the org (the sidebar Designs section). */
  designSessionGroups: Array<SessionGroup>;
  designSystem?: Maybe<DesignSystem>;
  designSystemCommitArtifacts: DesignSystemCommitArtifactConnection;
  designSystemVersions: Array<DesignSystemVersion>;
  designSystems: Array<DesignSystem>;
  endpointTraffic: Array<EndpointTrafficEntry>;
  events: Array<Event>;
  hiddenSessionTabs: Array<HiddenSessionTab>;
  inboxItems: Array<InboxItem>;
  integrationConnections: Array<IntegrationConnection>;
  linkedCheckoutChangedFile: LinkedCheckoutChangedFile;
  linkedCheckoutStatus: LinkedCheckoutStatus;
  myApiTokens: Array<ApiTokenStatus>;
  myBridgeRuntimes: Array<BridgeRuntime>;
  myCodexCredential?: Maybe<CodexCredentialStatus>;
  myConnections: Array<ConnectionsBridge>;
  myOrganizations: Array<OrgMember>;
  mySessions: Array<Session>;
  nangoIntegrationConfigured: Scalars["Boolean"]["output"];
  orgSecrets: Array<OrgSecret>;
  organization?: Maybe<Organization>;
  participants: Array<Participant>;
  pdfSessionDownloadUrl?: Maybe<Scalars["String"]["output"]>;
  /** PDF-kind session groups for the org (the sidebar PDFs section). */
  pdfSessionGroups: Array<SessionGroup>;
  pdfSessionPreviewUrl?: Maybe<Scalars["String"]["output"]>;
  project?: Maybe<Project>;
  projects: Array<Project>;
  repo?: Maybe<Repo>;
  repoBranches: Array<Scalars["String"]["output"]>;
  /** Existing on-disk worktrees of a repo on a local runtime, available to import. */
  repoWorktrees: Array<RepoWorktree>;
  repos: Array<Repo>;
  review?: Maybe<Review>;
  /** Read at most 80 lines from the immutable snapshot head, including files outside the diff. */
  reviewCodeExcerpt: ReviewCodeExcerpt;
  reviewDiffFile: ReviewDiffFile;
  reviewForSessionGroup?: Maybe<Review>;
  searchMessages: Array<MessageSearchHit>;
  searchSessions: SessionSearchResults;
  searchUsers: Array<User>;
  session?: Maybe<Session>;
  sessionApplicationLogs: Array<SessionApplicationLogEntry>;
  sessionApplicationProcesses: Array<SessionApplicationProcess>;
  sessionApplicationState: SessionApplicationState;
  sessionEndpoints: Array<SessionEndpoint>;
  sessionEventsAroundEvent: Array<Event>;
  sessionGroup?: Maybe<SessionGroup>;
  sessionGroupBranchDiff: Array<BranchDiffFile>;
  sessionGroupDirectoryEntries: Array<SessionGroupDirectoryEntry>;
  sessionGroupFileAtRef: Scalars["String"]["output"];
  sessionGroupFileContent: Scalars["String"]["output"];
  sessionGroupFileContentWithSource: SessionGroupFileContentResult;
  sessionGroupFileTree: SessionGroupFileTree;
  sessionGroupFiles: Array<Scalars["String"]["output"]>;
  sessionGroupPullRequestStatuses: Array<SessionPullRequestStatus>;
  sessionGroupWorktreeChanges: WorktreeChangesResult;
  sessionGroups: Array<SessionGroup>;
  sessionMessages: Array<SessionMessage>;
  sessionPromptIndex: Array<SessionPromptIndexItem>;
  sessionSetupScriptRuns: Array<SessionSetupScriptRun>;
  sessionSlashCommands: Array<SlashCommand>;
  sessionTerminals: Array<Terminal>;
  sessionTimeline: SessionTimelinePage;
  sessions: Array<Session>;
  supportedAppIntegrations: Array<SupportedAppIntegration>;
  terminalCapture: TerminalCapture;
  threadReplies: Array<Message>;
  threadSummary?: Maybe<ThreadSummary>;
  ticket?: Maybe<Ticket>;
  tickets: Array<Ticket>;
};

export type QueryAgentEnvironmentsArgs = {
  orgId: Scalars["ID"]["input"];
};

export type QueryAnimationSessionGroupsArgs = {
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryAppDeploymentsArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryAppIntegrationBindingsArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryAppSessionGroupsArgs = {
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryArtifactsArgs = {
  key?: InputMaybe<Scalars["String"]["input"]>;
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionId?: InputMaybe<Scalars["ID"]["input"]>;
  type?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryAvailableRuntimesArgs = {
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
  tool: CodingTool;
};

export type QueryAvailableSessionRuntimesArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type QueryBridgeRuntimeAccessArgs = {
  runtimeInstanceId: Scalars["ID"]["input"];
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryChannelArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryChannelGroupsArgs = {
  organizationId: Scalars["ID"]["input"];
};

export type QueryChannelMessagesArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  channelId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryChannelTerminalsArgs = {
  bridgeRuntimeId: Scalars["ID"]["input"];
  channelId: Scalars["ID"]["input"];
};

export type QueryChannelsArgs = {
  memberOnly?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  projectId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryChatArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryChatMessagesArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  chatId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryDesignElementStyleSourceArgs = {
  elementId: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryDesignElementTextSourceArgs = {
  elementId: Scalars["String"]["input"];
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryDesignSessionGroupsArgs = {
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryDesignSystemArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryDesignSystemCommitArtifactsArgs = {
  after?: InputMaybe<Scalars["String"]["input"]>;
  designSystemId: Scalars["ID"]["input"];
  first?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryDesignSystemVersionsArgs = {
  designSystemId: Scalars["ID"]["input"];
};

export type QueryDesignSystemsArgs = {
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryEndpointTrafficArgs = {
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  endpointId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryEventsArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  afterEventId?: InputMaybe<Scalars["ID"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeEventId?: InputMaybe<Scalars["ID"]["input"]>;
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]>>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  scope?: InputMaybe<ScopeInput>;
  types?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type QueryHiddenSessionTabsArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryInboxItemsArgs = {
  organizationId: Scalars["ID"]["input"];
  status?: InputMaybe<InboxItemStatus>;
};

export type QueryLinkedCheckoutChangedFileArgs = {
  filePath: Scalars["String"]["input"];
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryLinkedCheckoutStatusArgs = {
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryMySessionsArgs = {
  agentStatus?: InputMaybe<AgentStatus>;
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  includeMerged?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryOrgSecretsArgs = {
  orgId: Scalars["ID"]["input"];
};

export type QueryOrganizationArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryParticipantsArgs = {
  scopeId: Scalars["ID"]["input"];
  scopeType: Scalars["String"]["input"];
};

export type QueryPdfSessionDownloadUrlArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryPdfSessionGroupsArgs = {
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryPdfSessionPreviewUrlArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QueryProjectArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryProjectsArgs = {
  organizationId: Scalars["ID"]["input"];
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryRepoArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryRepoBranchesArgs = {
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryRepoWorktreesArgs = {
  repoId: Scalars["ID"]["input"];
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryReposArgs = {
  organizationId: Scalars["ID"]["input"];
};

export type QueryReviewArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryReviewCodeExcerptArgs = {
  endLine: Scalars["Int"]["input"];
  filePath: Scalars["String"]["input"];
  snapshotId: Scalars["ID"]["input"];
  startLine: Scalars["Int"]["input"];
};

export type QueryReviewDiffFileArgs = {
  filePath: Scalars["String"]["input"];
  snapshotId: Scalars["ID"]["input"];
};

export type QueryReviewForSessionGroupArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySearchMessagesArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  query: Scalars["String"]["input"];
};

export type QuerySearchSessionsArgs = {
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  query: Scalars["String"]["input"];
};

export type QuerySearchUsersArgs = {
  query: Scalars["String"]["input"];
};

export type QuerySessionArgs = {
  id: Scalars["ID"]["input"];
};

export type QuerySessionApplicationLogsArgs = {
  beforeSequence?: InputMaybe<Scalars["Int"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  processId: Scalars["ID"]["input"];
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QuerySessionApplicationProcessesArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionApplicationStateArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionEndpointsArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionEventsAroundEventArgs = {
  eventId: Scalars["ID"]["input"];
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]>>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionGroupArgs = {
  id: Scalars["ID"]["input"];
};

export type QuerySessionGroupBranchDiffArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupDirectoryEntriesArgs = {
  depth?: InputMaybe<Scalars["Int"]["input"]>;
  directoryPath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupFileAtRefArgs = {
  filePath: Scalars["String"]["input"];
  ref: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupFileContentArgs = {
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupFileContentWithSourceArgs = {
  filePath: Scalars["String"]["input"];
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupFileTreeArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupFilesArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupPullRequestStatusesArgs = {
  ids: Array<Scalars["ID"]["input"]>;
};

export type QuerySessionGroupWorktreeChangesArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionGroupsArgs = {
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
  channelId: Scalars["ID"]["input"];
  includeActiveMerged?: InputMaybe<Scalars["Boolean"]["input"]>;
  status?: InputMaybe<SessionGroupStatus>;
};

export type QuerySessionMessagesArgs = {
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeMessageId?: InputMaybe<Scalars["ID"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionPromptIndexArgs = {
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionSetupScriptRunsArgs = {
  sessionGroupId: Scalars["ID"]["input"];
};

export type QuerySessionSlashCommandsArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionTerminalsArgs = {
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionTimelineArgs = {
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeEventId?: InputMaybe<Scalars["ID"]["input"]>;
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]>>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type QuerySessionsArgs = {
  filters?: InputMaybe<SessionFilters>;
  organizationId: Scalars["ID"]["input"];
};

export type QueryTerminalCaptureArgs = {
  maxBytes?: InputMaybe<Scalars["Int"]["input"]>;
  plainText?: InputMaybe<Scalars["Boolean"]["input"]>;
  terminalId: Scalars["ID"]["input"];
};

export type QueryThreadRepliesArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  rootMessageId: Scalars["ID"]["input"];
};

export type QueryThreadSummaryArgs = {
  rootMessageId: Scalars["ID"]["input"];
};

export type QueryTicketArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryTicketsArgs = {
  filters?: InputMaybe<TicketFilters>;
  organizationId: Scalars["ID"]["input"];
};

export type QueuedMessage = {
  __typename?: "QueuedMessage";
  attachmentKeys: Array<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  imageKeys: Array<Scalars["String"]["output"]>;
  interactionMode?: Maybe<Scalars["String"]["output"]>;
  position: Scalars["Int"]["output"];
  sessionId: Scalars["ID"]["output"];
  text: Scalars["String"]["output"];
};

export type ReorderChannelGroupsInput = {
  groupIds: Array<Scalars["ID"]["input"]>;
  organizationId: Scalars["ID"]["input"];
};

export type ReorderChannelsInput = {
  channelIds: Array<Scalars["ID"]["input"]>;
  groupId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type Repo = {
  __typename?: "Repo";
  applicationConfig: RepoApplicationConfig;
  defaultBranch: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  projects: Array<Project>;
  provider: RepoProvider;
  remoteUrl?: Maybe<Scalars["String"]["output"]>;
  sessions: Array<Session>;
  webhookActive: Scalars["Boolean"]["output"];
};

export type RepoApplicationConfig = {
  __typename?: "RepoApplicationConfig";
  applications: Array<RepoApplicationDefinition>;
  runScripts: Array<RepoRunScript>;
  setupScripts: Array<RepoSetupScript>;
};

export type RepoApplicationConfigInput = {
  applications?: InputMaybe<Array<RepoApplicationDefinitionInput>>;
  runScripts?: InputMaybe<Array<RepoRunScriptInput>>;
  setupScripts?: InputMaybe<Array<RepoSetupScriptInput>>;
};

export type RepoApplicationDefinition = {
  __typename?: "RepoApplicationDefinition";
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  processes: Array<RepoProcessDefinition>;
};

export type RepoApplicationDefinitionInput = {
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
  processes: Array<RepoProcessDefinitionInput>;
};

export type RepoEnvVar = {
  __typename?: "RepoEnvVar";
  key: Scalars["String"]["output"];
  secretName: Scalars["String"]["output"];
};

export type RepoEnvVarInput = {
  key: Scalars["String"]["input"];
  secretName: Scalars["String"]["input"];
};

export type RepoPortDefinition = {
  __typename?: "RepoPortDefinition";
  defaultForwardingEnabled: Scalars["Boolean"]["output"];
  healthPath?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  label: Scalars["String"]["output"];
  port: Scalars["Int"]["output"];
  protocol: Scalars["String"]["output"];
};

export type RepoPortDefinitionInput = {
  defaultForwardingEnabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  healthPath?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["ID"]["input"];
  label: Scalars["String"]["input"];
  port: Scalars["Int"]["input"];
  protocol?: InputMaybe<Scalars["String"]["input"]>;
};

export type RepoProcessDefinition = {
  __typename?: "RepoProcessDefinition";
  command: Scalars["String"]["output"];
  env: Array<RepoEnvVar>;
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  ports: Array<RepoPortDefinition>;
  required: Scalars["Boolean"]["output"];
  workingDirectory?: Maybe<Scalars["String"]["output"]>;
};

export type RepoProcessDefinitionInput = {
  command: Scalars["String"]["input"];
  env?: InputMaybe<Array<RepoEnvVarInput>>;
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
  ports?: InputMaybe<Array<RepoPortDefinitionInput>>;
  required?: InputMaybe<Scalars["Boolean"]["input"]>;
  workingDirectory?: InputMaybe<Scalars["String"]["input"]>;
};

export type RepoProvider = "github" | "managed";

export type RepoRunScript = {
  __typename?: "RepoRunScript";
  command: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
};

export type RepoRunScriptInput = {
  command: Scalars["String"]["input"];
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type RepoSetupScript = {
  __typename?: "RepoSetupScript";
  command: Scalars["String"]["output"];
  env: Array<RepoEnvVar>;
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  workingDirectory?: Maybe<Scalars["String"]["output"]>;
};

export type RepoSetupScriptInput = {
  command: Scalars["String"]["input"];
  env?: InputMaybe<Array<RepoEnvVarInput>>;
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
  workingDirectory?: InputMaybe<Scalars["String"]["input"]>;
};

/** An existing git worktree of a repo on a local runtime, offered for import. */
export type RepoWorktree = {
  __typename?: "RepoWorktree";
  branch?: Maybe<Scalars["String"]["output"]>;
  head?: Maybe<Scalars["String"]["output"]>;
  isMain: Scalars["Boolean"]["output"];
  /** True when the worktree is already managed by Trace (not a candidate for import). */
  isTraceManaged: Scalars["Boolean"]["output"];
  path: Scalars["String"]["output"];
};

export type Review = {
  __typename?: "Review";
  attachedSession: Session;
  attachedSessionId: Scalars["ID"]["output"];
  channel?: Maybe<Channel>;
  channelId?: Maybe<Scalars["ID"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  currentSnapshot?: Maybe<ReviewSnapshot>;
  currentSnapshotId?: Maybe<Scalars["ID"]["output"]>;
  description: Scalars["String"]["output"];
  guides: Array<ReviewGuide>;
  id: Scalars["ID"]["output"];
  inquiries: Array<ReviewInquiry>;
  organizationId: Scalars["ID"]["output"];
  provider: RepoProvider;
  pullRequestNumber: Scalars["Int"]["output"];
  pullRequestUrl: Scalars["String"]["output"];
  remotePullRequestId: Scalars["String"]["output"];
  repository: Repo;
  repositoryId: Scalars["ID"]["output"];
  snapshots: Array<ReviewSnapshot>;
  sourceSessionGroup?: Maybe<SessionGroup>;
  sourceSessionGroupId?: Maybe<Scalars["ID"]["output"]>;
  status: ReviewStatus;
  threads: Array<ReviewThread>;
  title: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
};

export type ReviewAnchor = {
  __typename?: "ReviewAnchor";
  baseBlobId?: Maybe<Scalars["String"]["output"]>;
  context: Scalars["String"]["output"];
  endLine: Scalars["Int"]["output"];
  filePath: Scalars["String"]["output"];
  headBlobId?: Maybe<Scalars["String"]["output"]>;
  hunkId?: Maybe<Scalars["String"]["output"]>;
  originalLine?: Maybe<Scalars["Int"]["output"]>;
  selectedText: Scalars["String"]["output"];
  side: ReviewDiffSide;
  snapshotId: Scalars["ID"]["output"];
  startLine: Scalars["Int"]["output"];
  status: ReviewAnchorStatus;
};

export type ReviewAnchorInput = {
  baseBlobId?: InputMaybe<Scalars["String"]["input"]>;
  context: Scalars["String"]["input"];
  endLine: Scalars["Int"]["input"];
  filePath: Scalars["String"]["input"];
  headBlobId?: InputMaybe<Scalars["String"]["input"]>;
  hunkId?: InputMaybe<Scalars["String"]["input"]>;
  originalLine?: InputMaybe<Scalars["Int"]["input"]>;
  selectedText: Scalars["String"]["input"];
  side: ReviewDiffSide;
  snapshotId: Scalars["ID"]["input"];
  startLine: Scalars["Int"]["input"];
};

export type ReviewAnchorStatus = "ambiguous" | "current" | "outdated" | "relocated";

/** Exact head-commit source for a bounded Guide reference, including which lines were added. */
export type ReviewCodeExcerpt = {
  __typename?: "ReviewCodeExcerpt";
  addedLines: Array<Scalars["Int"]["output"]>;
  content: Scalars["String"]["output"];
  endLine: Scalars["Int"]["output"];
  path: Scalars["String"]["output"];
  snapshotId: Scalars["ID"]["output"];
  startLine: Scalars["Int"]["output"];
};

export type ReviewComment = {
  __typename?: "ReviewComment";
  author: User;
  authorId: Scalars["ID"]["output"];
  body: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  deletedAt?: Maybe<Scalars["DateTime"]["output"]>;
  editedAt?: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  providerCommentId?: Maybe<Scalars["String"]["output"]>;
  threadId: Scalars["ID"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
};

export type ReviewDelivery = {
  __typename?: "ReviewDelivery";
  attempts: Scalars["Int"]["output"];
  completedAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  disposition: ReviewDisposition;
  error?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  idempotencyKey: Scalars["String"]["output"];
  providerCommentIds?: Maybe<Scalars["JSON"]["output"]>;
  providerReviewId?: Maybe<Scalars["String"]["output"]>;
  reviewId: Scalars["ID"]["output"];
  snapshotId: Scalars["ID"]["output"];
  status: Scalars["String"]["output"];
  threadIds: Array<Scalars["ID"]["output"]>;
};

export type ReviewDeliveryStatus =
  | "delivered"
  | "delivery_failed"
  | "outdated"
  | "selected"
  | "trace_only";

export type ReviewDiffFile = {
  __typename?: "ReviewDiffFile";
  additions: Scalars["Int"]["output"];
  deletions: Scalars["Int"]["output"];
  modifiedContent?: Maybe<Scalars["String"]["output"]>;
  originalContent?: Maybe<Scalars["String"]["output"]>;
  patch: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
  previousPath?: Maybe<Scalars["String"]["output"]>;
  snapshotId: Scalars["ID"]["output"];
  status: Scalars["String"]["output"];
  truncated: Scalars["Boolean"]["output"];
};

export type ReviewDiffSide = "base" | "head";

export type ReviewDisposition = "approve" | "comment" | "request_changes";

export type ReviewFile = {
  __typename?: "ReviewFile";
  additions: Scalars["Int"]["output"];
  commentCount: Scalars["Int"]["output"];
  deletions: Scalars["Int"]["output"];
  patchAvailable: Scalars["Boolean"]["output"];
  path: Scalars["String"]["output"];
  previousPath?: Maybe<Scalars["String"]["output"]>;
  status: Scalars["String"]["output"];
  viewed: Scalars["Boolean"]["output"];
};

export type ReviewGuide = {
  __typename?: "ReviewGuide";
  content: Scalars["JSON"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  generationInquiryId: Scalars["ID"]["output"];
  id: Scalars["ID"]["output"];
  intent: Scalars["String"]["output"];
  reviewId: Scalars["ID"]["output"];
  snapshotId: Scalars["ID"]["output"];
  status: ReviewGuideStatus;
  title: Scalars["String"]["output"];
  version: Scalars["Int"]["output"];
};

/** A focused, ordered step in a Guide's code walkthrough. Line numbers refer to the head commit. */
export type ReviewGuideReference = {
  __typename?: "ReviewGuideReference";
  endLine: Scalars["Int"]["output"];
  explanation: Scalars["String"]["output"];
  filePath: Scalars["String"]["output"];
  startLine: Scalars["Int"]["output"];
  title: Scalars["String"]["output"];
};

export type ReviewGuideStatus = "earlier" | "ready";

export type ReviewInquiry = {
  __typename?: "ReviewInquiry";
  anchor?: Maybe<Scalars["JSON"]["output"]>;
  completedAt?: Maybe<Scalars["DateTime"]["output"]>;
  context: Scalars["JSON"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  error?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  position: Scalars["Int"]["output"];
  question: Scalars["String"]["output"];
  resolvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  resolvedById?: Maybe<Scalars["ID"]["output"]>;
  responseMessage?: Maybe<SessionMessage>;
  responseMessageId?: Maybe<Scalars["ID"]["output"]>;
  reviewId: Scalars["ID"]["output"];
  sessionId: Scalars["ID"]["output"];
  sessionMessage?: Maybe<SessionMessage>;
  sessionMessageId?: Maybe<Scalars["ID"]["output"]>;
  snapshotId: Scalars["ID"]["output"];
  sourceKind: ReviewInquirySourceKind;
  startedAt?: Maybe<Scalars["DateTime"]["output"]>;
  state: ReviewInquiryState;
  structuredResult?: Maybe<Scalars["JSON"]["output"]>;
};

export type ReviewInquirySourceKind =
  | "diff_anchor"
  | "guide_anchor"
  | "guide_generation"
  | "thread";

export type ReviewInquiryState = "cancelled" | "completed" | "failed" | "queued" | "running";

export type ReviewSnapshot = {
  __typename?: "ReviewSnapshot";
  baseSha: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdById: Scalars["ID"]["output"];
  diffFormatVersion: Scalars["Int"]["output"];
  files: Array<ReviewFile>;
  headSha: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  patchByteLength: Scalars["Int"]["output"];
  patchChecksum: Scalars["String"]["output"];
  patchStorageKey: Scalars["String"]["output"];
  providerMetadata: Scalars["JSON"]["output"];
  reviewId: Scalars["ID"]["output"];
  status: ReviewSnapshotStatus;
};

export type ReviewSnapshotStatus = "archived" | "current";

export type ReviewStatus = "archived" | "open";

export type ReviewThread = {
  __typename?: "ReviewThread";
  anchor?: Maybe<ReviewAnchor>;
  author: User;
  authorId: Scalars["ID"]["output"];
  comments: Array<ReviewComment>;
  createdAt: Scalars["DateTime"]["output"];
  deliveredAt?: Maybe<Scalars["DateTime"]["output"]>;
  deliveryError?: Maybe<Scalars["String"]["output"]>;
  deliveryStatus: ReviewDeliveryStatus;
  guideChapterId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  originSnapshotId: Scalars["ID"]["output"];
  providerCommentId?: Maybe<Scalars["String"]["output"]>;
  providerReviewId?: Maybe<Scalars["String"]["output"]>;
  resolvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  resolvedById?: Maybe<Scalars["ID"]["output"]>;
  reviewId: Scalars["ID"]["output"];
  scope: ReviewThreadScope;
  updatedAt: Scalars["DateTime"]["output"];
};

export type ReviewThreadScope = "file" | "general" | "guide_explanation" | "line";

export type ScopeInput = {
  id: Scalars["ID"]["input"];
  type: ScopeType;
};

export type ScopeType = "channel" | "chat" | "review" | "session" | "system" | "ticket";

export type Session = {
  __typename?: "Session";
  agentStatus: AgentStatus;
  artifacts: Array<Artifact>;
  branch?: Maybe<Scalars["String"]["output"]>;
  cacheCreationTokens: Scalars["Float"]["output"];
  cacheReadTokens: Scalars["Float"]["output"];
  channel?: Maybe<Channel>;
  connection?: Maybe<SessionConnection>;
  costUsd: Scalars["Float"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  createdById: Scalars["ID"]["output"];
  endpoints?: Maybe<SessionEndpoints>;
  hosting: HostingMode;
  id: Scalars["ID"]["output"];
  inputTokens: Scalars["Float"]["output"];
  lastMessageAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUserMessageAt?: Maybe<Scalars["DateTime"]["output"]>;
  model?: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  outputTokens: Scalars["Float"]["output"];
  prUrl?: Maybe<Scalars["String"]["output"]>;
  projects: Array<Project>;
  queuedMessages: Array<QueuedMessage>;
  reasoningEffort?: Maybe<Scalars["String"]["output"]>;
  repo?: Maybe<Repo>;
  sessionGroup?: Maybe<SessionGroup>;
  sessionGroupId?: Maybe<Scalars["ID"]["output"]>;
  sessionStatus: SessionStatus;
  tickets: Array<Ticket>;
  tool: CodingTool;
  toolSessionId?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  workdir?: Maybe<Scalars["String"]["output"]>;
  worktreeDeleted: Scalars["Boolean"]["output"];
};

export type SessionApplicationLogEntry = {
  __typename?: "SessionApplicationLogEntry";
  data: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  processId: Scalars["ID"]["output"];
  sequence: Scalars["Int"]["output"];
  stream: Scalars["String"]["output"];
  timestamp: Scalars["DateTime"]["output"];
};

export type SessionApplicationProcess = {
  __typename?: "SessionApplicationProcess";
  appConfigId: Scalars["String"]["output"];
  endpoints: Array<SessionEndpoint>;
  exitCode?: Maybe<Scalars["Int"]["output"]>;
  id: Scalars["ID"]["output"];
  label: Scalars["String"]["output"];
  lastError?: Maybe<Scalars["String"]["output"]>;
  processConfigId: Scalars["String"]["output"];
  runtimeInstanceId?: Maybe<Scalars["String"]["output"]>;
  sessionGroupId: Scalars["ID"]["output"];
  startedAt?: Maybe<Scalars["DateTime"]["output"]>;
  status: ApplicationProcessStatus;
  stoppedAt?: Maybe<Scalars["DateTime"]["output"]>;
};

export type SessionApplicationState = {
  __typename?: "SessionApplicationState";
  applications: Array<RepoApplicationDefinition>;
  processes: Array<SessionApplicationProcess>;
};

export type SessionConnection = {
  __typename?: "SessionConnection";
  adapterType?: Maybe<Scalars["String"]["output"]>;
  /**
   * When false, the frontend should not auto-retry the connection — only manual
   * Retry/Move can unblock. Used for non-transient failures like the home bridge
   * being offline, where repeated retries produce noise without progress.
   */
  autoRetryable?: Maybe<Scalars["Boolean"]["output"]>;
  canMove: Scalars["Boolean"]["output"];
  canRetry: Scalars["Boolean"]["output"];
  connectedAt?: Maybe<Scalars["DateTime"]["output"]>;
  connectingAt?: Maybe<Scalars["DateTime"]["output"]>;
  disconnectedAt?: Maybe<Scalars["DateTime"]["output"]>;
  environmentId?: Maybe<Scalars["String"]["output"]>;
  failedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastDeliveryFailureAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastError?: Maybe<Scalars["String"]["output"]>;
  lastSeen?: Maybe<Scalars["DateTime"]["output"]>;
  providerRuntimeId?: Maybe<Scalars["String"]["output"]>;
  providerRuntimeUrl?: Maybe<Scalars["String"]["output"]>;
  provisioningAt?: Maybe<Scalars["DateTime"]["output"]>;
  reconnectedAt?: Maybe<Scalars["DateTime"]["output"]>;
  requestedAt?: Maybe<Scalars["DateTime"]["output"]>;
  retryCount: Scalars["Int"]["output"];
  runtimeInstanceId?: Maybe<Scalars["String"]["output"]>;
  runtimeLabel?: Maybe<Scalars["String"]["output"]>;
  state: SessionConnectionState;
  stoppedAt?: Maybe<Scalars["DateTime"]["output"]>;
  stoppingAt?: Maybe<Scalars["DateTime"]["output"]>;
  timedOutAt?: Maybe<Scalars["DateTime"]["output"]>;
};

export type SessionConnectionState =
  | "booting"
  | "connected"
  | "connecting"
  | "degraded"
  | "deprovision_failed"
  | "deprovisioned"
  | "disconnected"
  | "failed"
  | "pending"
  | "provisioning"
  | "requested"
  | "stopped"
  | "stopping"
  | "timed_out";

export type SessionEndpoint = {
  __typename?: "SessionEndpoint";
  accessMode: SessionEndpointAccessMode;
  appConfigId?: Maybe<Scalars["String"]["output"]>;
  disabledAt?: Maybe<Scalars["DateTime"]["output"]>;
  enabledAt?: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  key: Scalars["String"]["output"];
  label: Scalars["String"]["output"];
  portConfigId?: Maybe<Scalars["String"]["output"]>;
  processConfigId?: Maybe<Scalars["String"]["output"]>;
  revokedAt?: Maybe<Scalars["DateTime"]["output"]>;
  sessionGroupId: Scalars["ID"]["output"];
  source: SessionEndpointSource;
  status: SessionEndpointStatus;
  targetPort: Scalars["Int"]["output"];
  trafficCaptureMode: EndpointTrafficCaptureMode;
  url: Scalars["String"]["output"];
};

export type SessionEndpointAccessMode = "private" | "public";

export type SessionEndpointPreview = {
  __typename?: "SessionEndpointPreview";
  expiresAt: Scalars["DateTime"]["output"];
  url: Scalars["String"]["output"];
};

export type SessionEndpointSource = "application" | "manual";

export type SessionEndpointStatus = "disabled" | "enabled" | "revoked" | "unavailable";

export type SessionEndpoints = {
  __typename?: "SessionEndpoints";
  ports: Array<PortEndpoint>;
  terminals: Array<TerminalEndpoint>;
};

export type SessionFilters = {
  agentStatus?: InputMaybe<AgentStatus>;
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  includeArchived?: InputMaybe<Scalars["Boolean"]["input"]>;
  includeMerged?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
  tool?: InputMaybe<CodingTool>;
};

export type SessionGroup = {
  __typename?: "SessionGroup";
  animationPreviewCapturedAt?: Maybe<Scalars["DateTime"]["output"]>;
  animationPreviewCommitSha?: Maybe<Scalars["String"]["output"]>;
  animationPreviewError?: Maybe<Scalars["String"]["output"]>;
  animationPreviewStatus?: Maybe<Scalars["String"]["output"]>;
  animationPreviewUrl?: Maybe<Scalars["String"]["output"]>;
  archivedAt?: Maybe<Scalars["DateTime"]["output"]>;
  branch?: Maybe<Scalars["String"]["output"]>;
  channel?: Maybe<Channel>;
  connection?: Maybe<SessionConnection>;
  createdAt: Scalars["DateTime"]["output"];
  designPreviewCapturedAt?: Maybe<Scalars["DateTime"]["output"]>;
  designPreviewCommitSha?: Maybe<Scalars["String"]["output"]>;
  designPreviewStatus?: Maybe<DesignPreviewStatus>;
  designPreviewUrl?: Maybe<Scalars["String"]["output"]>;
  designSystemVersion?: Maybe<DesignSystemVersion>;
  designSystemVersionId?: Maybe<Scalars["ID"]["output"]>;
  forkedFromSessionGroup?: Maybe<SessionGroup>;
  forkedFromSessionGroupId?: Maybe<Scalars["ID"]["output"]>;
  id: Scalars["ID"]["output"];
  kind: SessionGroupKind;
  name: Scalars["String"]["output"];
  owner: User;
  pdfExportCapturedAt?: Maybe<Scalars["DateTime"]["output"]>;
  pdfExportCommitSha?: Maybe<Scalars["String"]["output"]>;
  pdfExportError?: Maybe<Scalars["String"]["output"]>;
  pdfExportStatus?: Maybe<Scalars["String"]["output"]>;
  pdfFormatVersion: Scalars["Int"]["output"];
  pdfPageHeight: Scalars["Float"]["output"];
  pdfPageUnit: Scalars["String"]["output"];
  pdfPageWidth: Scalars["Float"]["output"];
  prUrl?: Maybe<Scalars["String"]["output"]>;
  repo?: Maybe<Repo>;
  reviews: Array<Review>;
  sessions: Array<Session>;
  setupError?: Maybe<Scalars["String"]["output"]>;
  setupStatus: SetupStatus;
  slug?: Maybe<Scalars["String"]["output"]>;
  status: SessionGroupStatus;
  updatedAt: Scalars["DateTime"]["output"];
  visibility: SessionGroupVisibility;
  workdir?: Maybe<Scalars["String"]["output"]>;
  /** True when the workspace is a user-owned worktree imported into Trace. */
  worktreeAdopted: Scalars["Boolean"]["output"];
  worktreeDeleted: Scalars["Boolean"]["output"];
};

export type SessionGroupDirectoryEntry = {
  __typename?: "SessionGroupDirectoryEntry";
  isDirectory: Scalars["Boolean"]["output"];
  name: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type SessionGroupFileContentResult = {
  __typename?: "SessionGroupFileContentResult";
  content: Scalars["String"]["output"];
  ref: Scalars["String"]["output"];
  requestedRef: Scalars["String"]["output"];
  usedFallback: Scalars["Boolean"]["output"];
};

export type SessionGroupFileTree = {
  __typename?: "SessionGroupFileTree";
  paths: Array<Scalars["String"]["output"]>;
  truncated: Scalars["Boolean"]["output"];
};

export type SessionGroupKind =
  | "animation"
  | "app"
  | "coding"
  | "design"
  | "design_system"
  | "general"
  | "pdf";

export type SessionGroupStatus =
  | "archived"
  | "in_progress"
  | "in_review"
  | "merged"
  | "needs_input";

export type SessionGroupVisibility = "private" | "public";

/**
 * Durable conversational content for a session. Unlike Event, this is not a
 * sync-log entry and is retained independently of event-log retention.
 */
export type SessionMessage = {
  __typename?: "SessionMessage";
  actor: Actor;
  attachments?: Maybe<Scalars["JSON"]["output"]>;
  content: Scalars["JSON"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  id: Scalars["ID"]["output"];
  role: SessionMessageRole;
  sessionId: Scalars["ID"]["output"];
  sourceEventId: Scalars["ID"]["output"];
  text: Scalars["String"]["output"];
};

export type SessionMessageRole = "assistant" | "system" | "user";

export type SessionMoveConflictStrategy = "COMMIT" | "DISCARD";

export type SessionPromptIndexItem = {
  __typename?: "SessionPromptIndexItem";
  actor: Actor;
  eventId: Scalars["ID"]["output"];
  imageCount: Scalars["Int"]["output"];
  preview: Scalars["String"]["output"];
  timestamp: Scalars["DateTime"]["output"];
};

export type SessionPullRequestStatus = {
  __typename?: "SessionPullRequestStatus";
  checks: PullRequestCheckStatus;
  prUrl: Scalars["String"]["output"];
  review: PullRequestReviewStatus;
};

export type SessionRuntimeInstance = {
  __typename?: "SessionRuntimeInstance";
  access: BridgeRuntimeAccess;
  connected: Scalars["Boolean"]["output"];
  hostingMode: HostingMode;
  id: Scalars["ID"]["output"];
  label: Scalars["String"]["output"];
  registeredRepoIds: Array<Scalars["ID"]["output"]>;
  sessionCount: Scalars["Int"]["output"];
  supportedTools: Array<CodingTool>;
};

export type SessionSearchResults = {
  __typename?: "SessionSearchResults";
  sessionGroups: Array<SessionGroup>;
  sessions: Array<Session>;
};

export type SessionSetupScriptRun = {
  __typename?: "SessionSetupScriptRun";
  command: Scalars["String"]["output"];
  completedAt?: Maybe<Scalars["DateTime"]["output"]>;
  exitCode?: Maybe<Scalars["Int"]["output"]>;
  id: Scalars["ID"]["output"];
  label: Scalars["String"]["output"];
  lastError?: Maybe<Scalars["String"]["output"]>;
  outputPreview?: Maybe<Scalars["String"]["output"]>;
  outputTruncated: Scalars["Boolean"]["output"];
  resolvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  resolvedById?: Maybe<Scalars["ID"]["output"]>;
  scriptConfigId: Scalars["String"]["output"];
  sessionGroupId: Scalars["ID"]["output"];
  startedAt: Scalars["DateTime"]["output"];
  status: SetupScriptRunStatus;
  workingDirectory: Scalars["String"]["output"];
};

export type SessionStatus = "in_progress" | "in_review" | "merged" | "needs_input";

export type SessionTimelineItem = {
  __typename?: "SessionTimelineItem";
  collapsed?: Maybe<CollapsedSessionEvents>;
  event?: Maybe<Event>;
  id: Scalars["ID"]["output"];
  kind: SessionTimelineItemKind;
};

export type SessionTimelineItemKind = "collapsed_events" | "event";

export type SessionTimelineMode = "compact" | "live";

export type SessionTimelinePage = {
  __typename?: "SessionTimelinePage";
  hasOlder: Scalars["Boolean"]["output"];
  items: Array<SessionTimelineItem>;
  mode: SessionTimelineMode;
};

export type SetApiTokenInput = {
  provider: ApiTokenProvider;
  token: Scalars["String"]["input"];
};

export type SetCodexCredentialInput = {
  credential: Scalars["String"]["input"];
  method: CodexAuthMethod;
};

export type SetOrgSecretInput = {
  name: Scalars["String"]["input"];
  orgId: Scalars["ID"]["input"];
  value: Scalars["String"]["input"];
};

export type SetupScriptRunStatus = "completed" | "failed" | "running";

export type SetupStatus = "completed" | "failed" | "idle" | "running";

export type SlashCommand = {
  __typename?: "SlashCommand";
  category: SlashCommandCategory;
  description: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  source: SlashCommandSource;
};

export type SlashCommandCategory = "passthrough" | "special" | "terminal";

export type SlashCommandSource = "builtin" | "project_skill" | "user_skill";

export type StartSessionInput = {
  attachmentKeys?: InputMaybe<Array<Scalars["String"]["input"]>>;
  branch?: InputMaybe<Scalars["String"]["input"]>;
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
  deferRuntimeSelection?: InputMaybe<Scalars["Boolean"]["input"]>;
  designSessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
  designSystemVersionId?: InputMaybe<Scalars["ID"]["input"]>;
  environmentId?: InputMaybe<Scalars["ID"]["input"]>;
  hosting?: InputMaybe<HostingMode>;
  interactionMode?: InputMaybe<Scalars["String"]["input"]>;
  kind?: InputMaybe<SessionGroupKind>;
  model?: InputMaybe<Scalars["String"]["input"]>;
  projectId?: InputMaybe<Scalars["ID"]["input"]>;
  prompt?: InputMaybe<Scalars["String"]["input"]>;
  reasoningEffort?: InputMaybe<Scalars["String"]["input"]>;
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
  runtimeInstanceId?: InputMaybe<Scalars["ID"]["input"]>;
  sessionGroupId?: InputMaybe<Scalars["ID"]["input"]>;
  sourceSessionId?: InputMaybe<Scalars["ID"]["input"]>;
  ticketId?: InputMaybe<Scalars["ID"]["input"]>;
  tool?: InputMaybe<CodingTool>;
  visibility?: InputMaybe<SessionGroupVisibility>;
  /** Absolute path to an existing local worktree to adopt instead of creating one. Local hosting only. */
  worktreePath?: InputMaybe<Scalars["String"]["input"]>;
};

export type SubmitReviewInput = {
  body?: InputMaybe<Scalars["String"]["input"]>;
  disposition: ReviewDisposition;
  idempotencyKey: Scalars["String"]["input"];
  reviewId: Scalars["ID"]["input"];
  snapshotId: Scalars["ID"]["input"];
  threadIds: Array<Scalars["ID"]["input"]>;
};

export type Subscription = {
  __typename?: "Subscription";
  channelEvents: Event;
  chatEvents: Event;
  orgEvents: Event;
  reviewEvents: Event;
  sessionEvents: Event;
  sessionPortsChanged: SessionEndpoints;
  sessionStatusChanged: Session;
  ticketEvents: Event;
  userNotifications: Notification;
};

export type SubscriptionChannelEventsArgs = {
  channelId: Scalars["ID"]["input"];
  organizationId: Scalars["ID"]["input"];
  types?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type SubscriptionChatEventsArgs = {
  chatId: Scalars["ID"]["input"];
  types?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type SubscriptionOrgEventsArgs = {
  organizationId: Scalars["ID"]["input"];
  types?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type SubscriptionReviewEventsArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  afterEventId?: InputMaybe<Scalars["ID"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  reviewId: Scalars["ID"]["input"];
};

export type SubscriptionSessionEventsArgs = {
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  afterEventId?: InputMaybe<Scalars["ID"]["input"]>;
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type SubscriptionSessionPortsChangedArgs = {
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type SubscriptionSessionStatusChangedArgs = {
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
};

export type SubscriptionTicketEventsArgs = {
  organizationId: Scalars["ID"]["input"];
  ticketId: Scalars["ID"]["input"];
};

export type SubscriptionUserNotificationsArgs = {
  organizationId: Scalars["ID"]["input"];
};

export type SupportedAppIntegration = {
  __typename?: "SupportedAppIntegration";
  capabilities: Array<SupportedIntegrationCapability>;
  description: Scalars["String"]["output"];
  guide: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  provider: Scalars["String"]["output"];
  providerConfigKey: Scalars["String"]["output"];
};

export type SupportedIntegrationCapability = {
  __typename?: "SupportedIntegrationCapability";
  allowedMethods: Array<Scalars["String"]["output"]>;
  allowedPathPrefixes: Array<Scalars["String"]["output"]>;
  description: Scalars["String"]["output"];
  guide: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type Terminal = {
  __typename?: "Terminal";
  cols?: Maybe<Scalars["Int"]["output"]>;
  connected: Scalars["Boolean"]["output"];
  id: Scalars["ID"]["output"];
  rows?: Maybe<Scalars["Int"]["output"]>;
  sessionId: Scalars["ID"]["output"];
  status: Scalars["String"]["output"];
};

export type TerminalCapture = {
  __typename?: "TerminalCapture";
  byteCount: Scalars["Int"]["output"];
  capturedAt: Scalars["DateTime"]["output"];
  closed: Scalars["Boolean"]["output"];
  connected: Scalars["Boolean"]["output"];
  output: Scalars["String"]["output"];
  terminalId: Scalars["ID"]["output"];
  truncated: Scalars["Boolean"]["output"];
};

export type TerminalEndpoint = {
  __typename?: "TerminalEndpoint";
  id: Scalars["String"]["output"];
  status: Scalars["String"]["output"];
  wsUrl: Scalars["String"]["output"];
};

export type ThreadSummary = {
  __typename?: "ThreadSummary";
  lastReplyAt?: Maybe<Scalars["DateTime"]["output"]>;
  participantIds: Array<Scalars["ID"]["output"]>;
  replyCount: Scalars["Int"]["output"];
  rootMessageId: Scalars["ID"]["output"];
};

export type Ticket = {
  __typename?: "Ticket";
  assignees: Array<User>;
  channel?: Maybe<Channel>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  description: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  labels: Array<Scalars["String"]["output"]>;
  links: Array<TicketLink>;
  origin?: Maybe<Event>;
  priority: Priority;
  projects: Array<Project>;
  sessions: Array<Session>;
  status: TicketStatus;
  title: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
};

export type TicketFilters = {
  channelId?: InputMaybe<Scalars["ID"]["input"]>;
  priority?: InputMaybe<Priority>;
  status?: InputMaybe<TicketStatus>;
};

export type TicketLink = {
  __typename?: "TicketLink";
  createdAt: Scalars["DateTime"]["output"];
  entityId: Scalars["ID"]["output"];
  entityType: EntityType;
  id: Scalars["ID"]["output"];
};

export type TicketStatus = "backlog" | "cancelled" | "done" | "in_progress" | "in_review" | "todo";

export type UpdateAgentEnvironmentInput = {
  adapterType?: InputMaybe<AgentEnvironmentAdapterType>;
  config?: InputMaybe<Scalars["JSON"]["input"]>;
  enabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  id: Scalars["ID"]["input"];
  isDefault?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdateChannelGroupInput = {
  isCollapsed?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
};

export type UpdateChannelInput = {
  baseBranch?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  repoId?: InputMaybe<Scalars["ID"]["input"]>;
  runScripts?: InputMaybe<Scalars["JSON"]["input"]>;
  setupScript?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdateRepoInput = {
  applicationConfig?: InputMaybe<RepoApplicationConfigInput>;
  defaultBranch?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  remoteUrl?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdateSessionDefaultsInput = {
  autoArchiveMergedSessions?: InputMaybe<Scalars["Boolean"]["input"]>;
  enableClaudeInChrome?: InputMaybe<Scalars["Boolean"]["input"]>;
  model?: InputMaybe<Scalars["String"]["input"]>;
  reasoningEffort?: InputMaybe<Scalars["String"]["input"]>;
  tool?: InputMaybe<CodingTool>;
};

export type UpdateTicketInput = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  labels?: InputMaybe<Array<Scalars["String"]["input"]>>;
  priority?: InputMaybe<Priority>;
  status?: InputMaybe<TicketStatus>;
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpsertAppIntegrationBindingInput = {
  capabilityIds: Array<Scalars["String"]["input"]>;
  executionIdentity: IntegrationExecutionIdentity;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  integrationId: Scalars["String"]["input"];
  label?: InputMaybe<Scalars["String"]["input"]>;
  sessionGroupId: Scalars["ID"]["input"];
  sharedConnectionId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type User = {
  __typename?: "User";
  autoArchiveMergedSessions: Scalars["Boolean"]["output"];
  avatarUrl?: Maybe<Scalars["String"]["output"]>;
  defaultSessionModel?: Maybe<Scalars["String"]["output"]>;
  defaultSessionReasoningEffort?: Maybe<Scalars["String"]["output"]>;
  defaultSessionTool?: Maybe<CodingTool>;
  email: Scalars["String"]["output"];
  enableClaudeInChrome: Scalars["Boolean"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  organizations: Array<OrgMember>;
};

export type UserRole = "admin" | "member" | "observer";

export type WorktreeChangesResult = {
  __typename?: "WorktreeChangesResult";
  files: Array<LinkedCheckoutChangedFile>;
  totalCount: Scalars["Int"]["output"];
  truncated: Scalars["Boolean"]["output"];
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;

export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> =
  | ResolverFn<TResult, TParent, TContext, TArgs>
  | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<
  TResult,
  TKey extends string,
  TParent,
  TContext,
  TArgs,
> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<
  TResult,
  TKey extends string,
  TParent = {},
  TContext = {},
  TArgs = {},
> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo,
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (
  obj: T,
  context: TContext,
  info: GraphQLResolveInfo,
) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo,
) => TResult | Promise<TResult>;

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Actor: ResolverTypeWrapper<Actor>;
  ActorType: ActorType;
  AddChannelMemberInput: AddChannelMemberInput;
  AddChatMemberInput: AddChatMemberInput;
  AgentEnvironment: ResolverTypeWrapper<AgentEnvironment>;
  AgentEnvironmentAdapterType: AgentEnvironmentAdapterType;
  AgentEnvironmentTestResult: ResolverTypeWrapper<AgentEnvironmentTestResult>;
  AgentStatus: AgentStatus;
  ApiTokenProvider: ApiTokenProvider;
  ApiTokenStatus: ResolverTypeWrapper<ApiTokenStatus>;
  AppDeployment: ResolverTypeWrapper<AppDeployment>;
  AppDeploymentStatus: AppDeploymentStatus;
  AppIntegrationBinding: ResolverTypeWrapper<AppIntegrationBinding>;
  ApplicationProcessStatus: ApplicationProcessStatus;
  Artifact: ResolverTypeWrapper<Artifact>;
  ArtifactApprovalAction: ArtifactApprovalAction;
  ArtifactApprovalResult: ResolverTypeWrapper<ArtifactApprovalResult>;
  ArtifactFile: ResolverTypeWrapper<ArtifactFile>;
  ArtifactManifest: ResolverTypeWrapper<ArtifactManifest>;
  Boolean: ResolverTypeWrapper<Scalars["Boolean"]["output"]>;
  BranchDiffFile: ResolverTypeWrapper<BranchDiffFile>;
  BridgeAccessCapability: BridgeAccessCapability;
  BridgeAccessGrant: ResolverTypeWrapper<BridgeAccessGrant>;
  BridgeAccessRequest: ResolverTypeWrapper<BridgeAccessRequest>;
  BridgeAccessRequestStatus: BridgeAccessRequestStatus;
  BridgeAccessScopeType: BridgeAccessScopeType;
  BridgeRuntime: ResolverTypeWrapper<BridgeRuntime>;
  BridgeRuntimeAccess: ResolverTypeWrapper<BridgeRuntimeAccess>;
  Channel: ResolverTypeWrapper<Channel>;
  ChannelGroup: ResolverTypeWrapper<ChannelGroup>;
  ChannelMember: ResolverTypeWrapper<ChannelMember>;
  ChannelType: ChannelType;
  ChannelVisibility: ChannelVisibility;
  Chat: ResolverTypeWrapper<Chat>;
  ChatMember: ResolverTypeWrapper<ChatMember>;
  ChatType: ChatType;
  CodexAuthMethod: CodexAuthMethod;
  CodexCredentialStatus: ResolverTypeWrapper<CodexCredentialStatus>;
  CodingTool: CodingTool;
  CollapsedSessionEvents: ResolverTypeWrapper<CollapsedSessionEvents>;
  ConnectionsBridge: ResolverTypeWrapper<ConnectionsBridge>;
  ConnectionsRepoEntry: ResolverTypeWrapper<ConnectionsRepoEntry>;
  ConvertSessionGroupInput: ConvertSessionGroupInput;
  CreateAgentEnvironmentInput: CreateAgentEnvironmentInput;
  CreateChannelGroupInput: CreateChannelGroupInput;
  CreateChannelInput: CreateChannelInput;
  CreateChatInput: CreateChatInput;
  CreateDesignSystemInput: CreateDesignSystemInput;
  CreateNangoConnectSessionInput: CreateNangoConnectSessionInput;
  CreateOrganizationInput: CreateOrganizationInput;
  CreateProjectInput: CreateProjectInput;
  CreateRepoInput: CreateRepoInput;
  CreateReviewThreadInput: CreateReviewThreadInput;
  CreateTicketInput: CreateTicketInput;
  DateTime: ResolverTypeWrapper<Scalars["DateTime"]["output"]>;
  DeliveryResult: DeliveryResult;
  DeployAppSessionInput: DeployAppSessionInput;
  DesignElementStyleEditResult: ResolverTypeWrapper<DesignElementStyleEditResult>;
  DesignElementStyleSource: ResolverTypeWrapper<DesignElementStyleSource>;
  DesignElementStyles: ResolverTypeWrapper<DesignElementStyles>;
  DesignElementStylesInput: DesignElementStylesInput;
  DesignElementTextEditResult: ResolverTypeWrapper<DesignElementTextEditResult>;
  DesignElementTextSource: ResolverTypeWrapper<DesignElementTextSource>;
  DesignPreviewStatus: DesignPreviewStatus;
  DesignSystem: ResolverTypeWrapper<DesignSystem>;
  DesignSystemCommitArtifact: ResolverTypeWrapper<DesignSystemCommitArtifact>;
  DesignSystemCommitArtifactConnection: ResolverTypeWrapper<DesignSystemCommitArtifactConnection>;
  DesignSystemCommitArtifactEdge: ResolverTypeWrapper<DesignSystemCommitArtifactEdge>;
  DesignSystemCommitArtifactStatus: DesignSystemCommitArtifactStatus;
  DesignSystemPublishStatus: DesignSystemPublishStatus;
  DesignSystemStatus: DesignSystemStatus;
  DesignSystemVersion: ResolverTypeWrapper<DesignSystemVersion>;
  EndpointTrafficCaptureMode: EndpointTrafficCaptureMode;
  EndpointTrafficEntry: ResolverTypeWrapper<EndpointTrafficEntry>;
  EnqueueReviewInquiryInput: EnqueueReviewInquiryInput;
  EntityType: EntityType;
  Event: ResolverTypeWrapper<Event>;
  EventType: EventType;
  Float: ResolverTypeWrapper<Scalars["Float"]["output"]>;
  HiddenSessionTab: ResolverTypeWrapper<HiddenSessionTab>;
  HostingMode: HostingMode;
  ID: ResolverTypeWrapper<Scalars["ID"]["output"]>;
  InboxItem: ResolverTypeWrapper<InboxItem>;
  InboxItemStatus: InboxItemStatus;
  InboxItemType: InboxItemType;
  Int: ResolverTypeWrapper<Scalars["Int"]["output"]>;
  IntegrationConnection: ResolverTypeWrapper<IntegrationConnection>;
  IntegrationConnectionKind: IntegrationConnectionKind;
  IntegrationConnectionStatus: IntegrationConnectionStatus;
  IntegrationExecutionIdentity: IntegrationExecutionIdentity;
  JSON: ResolverTypeWrapper<Scalars["JSON"]["output"]>;
  LinkedCheckoutActionResult: ResolverTypeWrapper<LinkedCheckoutActionResult>;
  LinkedCheckoutChangedFile: ResolverTypeWrapper<LinkedCheckoutChangedFile>;
  LinkedCheckoutErrorCode: LinkedCheckoutErrorCode;
  LinkedCheckoutStatus: ResolverTypeWrapper<LinkedCheckoutStatus>;
  LinkedCheckoutSyncConflictStrategy: LinkedCheckoutSyncConflictStrategy;
  ManualElementEditInput: ManualElementEditInput;
  ManualElementEditResult: ResolverTypeWrapper<ManualElementEditResult>;
  Message: ResolverTypeWrapper<Message>;
  MessageSearchHit: ResolverTypeWrapper<MessageSearchHit>;
  MoveChannelInput: MoveChannelInput;
  Mutation: ResolverTypeWrapper<{}>;
  NangoConnectSession: ResolverTypeWrapper<NangoConnectSession>;
  Notification: ResolverTypeWrapper<Notification>;
  OrgMember: ResolverTypeWrapper<OrgMember>;
  OrgSecret: ResolverTypeWrapper<OrgSecret>;
  Organization: ResolverTypeWrapper<Organization>;
  Participant: ResolverTypeWrapper<Participant>;
  PortEndpoint: ResolverTypeWrapper<PortEndpoint>;
  Priority: Priority;
  Project: ResolverTypeWrapper<Project>;
  PullRequestCheckStatus: PullRequestCheckStatus;
  PullRequestReviewStatus: PullRequestReviewStatus;
  PushPlatform: PushPlatform;
  Query: ResolverTypeWrapper<{}>;
  QueuedMessage: ResolverTypeWrapper<QueuedMessage>;
  ReorderChannelGroupsInput: ReorderChannelGroupsInput;
  ReorderChannelsInput: ReorderChannelsInput;
  Repo: ResolverTypeWrapper<Repo>;
  RepoApplicationConfig: ResolverTypeWrapper<RepoApplicationConfig>;
  RepoApplicationConfigInput: RepoApplicationConfigInput;
  RepoApplicationDefinition: ResolverTypeWrapper<RepoApplicationDefinition>;
  RepoApplicationDefinitionInput: RepoApplicationDefinitionInput;
  RepoEnvVar: ResolverTypeWrapper<RepoEnvVar>;
  RepoEnvVarInput: RepoEnvVarInput;
  RepoPortDefinition: ResolverTypeWrapper<RepoPortDefinition>;
  RepoPortDefinitionInput: RepoPortDefinitionInput;
  RepoProcessDefinition: ResolverTypeWrapper<RepoProcessDefinition>;
  RepoProcessDefinitionInput: RepoProcessDefinitionInput;
  RepoProvider: RepoProvider;
  RepoRunScript: ResolverTypeWrapper<RepoRunScript>;
  RepoRunScriptInput: RepoRunScriptInput;
  RepoSetupScript: ResolverTypeWrapper<RepoSetupScript>;
  RepoSetupScriptInput: RepoSetupScriptInput;
  RepoWorktree: ResolverTypeWrapper<RepoWorktree>;
  Review: ResolverTypeWrapper<Review>;
  ReviewAnchor: ResolverTypeWrapper<ReviewAnchor>;
  ReviewAnchorInput: ReviewAnchorInput;
  ReviewAnchorStatus: ReviewAnchorStatus;
  ReviewCodeExcerpt: ResolverTypeWrapper<ReviewCodeExcerpt>;
  ReviewComment: ResolverTypeWrapper<ReviewComment>;
  ReviewDelivery: ResolverTypeWrapper<ReviewDelivery>;
  ReviewDeliveryStatus: ReviewDeliveryStatus;
  ReviewDiffFile: ResolverTypeWrapper<ReviewDiffFile>;
  ReviewDiffSide: ReviewDiffSide;
  ReviewDisposition: ReviewDisposition;
  ReviewFile: ResolverTypeWrapper<ReviewFile>;
  ReviewGuide: ResolverTypeWrapper<ReviewGuide>;
  ReviewGuideReference: ResolverTypeWrapper<ReviewGuideReference>;
  ReviewGuideStatus: ReviewGuideStatus;
  ReviewInquiry: ResolverTypeWrapper<ReviewInquiry>;
  ReviewInquirySourceKind: ReviewInquirySourceKind;
  ReviewInquiryState: ReviewInquiryState;
  ReviewSnapshot: ResolverTypeWrapper<ReviewSnapshot>;
  ReviewSnapshotStatus: ReviewSnapshotStatus;
  ReviewStatus: ReviewStatus;
  ReviewThread: ResolverTypeWrapper<ReviewThread>;
  ReviewThreadScope: ReviewThreadScope;
  ScopeInput: ScopeInput;
  ScopeType: ScopeType;
  Session: ResolverTypeWrapper<Session>;
  SessionApplicationLogEntry: ResolverTypeWrapper<SessionApplicationLogEntry>;
  SessionApplicationProcess: ResolverTypeWrapper<SessionApplicationProcess>;
  SessionApplicationState: ResolverTypeWrapper<SessionApplicationState>;
  SessionConnection: ResolverTypeWrapper<SessionConnection>;
  SessionConnectionState: SessionConnectionState;
  SessionEndpoint: ResolverTypeWrapper<SessionEndpoint>;
  SessionEndpointAccessMode: SessionEndpointAccessMode;
  SessionEndpointPreview: ResolverTypeWrapper<SessionEndpointPreview>;
  SessionEndpointSource: SessionEndpointSource;
  SessionEndpointStatus: SessionEndpointStatus;
  SessionEndpoints: ResolverTypeWrapper<SessionEndpoints>;
  SessionFilters: SessionFilters;
  SessionGroup: ResolverTypeWrapper<SessionGroup>;
  SessionGroupDirectoryEntry: ResolverTypeWrapper<SessionGroupDirectoryEntry>;
  SessionGroupFileContentResult: ResolverTypeWrapper<SessionGroupFileContentResult>;
  SessionGroupFileTree: ResolverTypeWrapper<SessionGroupFileTree>;
  SessionGroupKind: SessionGroupKind;
  SessionGroupStatus: SessionGroupStatus;
  SessionGroupVisibility: SessionGroupVisibility;
  SessionMessage: ResolverTypeWrapper<SessionMessage>;
  SessionMessageRole: SessionMessageRole;
  SessionMoveConflictStrategy: SessionMoveConflictStrategy;
  SessionPromptIndexItem: ResolverTypeWrapper<SessionPromptIndexItem>;
  SessionPullRequestStatus: ResolverTypeWrapper<SessionPullRequestStatus>;
  SessionRuntimeInstance: ResolverTypeWrapper<SessionRuntimeInstance>;
  SessionSearchResults: ResolverTypeWrapper<SessionSearchResults>;
  SessionSetupScriptRun: ResolverTypeWrapper<SessionSetupScriptRun>;
  SessionStatus: SessionStatus;
  SessionTimelineItem: ResolverTypeWrapper<SessionTimelineItem>;
  SessionTimelineItemKind: SessionTimelineItemKind;
  SessionTimelineMode: SessionTimelineMode;
  SessionTimelinePage: ResolverTypeWrapper<SessionTimelinePage>;
  SetApiTokenInput: SetApiTokenInput;
  SetCodexCredentialInput: SetCodexCredentialInput;
  SetOrgSecretInput: SetOrgSecretInput;
  SetupScriptRunStatus: SetupScriptRunStatus;
  SetupStatus: SetupStatus;
  SlashCommand: ResolverTypeWrapper<SlashCommand>;
  SlashCommandCategory: SlashCommandCategory;
  SlashCommandSource: SlashCommandSource;
  StartSessionInput: StartSessionInput;
  String: ResolverTypeWrapper<Scalars["String"]["output"]>;
  SubmitReviewInput: SubmitReviewInput;
  Subscription: ResolverTypeWrapper<{}>;
  SupportedAppIntegration: ResolverTypeWrapper<SupportedAppIntegration>;
  SupportedIntegrationCapability: ResolverTypeWrapper<SupportedIntegrationCapability>;
  Terminal: ResolverTypeWrapper<Terminal>;
  TerminalCapture: ResolverTypeWrapper<TerminalCapture>;
  TerminalEndpoint: ResolverTypeWrapper<TerminalEndpoint>;
  ThreadSummary: ResolverTypeWrapper<ThreadSummary>;
  Ticket: ResolverTypeWrapper<Ticket>;
  TicketFilters: TicketFilters;
  TicketLink: ResolverTypeWrapper<TicketLink>;
  TicketStatus: TicketStatus;
  UpdateAgentEnvironmentInput: UpdateAgentEnvironmentInput;
  UpdateChannelGroupInput: UpdateChannelGroupInput;
  UpdateChannelInput: UpdateChannelInput;
  UpdateRepoInput: UpdateRepoInput;
  UpdateSessionDefaultsInput: UpdateSessionDefaultsInput;
  UpdateTicketInput: UpdateTicketInput;
  UpsertAppIntegrationBindingInput: UpsertAppIntegrationBindingInput;
  User: ResolverTypeWrapper<User>;
  UserRole: UserRole;
  WorktreeChangesResult: ResolverTypeWrapper<WorktreeChangesResult>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Actor: Actor;
  AddChannelMemberInput: AddChannelMemberInput;
  AddChatMemberInput: AddChatMemberInput;
  AgentEnvironment: AgentEnvironment;
  AgentEnvironmentTestResult: AgentEnvironmentTestResult;
  ApiTokenStatus: ApiTokenStatus;
  AppDeployment: AppDeployment;
  AppIntegrationBinding: AppIntegrationBinding;
  Artifact: Artifact;
  ArtifactApprovalResult: ArtifactApprovalResult;
  ArtifactFile: ArtifactFile;
  ArtifactManifest: ArtifactManifest;
  Boolean: Scalars["Boolean"]["output"];
  BranchDiffFile: BranchDiffFile;
  BridgeAccessGrant: BridgeAccessGrant;
  BridgeAccessRequest: BridgeAccessRequest;
  BridgeRuntime: BridgeRuntime;
  BridgeRuntimeAccess: BridgeRuntimeAccess;
  Channel: Channel;
  ChannelGroup: ChannelGroup;
  ChannelMember: ChannelMember;
  Chat: Chat;
  ChatMember: ChatMember;
  CodexCredentialStatus: CodexCredentialStatus;
  CollapsedSessionEvents: CollapsedSessionEvents;
  ConnectionsBridge: ConnectionsBridge;
  ConnectionsRepoEntry: ConnectionsRepoEntry;
  ConvertSessionGroupInput: ConvertSessionGroupInput;
  CreateAgentEnvironmentInput: CreateAgentEnvironmentInput;
  CreateChannelGroupInput: CreateChannelGroupInput;
  CreateChannelInput: CreateChannelInput;
  CreateChatInput: CreateChatInput;
  CreateDesignSystemInput: CreateDesignSystemInput;
  CreateNangoConnectSessionInput: CreateNangoConnectSessionInput;
  CreateOrganizationInput: CreateOrganizationInput;
  CreateProjectInput: CreateProjectInput;
  CreateRepoInput: CreateRepoInput;
  CreateReviewThreadInput: CreateReviewThreadInput;
  CreateTicketInput: CreateTicketInput;
  DateTime: Scalars["DateTime"]["output"];
  DeployAppSessionInput: DeployAppSessionInput;
  DesignElementStyleEditResult: DesignElementStyleEditResult;
  DesignElementStyleSource: DesignElementStyleSource;
  DesignElementStyles: DesignElementStyles;
  DesignElementStylesInput: DesignElementStylesInput;
  DesignElementTextEditResult: DesignElementTextEditResult;
  DesignElementTextSource: DesignElementTextSource;
  DesignSystem: DesignSystem;
  DesignSystemCommitArtifact: DesignSystemCommitArtifact;
  DesignSystemCommitArtifactConnection: DesignSystemCommitArtifactConnection;
  DesignSystemCommitArtifactEdge: DesignSystemCommitArtifactEdge;
  DesignSystemVersion: DesignSystemVersion;
  EndpointTrafficEntry: EndpointTrafficEntry;
  EnqueueReviewInquiryInput: EnqueueReviewInquiryInput;
  Event: Event;
  Float: Scalars["Float"]["output"];
  HiddenSessionTab: HiddenSessionTab;
  ID: Scalars["ID"]["output"];
  InboxItem: InboxItem;
  Int: Scalars["Int"]["output"];
  IntegrationConnection: IntegrationConnection;
  JSON: Scalars["JSON"]["output"];
  LinkedCheckoutActionResult: LinkedCheckoutActionResult;
  LinkedCheckoutChangedFile: LinkedCheckoutChangedFile;
  LinkedCheckoutStatus: LinkedCheckoutStatus;
  ManualElementEditInput: ManualElementEditInput;
  ManualElementEditResult: ManualElementEditResult;
  Message: Message;
  MessageSearchHit: MessageSearchHit;
  MoveChannelInput: MoveChannelInput;
  Mutation: {};
  NangoConnectSession: NangoConnectSession;
  Notification: Notification;
  OrgMember: OrgMember;
  OrgSecret: OrgSecret;
  Organization: Organization;
  Participant: Participant;
  PortEndpoint: PortEndpoint;
  Project: Project;
  Query: {};
  QueuedMessage: QueuedMessage;
  ReorderChannelGroupsInput: ReorderChannelGroupsInput;
  ReorderChannelsInput: ReorderChannelsInput;
  Repo: Repo;
  RepoApplicationConfig: RepoApplicationConfig;
  RepoApplicationConfigInput: RepoApplicationConfigInput;
  RepoApplicationDefinition: RepoApplicationDefinition;
  RepoApplicationDefinitionInput: RepoApplicationDefinitionInput;
  RepoEnvVar: RepoEnvVar;
  RepoEnvVarInput: RepoEnvVarInput;
  RepoPortDefinition: RepoPortDefinition;
  RepoPortDefinitionInput: RepoPortDefinitionInput;
  RepoProcessDefinition: RepoProcessDefinition;
  RepoProcessDefinitionInput: RepoProcessDefinitionInput;
  RepoRunScript: RepoRunScript;
  RepoRunScriptInput: RepoRunScriptInput;
  RepoSetupScript: RepoSetupScript;
  RepoSetupScriptInput: RepoSetupScriptInput;
  RepoWorktree: RepoWorktree;
  Review: Review;
  ReviewAnchor: ReviewAnchor;
  ReviewAnchorInput: ReviewAnchorInput;
  ReviewCodeExcerpt: ReviewCodeExcerpt;
  ReviewComment: ReviewComment;
  ReviewDelivery: ReviewDelivery;
  ReviewDiffFile: ReviewDiffFile;
  ReviewFile: ReviewFile;
  ReviewGuide: ReviewGuide;
  ReviewGuideReference: ReviewGuideReference;
  ReviewInquiry: ReviewInquiry;
  ReviewSnapshot: ReviewSnapshot;
  ReviewThread: ReviewThread;
  ScopeInput: ScopeInput;
  Session: Session;
  SessionApplicationLogEntry: SessionApplicationLogEntry;
  SessionApplicationProcess: SessionApplicationProcess;
  SessionApplicationState: SessionApplicationState;
  SessionConnection: SessionConnection;
  SessionEndpoint: SessionEndpoint;
  SessionEndpointPreview: SessionEndpointPreview;
  SessionEndpoints: SessionEndpoints;
  SessionFilters: SessionFilters;
  SessionGroup: SessionGroup;
  SessionGroupDirectoryEntry: SessionGroupDirectoryEntry;
  SessionGroupFileContentResult: SessionGroupFileContentResult;
  SessionGroupFileTree: SessionGroupFileTree;
  SessionMessage: SessionMessage;
  SessionPromptIndexItem: SessionPromptIndexItem;
  SessionPullRequestStatus: SessionPullRequestStatus;
  SessionRuntimeInstance: SessionRuntimeInstance;
  SessionSearchResults: SessionSearchResults;
  SessionSetupScriptRun: SessionSetupScriptRun;
  SessionTimelineItem: SessionTimelineItem;
  SessionTimelinePage: SessionTimelinePage;
  SetApiTokenInput: SetApiTokenInput;
  SetCodexCredentialInput: SetCodexCredentialInput;
  SetOrgSecretInput: SetOrgSecretInput;
  SlashCommand: SlashCommand;
  StartSessionInput: StartSessionInput;
  String: Scalars["String"]["output"];
  SubmitReviewInput: SubmitReviewInput;
  Subscription: {};
  SupportedAppIntegration: SupportedAppIntegration;
  SupportedIntegrationCapability: SupportedIntegrationCapability;
  Terminal: Terminal;
  TerminalCapture: TerminalCapture;
  TerminalEndpoint: TerminalEndpoint;
  ThreadSummary: ThreadSummary;
  Ticket: Ticket;
  TicketFilters: TicketFilters;
  TicketLink: TicketLink;
  UpdateAgentEnvironmentInput: UpdateAgentEnvironmentInput;
  UpdateChannelGroupInput: UpdateChannelGroupInput;
  UpdateChannelInput: UpdateChannelInput;
  UpdateRepoInput: UpdateRepoInput;
  UpdateSessionDefaultsInput: UpdateSessionDefaultsInput;
  UpdateTicketInput: UpdateTicketInput;
  UpsertAppIntegrationBindingInput: UpsertAppIntegrationBindingInput;
  User: User;
  WorktreeChangesResult: WorktreeChangesResult;
}>;

export type ActorResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Actor"] = ResolversParentTypes["Actor"],
> = ResolversObject<{
  avatarUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  type?: Resolver<ResolversTypes["ActorType"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type AgentEnvironmentResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["AgentEnvironment"] =
    ResolversParentTypes["AgentEnvironment"],
> = ResolversObject<{
  adapterType?: Resolver<ResolversTypes["AgentEnvironmentAdapterType"], ParentType, ContextType>;
  config?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  enabled?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  isDefault?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  orgId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type AgentEnvironmentTestResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["AgentEnvironmentTestResult"] =
    ResolversParentTypes["AgentEnvironmentTestResult"],
> = ResolversObject<{
  message?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  ok?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ApiTokenStatusResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ApiTokenStatus"] =
    ResolversParentTypes["ApiTokenStatus"],
> = ResolversObject<{
  isSet?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["ApiTokenProvider"], ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type AppDeploymentResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["AppDeployment"] = ResolversParentTypes["AppDeployment"],
> = ResolversObject<{
  appSlug?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  commitSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  errorMessage?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  externalJobId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  imageDigest?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  queuedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  repoId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  serviceName?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  spec?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  startedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  staticPrefix?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["AppDeploymentStatus"], ParentType, ContextType>;
  target?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  url?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type AppIntegrationBindingResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["AppIntegrationBinding"] =
    ResolversParentTypes["AppIntegrationBinding"],
> = ResolversObject<{
  allowedMethods?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  allowedPathPrefixes?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  executionIdentity?: Resolver<
    ResolversTypes["IntegrationExecutionIdentity"],
    ParentType,
    ContextType
  >;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  integrationId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  providerConfigKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sharedConnection?: Resolver<
    Maybe<ResolversTypes["IntegrationConnection"]>,
    ParentType,
    ContextType
  >;
  sharedConnectionId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ArtifactResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Artifact"] = ResolversParentTypes["Artifact"],
> = ResolversObject<{
  bundleDigest?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  byteSize?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdBy?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  key?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  manifest?: Resolver<ResolversTypes["ArtifactManifest"], ParentType, ContextType>;
  organizationId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  session?: Resolver<ResolversTypes["Session"], ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  type?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ArtifactApprovalResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ArtifactApprovalResult"] =
    ResolversParentTypes["ArtifactApprovalResult"],
> = ResolversObject<{
  artifact?: Resolver<ResolversTypes["Artifact"], ParentType, ContextType>;
  implementationSession?: Resolver<ResolversTypes["Session"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ArtifactFileResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ArtifactFile"] = ResolversParentTypes["ArtifactFile"],
> = ResolversObject<{
  digest?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  mediaType?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  size?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ArtifactManifestResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ArtifactManifest"] =
    ResolversParentTypes["ArtifactManifest"],
> = ResolversObject<{
  files?: Resolver<Array<ResolversTypes["ArtifactFile"]>, ParentType, ContextType>;
  schemaVersion?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BranchDiffFileResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["BranchDiffFile"] =
    ResolversParentTypes["BranchDiffFile"],
> = ResolversObject<{
  additions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  deletions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BridgeAccessGrantResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["BridgeAccessGrant"] =
    ResolversParentTypes["BridgeAccessGrant"],
> = ResolversObject<{
  capabilities?: Resolver<Array<ResolversTypes["BridgeAccessCapability"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  expiresAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  grantedByUser?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  granteeUser?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  revokedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  scopeType?: Resolver<ResolversTypes["BridgeAccessScopeType"], ParentType, ContextType>;
  sessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BridgeAccessRequestResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["BridgeAccessRequest"] =
    ResolversParentTypes["BridgeAccessRequest"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  ownerUser?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  requestedCapabilities?: Resolver<
    Array<ResolversTypes["BridgeAccessCapability"]>,
    ParentType,
    ContextType
  >;
  requestedExpiresAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  requesterUser?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  resolvedByUser?: Resolver<Maybe<ResolversTypes["User"]>, ParentType, ContextType>;
  scopeType?: Resolver<ResolversTypes["BridgeAccessScopeType"], ParentType, ContextType>;
  sessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["BridgeAccessRequestStatus"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BridgeRuntimeResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["BridgeRuntime"] = ResolversParentTypes["BridgeRuntime"],
> = ResolversObject<{
  accessGrants?: Resolver<Array<ResolversTypes["BridgeAccessGrant"]>, ParentType, ContextType>;
  accessRequests?: Resolver<Array<ResolversTypes["BridgeAccessRequest"]>, ParentType, ContextType>;
  connected?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  connectedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  disconnectedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  hostingMode?: Resolver<ResolversTypes["HostingMode"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  instanceId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  lastSeenAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  linkedCheckouts?: Resolver<
    Array<ResolversTypes["LinkedCheckoutStatus"]>,
    ParentType,
    ContextType
  >;
  metadata?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  ownerUser?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  registeredRepoIds?: Resolver<Array<ResolversTypes["ID"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type BridgeRuntimeAccessResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["BridgeRuntimeAccess"] =
    ResolversParentTypes["BridgeRuntimeAccess"],
> = ResolversObject<{
  allowed?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  bridgeRuntimeId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  capabilities?: Resolver<Array<ResolversTypes["BridgeAccessCapability"]>, ParentType, ContextType>;
  connected?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  expiresAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  hostingMode?: Resolver<Maybe<ResolversTypes["HostingMode"]>, ParentType, ContextType>;
  isOwner?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  label?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  ownerUser?: Resolver<Maybe<ResolversTypes["User"]>, ParentType, ContextType>;
  pendingRequest?: Resolver<Maybe<ResolversTypes["BridgeAccessRequest"]>, ParentType, ContextType>;
  runtimeInstanceId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  scopeType?: Resolver<Maybe<ResolversTypes["BridgeAccessScopeType"]>, ParentType, ContextType>;
  sessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ChannelResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Channel"] = ResolversParentTypes["Channel"],
> = ResolversObject<{
  baseBranch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  groupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  memberCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes["ChannelMember"]>, ParentType, ContextType>;
  messages?: Resolver<
    Array<ResolversTypes["Event"]>,
    ParentType,
    ContextType,
    Partial<ChannelMessagesArgs>
  >;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  owner?: Resolver<Maybe<ResolversTypes["User"]>, ParentType, ContextType>;
  position?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  projects?: Resolver<Array<ResolversTypes["Project"]>, ParentType, ContextType>;
  repo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  runScripts?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  setupScript?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  type?: Resolver<ResolversTypes["ChannelType"], ParentType, ContextType>;
  viewerIsMember?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  visibility?: Resolver<ResolversTypes["ChannelVisibility"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ChannelGroupResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ChannelGroup"] = ResolversParentTypes["ChannelGroup"],
> = ResolversObject<{
  channels?: Resolver<Array<ResolversTypes["Channel"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  isCollapsed?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  position?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ChannelMemberResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ChannelMember"] = ResolversParentTypes["ChannelMember"],
> = ResolversObject<{
  joinedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  user?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ChatResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Chat"] = ResolversParentTypes["Chat"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdBy?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes["ChatMember"]>, ParentType, ContextType>;
  messages?: Resolver<
    Array<ResolversTypes["Message"]>,
    ParentType,
    ContextType,
    Partial<ChatMessagesArgs>
  >;
  name?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  type?: Resolver<ResolversTypes["ChatType"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ChatMemberResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ChatMember"] = ResolversParentTypes["ChatMember"],
> = ResolversObject<{
  joinedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  user?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type CodexCredentialStatusResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["CodexCredentialStatus"] =
    ResolversParentTypes["CodexCredentialStatus"],
> = ResolversObject<{
  method?: Resolver<ResolversTypes["CodexAuthMethod"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type CollapsedSessionEventsResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["CollapsedSessionEvents"] =
    ResolversParentTypes["CollapsedSessionEvents"],
> = ResolversObject<{
  actionCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  endEventId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  endTimestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startEventId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startTimestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ConnectionsBridgeResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ConnectionsBridge"] =
    ResolversParentTypes["ConnectionsBridge"],
> = ResolversObject<{
  bridge?: Resolver<ResolversTypes["BridgeRuntime"], ParentType, ContextType>;
  canTerminal?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  repos?: Resolver<Array<ResolversTypes["ConnectionsRepoEntry"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ConnectionsRepoEntryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ConnectionsRepoEntry"] =
    ResolversParentTypes["ConnectionsRepoEntry"],
> = ResolversObject<{
  channel?: Resolver<ResolversTypes["Channel"], ParentType, ContextType>;
  linkedCheckout?: Resolver<Maybe<ResolversTypes["LinkedCheckoutStatus"]>, ParentType, ContextType>;
  repo?: Resolver<ResolversTypes["Repo"], ParentType, ContextType>;
  runScripts?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<
  ResolversTypes["DateTime"],
  any
> {
  name: "DateTime";
}

export type DesignElementStyleEditResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignElementStyleEditResult"] =
    ResolversParentTypes["DesignElementStyleEditResult"],
> = ResolversObject<{
  elementId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceHash?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  styles?: Resolver<ResolversTypes["DesignElementStyles"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignElementStyleSourceResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignElementStyleSource"] =
    ResolversParentTypes["DesignElementStyleSource"],
> = ResolversObject<{
  elementId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceHash?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  styles?: Resolver<ResolversTypes["DesignElementStyles"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignElementStylesResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignElementStyles"] =
    ResolversParentTypes["DesignElementStyles"],
> = ResolversObject<{
  alignItems?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  alignSelf?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  aspectRatio?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  backgroundColor?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  borderColor?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  borderRadius?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  borderStyle?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  borderWidth?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  bottom?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  boxShadow?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  boxSizing?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  color?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  cursor?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  display?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  filter?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  flexDirection?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  flexGrow?: Resolver<Maybe<ResolversTypes["Float"]>, ParentType, ContextType>;
  fontFamily?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  fontSize?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  fontStyle?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  fontWeight?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  gap?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  height?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  justifyContent?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  left?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  letterSpacing?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  lineHeight?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  marginBottom?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  marginLeft?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  marginRight?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  marginTop?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  maxHeight?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  maxWidth?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  minHeight?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  minWidth?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  objectFit?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  opacity?: Resolver<Maybe<ResolversTypes["Float"]>, ParentType, ContextType>;
  overflow?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  paddingBottom?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  paddingLeft?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  paddingRight?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  paddingTop?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  paddingX?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  paddingY?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  pointerEvents?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  position?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  right?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textAlign?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textDecoration?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textOverflow?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textShadow?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textTransform?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  top?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  transform?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  whiteSpace?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  width?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  zIndex?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignElementTextEditResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignElementTextEditResult"] =
    ResolversParentTypes["DesignElementTextEditResult"],
> = ResolversObject<{
  elementId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  filePath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  previousText?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceHash?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignElementTextSourceResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignElementTextSource"] =
    ResolversParentTypes["DesignElementTextSource"],
> = ResolversObject<{
  elementId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  filePath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceHash?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignSystemResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignSystem"] = ResolversParentTypes["DesignSystem"],
> = ResolversObject<{
  activeVersion?: Resolver<Maybe<ResolversTypes["DesignSystemVersion"]>, ParentType, ContextType>;
  activeVersionId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  archivedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  authoringSessionGroup?: Resolver<ResolversTypes["SessionGroup"], ParentType, ContextType>;
  authoringSessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  commitArtifactError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  commitArtifactStatus?: Resolver<
    Maybe<ResolversTypes["DesignSystemCommitArtifactStatus"]>,
    ParentType,
    ContextType
  >;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdById?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  description?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  latestCommitArtifact?: Resolver<
    Maybe<ResolversTypes["DesignSystemCommitArtifact"]>,
    ParentType,
    ContextType
  >;
  latestCommitArtifactId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  latestPushedCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  organizationId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  publishAttemptedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  publishError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  publishStatus?: Resolver<ResolversTypes["DesignSystemPublishStatus"], ParentType, ContextType>;
  publishedCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  slug?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sourceBranch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sourceCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sourcePath?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sourceRepo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  sourceRepoId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["DesignSystemStatus"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignSystemCommitArtifactResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignSystemCommitArtifact"] =
    ResolversParentTypes["DesignSystemCommitArtifact"],
> = ResolversObject<{
  byteSize?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  commitSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  contentDigest?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdById?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  designSystem?: Resolver<ResolversTypes["DesignSystem"], ParentType, ContextType>;
  designSystemId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  error?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  packageDigest?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  packageValid?: Resolver<Maybe<ResolversTypes["Boolean"]>, ParentType, ContextType>;
  savedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  sequence?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["DesignSystemCommitArtifactStatus"], ParentType, ContextType>;
  storageKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  validationSummary?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignSystemCommitArtifactConnectionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignSystemCommitArtifactConnection"] =
    ResolversParentTypes["DesignSystemCommitArtifactConnection"],
> = ResolversObject<{
  edges?: Resolver<
    Array<ResolversTypes["DesignSystemCommitArtifactEdge"]>,
    ParentType,
    ContextType
  >;
  endCursor?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignSystemCommitArtifactEdgeResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignSystemCommitArtifactEdge"] =
    ResolversParentTypes["DesignSystemCommitArtifactEdge"],
> = ResolversObject<{
  cursor?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  node?: Resolver<ResolversTypes["DesignSystemCommitArtifact"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type DesignSystemVersionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["DesignSystemVersion"] =
    ResolversParentTypes["DesignSystemVersion"],
> = ResolversObject<{
  authoringSessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  byteSize?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  contentDigest?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdById?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  designSystem?: Resolver<ResolversTypes["DesignSystem"], ParentType, ContextType>;
  designSystemCommitArtifact?: Resolver<
    ResolversTypes["DesignSystemCommitArtifact"],
    ParentType,
    ContextType
  >;
  designSystemCommitArtifactId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  designSystemId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  manifest?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  sourceCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  storageKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  validationSummary?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  version?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  workbenchCommitSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type EndpointTrafficEntryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["EndpointTrafficEntry"] =
    ResolversParentTypes["EndpointTrafficEntry"],
> = ResolversObject<{
  completedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  durationMs?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  endpointId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  error?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  requestBodyBytes?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  requestBodyPreview?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  requestHeaders?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  requestMethod?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  requestPath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  requestQuery?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  requestTruncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  responseBodyBytes?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  responseBodyPreview?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  responseHeaders?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  responseStatus?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  responseTruncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type EventResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Event"] = ResolversParentTypes["Event"],
> = ResolversObject<{
  actor?: Resolver<ResolversTypes["Actor"], ParentType, ContextType>;
  eventType?: Resolver<ResolversTypes["EventType"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  metadata?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  parentId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  payload?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  scopeId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  scopeType?: Resolver<ResolversTypes["ScopeType"], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type HiddenSessionTabResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["HiddenSessionTab"] =
    ResolversParentTypes["HiddenSessionTab"],
> = ResolversObject<{
  hiddenAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type InboxItemResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["InboxItem"] = ResolversParentTypes["InboxItem"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  itemType?: Resolver<ResolversTypes["InboxItemType"], ParentType, ContextType>;
  payload?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  sourceId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceType?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["InboxItemStatus"], ParentType, ContextType>;
  summary?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type IntegrationConnectionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["IntegrationConnection"] =
    ResolversParentTypes["IntegrationConnection"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes["IntegrationConnectionKind"], ParentType, ContextType>;
  lastError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  ownerUserId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  providerConfigKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["IntegrationConnectionStatus"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export interface JsonScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes["JSON"], any> {
  name: "JSON";
}

export type LinkedCheckoutActionResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["LinkedCheckoutActionResult"] =
    ResolversParentTypes["LinkedCheckoutActionResult"],
> = ResolversObject<{
  error?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  errorCode?: Resolver<Maybe<ResolversTypes["LinkedCheckoutErrorCode"]>, ParentType, ContextType>;
  ok?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["LinkedCheckoutStatus"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type LinkedCheckoutChangedFileResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["LinkedCheckoutChangedFile"] =
    ResolversParentTypes["LinkedCheckoutChangedFile"],
> = ResolversObject<{
  additions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  contentTruncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  deletions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  diff?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  modifiedContent?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  originalContent?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  truncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type LinkedCheckoutStatusResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["LinkedCheckoutStatus"] =
    ResolversParentTypes["LinkedCheckoutStatus"],
> = ResolversObject<{
  attachedSessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  attachedSessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  autoSyncEnabled?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  changedFiles?: Resolver<
    Array<ResolversTypes["LinkedCheckoutChangedFile"]>,
    ParentType,
    ContextType
  >;
  changedFilesTotalCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  changedFilesTruncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  currentBranch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  currentCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  hasUncommittedChanges?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  isAttached?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  lastSyncError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  lastSyncedCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  repo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  repoId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  repoPath?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  restoreBranch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  restoreCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  targetBranch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ManualElementEditResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ManualElementEditResult"] =
    ResolversParentTypes["ManualElementEditResult"],
> = ResolversObject<{
  commitSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  elementId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  filePath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  styleSourceHash?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  styles?: Resolver<Maybe<ResolversTypes["DesignElementStyles"]>, ParentType, ContextType>;
  text?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  textSourceHash?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MessageResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Message"] = ResolversParentTypes["Message"],
> = ResolversObject<{
  actor?: Resolver<ResolversTypes["Actor"], ParentType, ContextType>;
  channelId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  chatId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  deletedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  editedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  html?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  latestReplyAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  mentions?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  parentMessageId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  replyCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  threadRepliers?: Resolver<Array<ResolversTypes["Actor"]>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MessageSearchHitResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["MessageSearchHit"] =
    ResolversParentTypes["MessageSearchHit"],
> = ResolversObject<{
  actor?: Resolver<ResolversTypes["Actor"], ParentType, ContextType>;
  channelId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  chatId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  sessionId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MutationResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Mutation"] = ResolversParentTypes["Mutation"],
> = ResolversObject<{
  addChannelMember?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationAddChannelMemberArgs, "input">
  >;
  addChatMember?: Resolver<
    ResolversTypes["Chat"],
    ParentType,
    ContextType,
    RequireFields<MutationAddChatMemberArgs, "input">
  >;
  addOrgMember?: Resolver<
    ResolversTypes["OrgMember"],
    ParentType,
    ContextType,
    RequireFields<MutationAddOrgMemberArgs, "organizationId" | "userId">
  >;
  approveArtifact?: Resolver<
    ResolversTypes["ArtifactApprovalResult"],
    ParentType,
    ContextType,
    RequireFields<MutationApproveArtifactArgs, "action" | "artifactId" | "prompt">
  >;
  approveBridgeAccessRequest?: Resolver<
    ResolversTypes["BridgeAccessGrant"],
    ParentType,
    ContextType,
    RequireFields<MutationApproveBridgeAccessRequestArgs, "requestId">
  >;
  archiveDesignSystem?: Resolver<
    ResolversTypes["DesignSystem"],
    ParentType,
    ContextType,
    RequireFields<MutationArchiveDesignSystemArgs, "id">
  >;
  archiveSessionGroup?: Resolver<
    Maybe<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<MutationArchiveSessionGroupArgs, "id">
  >;
  assignTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationAssignTicketArgs, "ticketId" | "userId">
  >;
  attachDesignToSession?: Resolver<
    ResolversTypes["Event"],
    ParentType,
    ContextType,
    RequireFields<MutationAttachDesignToSessionArgs, "designSessionGroupId" | "sessionId">
  >;
  attachRepoRemote?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationAttachRepoRemoteArgs, "remoteUrl" | "repoId">
  >;
  cancelReviewInquiry?: Resolver<
    ResolversTypes["ReviewInquiry"],
    ParentType,
    ContextType,
    RequireFields<MutationCancelReviewInquiryArgs, "inquiryId">
  >;
  clearEndpointTraffic?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationClearEndpointTrafficArgs, "endpointId">
  >;
  clearQueuedMessages?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationClearQueuedMessagesArgs, "sessionId">
  >;
  commentOnTicket?: Resolver<
    ResolversTypes["Event"],
    ParentType,
    ContextType,
    RequireFields<MutationCommentOnTicketArgs, "text" | "ticketId">
  >;
  commitLinkedCheckoutChanges?: Resolver<
    ResolversTypes["LinkedCheckoutActionResult"],
    ParentType,
    ContextType,
    RequireFields<MutationCommitLinkedCheckoutChangesArgs, "repoId" | "sessionGroupId">
  >;
  commitSessionGroupFileChanges?: Resolver<
    ResolversTypes["String"],
    ParentType,
    ContextType,
    RequireFields<MutationCommitSessionGroupFileChangesArgs, "sessionGroupId">
  >;
  convertSessionGroup?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationConvertSessionGroupArgs, "input">
  >;
  createAgentEnvironment?: Resolver<
    ResolversTypes["AgentEnvironment"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateAgentEnvironmentArgs, "input">
  >;
  createChannel?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateChannelArgs, "input">
  >;
  createChannelGroup?: Resolver<
    ResolversTypes["ChannelGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateChannelGroupArgs, "input">
  >;
  createChannelTerminal?: Resolver<
    ResolversTypes["Terminal"],
    ParentType,
    ContextType,
    RequireFields<
      MutationCreateChannelTerminalArgs,
      "bridgeRuntimeId" | "channelId" | "cols" | "rows"
    >
  >;
  createChat?: Resolver<
    ResolversTypes["Chat"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateChatArgs, "input">
  >;
  createDesignSystem?: Resolver<
    ResolversTypes["DesignSystem"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateDesignSystemArgs, "input">
  >;
  createNangoConnectSession?: Resolver<
    ResolversTypes["NangoConnectSession"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateNangoConnectSessionArgs, "input">
  >;
  createOrganization?: Resolver<
    ResolversTypes["OrgMember"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateOrganizationArgs, "input">
  >;
  createProject?: Resolver<
    ResolversTypes["Project"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateProjectArgs, "input">
  >;
  createRepo?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateRepoArgs, "input">
  >;
  createReviewThread?: Resolver<
    ResolversTypes["ReviewThread"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateReviewThreadArgs, "input">
  >;
  createSessionEndpointPreview?: Resolver<
    ResolversTypes["SessionEndpointPreview"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateSessionEndpointPreviewArgs, "endpointId">
  >;
  createTerminal?: Resolver<
    ResolversTypes["Terminal"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateTerminalArgs, "cols" | "rows" | "sessionId">
  >;
  createTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationCreateTicketArgs, "input">
  >;
  deleteAgentEnvironment?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteAgentEnvironmentArgs, "id">
  >;
  deleteApiToken?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteApiTokenArgs, "provider">
  >;
  deleteAppIntegrationBinding?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteAppIntegrationBindingArgs, "id">
  >;
  deleteChannel?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteChannelArgs, "id">
  >;
  deleteChannelGroup?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteChannelGroupArgs, "id">
  >;
  deleteChannelMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteChannelMessageArgs, "messageId">
  >;
  deleteChatMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteChatMessageArgs, "messageId">
  >;
  deleteCodexCredential?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  deleteIntegrationConnection?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteIntegrationConnectionArgs, "id">
  >;
  deleteOrgSecret?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteOrgSecretArgs, "id" | "orgId">
  >;
  deleteRepo?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteRepoArgs, "id">
  >;
  deleteSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteSessionArgs, "id">
  >;
  deleteSessionGroup?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDeleteSessionGroupArgs, "id">
  >;
  denyBridgeAccessRequest?: Resolver<
    ResolversTypes["BridgeAccessRequest"],
    ParentType,
    ContextType,
    RequireFields<MutationDenyBridgeAccessRequestArgs, "requestId">
  >;
  deployAppSession?: Resolver<
    ResolversTypes["AppDeployment"],
    ParentType,
    ContextType,
    RequireFields<MutationDeployAppSessionArgs, "input">
  >;
  destroyTerminal?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationDestroyTerminalArgs, "terminalId">
  >;
  disableSessionEndpointForwarding?: Resolver<
    ResolversTypes["SessionEndpoint"],
    ParentType,
    ContextType,
    RequireFields<MutationDisableSessionEndpointForwardingArgs, "endpointId">
  >;
  dismissInboxItem?: Resolver<
    ResolversTypes["InboxItem"],
    ParentType,
    ContextType,
    RequireFields<MutationDismissInboxItemArgs, "id">
  >;
  dismissSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationDismissSessionArgs, "id">
  >;
  editChannelMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationEditChannelMessageArgs, "html" | "messageId">
  >;
  editChatMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationEditChatMessageArgs, "html" | "messageId">
  >;
  editReviewComment?: Resolver<
    ResolversTypes["ReviewComment"],
    ParentType,
    ContextType,
    RequireFields<MutationEditReviewCommentArgs, "body" | "commentId">
  >;
  enableSessionEndpointForwarding?: Resolver<
    ResolversTypes["SessionEndpoint"],
    ParentType,
    ContextType,
    RequireFields<MutationEnableSessionEndpointForwardingArgs, "endpointId">
  >;
  enqueueReviewInquiry?: Resolver<
    ResolversTypes["ReviewInquiry"],
    ParentType,
    ContextType,
    RequireFields<MutationEnqueueReviewInquiryArgs, "input">
  >;
  forkSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationForkSessionArgs, "eventId">
  >;
  forwardSessionPort?: Resolver<
    ResolversTypes["SessionEndpoint"],
    ParentType,
    ContextType,
    RequireFields<MutationForwardSessionPortArgs, "port" | "sessionGroupId">
  >;
  hideSessionTab?: Resolver<
    ResolversTypes["HiddenSessionTab"],
    ParentType,
    ContextType,
    RequireFields<MutationHideSessionTabArgs, "sessionId">
  >;
  importWorktree?: Resolver<
    ResolversTypes["SessionGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationImportWorktreeArgs, "sessionId" | "worktreePath">
  >;
  joinChannel?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationJoinChannelArgs, "channelId">
  >;
  leaveChannel?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationLeaveChannelArgs, "channelId">
  >;
  leaveChat?: Resolver<
    ResolversTypes["Chat"],
    ParentType,
    ContextType,
    RequireFields<MutationLeaveChatArgs, "chatId">
  >;
  linkChannelRepo?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationLinkChannelRepoArgs, "channelId" | "repoId">
  >;
  linkEntityToProject?: Resolver<
    ResolversTypes["Project"],
    ParentType,
    ContextType,
    RequireFields<MutationLinkEntityToProjectArgs, "entityId" | "entityType" | "projectId">
  >;
  linkLinkedCheckoutRepo?: Resolver<
    ResolversTypes["LinkedCheckoutActionResult"],
    ParentType,
    ContextType,
    RequireFields<MutationLinkLinkedCheckoutRepoArgs, "localPath" | "repoId" | "sessionGroupId">
  >;
  linkSessionPullRequest?: Resolver<
    ResolversTypes["SessionGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationLinkSessionPullRequestArgs, "prUrl" | "sessionId">
  >;
  linkTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationLinkTicketArgs, "entityId" | "entityType" | "ticketId">
  >;
  moveChannel?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationMoveChannelArgs, "input">
  >;
  moveSessionToCloud?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationMoveSessionToCloudArgs, "sessionId">
  >;
  moveSessionToRuntime?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationMoveSessionToRuntimeArgs, "runtimeInstanceId" | "sessionId">
  >;
  muteScope?: Resolver<
    ResolversTypes["Participant"],
    ParentType,
    ContextType,
    RequireFields<MutationMuteScopeArgs, "scopeId" | "scopeType">
  >;
  openReviewForPullRequest?: Resolver<
    ResolversTypes["Review"],
    ParentType,
    ContextType,
    RequireFields<MutationOpenReviewForPullRequestArgs, "pullRequestUrl" | "sessionId">
  >;
  openWorkspaceBrowser?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationOpenWorkspaceBrowserArgs, "sessionGroupId" | "url">
  >;
  queueSessionMessage?: Resolver<
    ResolversTypes["QueuedMessage"],
    ParentType,
    ContextType,
    RequireFields<MutationQueueSessionMessageArgs, "sessionId" | "text">
  >;
  reanchorReviewThread?: Resolver<
    ResolversTypes["ReviewThread"],
    ParentType,
    ContextType,
    RequireFields<MutationReanchorReviewThreadArgs, "anchor" | "threadId">
  >;
  refreshDesignSystemSource?: Resolver<
    ResolversTypes["DesignSystem"],
    ParentType,
    ContextType,
    RequireFields<MutationRefreshDesignSystemSourceArgs, "id">
  >;
  refreshReviewSnapshot?: Resolver<
    ResolversTypes["Review"],
    ParentType,
    ContextType,
    RequireFields<MutationRefreshReviewSnapshotArgs, "reviewId">
  >;
  registerPushToken?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRegisterPushTokenArgs, "platform" | "token">
  >;
  registerRepo?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationRegisterRepoArgs, "input">
  >;
  registerRepoWebhook?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationRegisterRepoWebhookArgs, "repoId">
  >;
  removeOrgMember?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRemoveOrgMemberArgs, "organizationId" | "userId">
  >;
  removeQueuedMessage?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRemoveQueuedMessageArgs, "id">
  >;
  renameChat?: Resolver<
    ResolversTypes["Chat"],
    ParentType,
    ContextType,
    RequireFields<MutationRenameChatArgs, "chatId" | "name">
  >;
  renameSessionGroup?: Resolver<
    ResolversTypes["SessionGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationRenameSessionGroupArgs, "id" | "name">
  >;
  reorderChannelGroups?: Resolver<
    Array<ResolversTypes["ChannelGroup"]>,
    ParentType,
    ContextType,
    RequireFields<MutationReorderChannelGroupsArgs, "input">
  >;
  reorderChannels?: Resolver<
    Array<ResolversTypes["Channel"]>,
    ParentType,
    ContextType,
    RequireFields<MutationReorderChannelsArgs, "input">
  >;
  reorderQueuedMessages?: Resolver<
    Array<ResolversTypes["QueuedMessage"]>,
    ParentType,
    ContextType,
    RequireFields<MutationReorderQueuedMessagesArgs, "ids" | "sessionId">
  >;
  replyToReviewThread?: Resolver<
    ResolversTypes["ReviewComment"],
    ParentType,
    ContextType,
    RequireFields<MutationReplyToReviewThreadArgs, "body" | "threadId">
  >;
  requestBridgeAccess?: Resolver<
    ResolversTypes["BridgeAccessRequest"],
    ParentType,
    ContextType,
    RequireFields<MutationRequestBridgeAccessArgs, "runtimeInstanceId" | "scopeType">
  >;
  requestPdfSessionExport?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRequestPdfSessionExportArgs, "sessionGroupId">
  >;
  resizeTerminal?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationResizeTerminalArgs, "cols" | "rows" | "terminalId">
  >;
  resolveReviewInquiry?: Resolver<
    ResolversTypes["ReviewInquiry"],
    ParentType,
    ContextType,
    RequireFields<MutationResolveReviewInquiryArgs, "inquiryId" | "resolved">
  >;
  resolveReviewThread?: Resolver<
    ResolversTypes["ReviewThread"],
    ParentType,
    ContextType,
    RequireFields<MutationResolveReviewThreadArgs, "resolved" | "threadId">
  >;
  restartSessionProcess?: Resolver<
    ResolversTypes["SessionApplicationProcess"],
    ParentType,
    ContextType,
    RequireFields<
      MutationRestartSessionProcessArgs,
      "appConfigId" | "processConfigId" | "sessionGroupId"
    >
  >;
  restoreLinkedCheckout?: Resolver<
    ResolversTypes["LinkedCheckoutActionResult"],
    ParentType,
    ContextType,
    RequireFields<MutationRestoreLinkedCheckoutArgs, "repoId" | "sessionGroupId">
  >;
  restoreSessionTab?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRestoreSessionTabArgs, "sessionId">
  >;
  retryDesignSystemCommitArtifact?: Resolver<
    ResolversTypes["DesignSystem"],
    ParentType,
    ContextType,
    RequireFields<MutationRetryDesignSystemCommitArtifactArgs, "designSystemId">
  >;
  retrySessionConnection?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationRetrySessionConnectionArgs, "sessionId">
  >;
  retrySessionGroupSetup?: Resolver<
    ResolversTypes["SessionGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationRetrySessionGroupSetupArgs, "id">
  >;
  revertSessionGroupFileChange?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRevertSessionGroupFileChangeArgs, "filePath" | "sessionGroupId">
  >;
  revokeBridgeAccessGrant?: Resolver<
    ResolversTypes["BridgeAccessGrant"],
    ParentType,
    ContextType,
    RequireFields<MutationRevokeBridgeAccessGrantArgs, "grantId">
  >;
  rotateSessionEndpoint?: Resolver<
    ResolversTypes["SessionEndpoint"],
    ParentType,
    ContextType,
    RequireFields<MutationRotateSessionEndpointArgs, "endpointId">
  >;
  runSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationRunSessionArgs, "id">
  >;
  runSessionGroupSetupScript?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationRunSessionGroupSetupScriptArgs, "scriptId" | "sessionGroupId">
  >;
  saveDesignSystem?: Resolver<
    ResolversTypes["DesignSystemVersion"],
    ParentType,
    ContextType,
    RequireFields<MutationSaveDesignSystemArgs, "id">
  >;
  saveManualElementEdit?: Resolver<
    ResolversTypes["ManualElementEditResult"],
    ParentType,
    ContextType,
    RequireFields<MutationSaveManualElementEditArgs, "input" | "sessionGroupId">
  >;
  saveManualElementEdits?: Resolver<
    Array<ResolversTypes["ManualElementEditResult"]>,
    ParentType,
    ContextType,
    RequireFields<MutationSaveManualElementEditsArgs, "inputs" | "sessionGroupId">
  >;
  saveReviewGuide?: Resolver<
    ResolversTypes["ReviewGuide"],
    ParentType,
    ContextType,
    RequireFields<MutationSaveReviewGuideArgs, "content" | "inquiryId">
  >;
  saveSessionGroupFile?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationSaveSessionGroupFileArgs, "content" | "filePath" | "sessionGroupId">
  >;
  sendChannelMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationSendChannelMessageArgs, "channelId">
  >;
  sendChatMessage?: Resolver<
    ResolversTypes["Message"],
    ParentType,
    ContextType,
    RequireFields<MutationSendChatMessageArgs, "chatId">
  >;
  sendMessage?: Resolver<
    ResolversTypes["Event"],
    ParentType,
    ContextType,
    RequireFields<MutationSendMessageArgs, "channelId" | "text">
  >;
  sendSessionMessage?: Resolver<
    ResolversTypes["Event"],
    ParentType,
    ContextType,
    RequireFields<MutationSendSessionMessageArgs, "sessionId" | "text">
  >;
  sendTerminalInput?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationSendTerminalInputArgs, "data" | "terminalId">
  >;
  setApiToken?: Resolver<
    ResolversTypes["ApiTokenStatus"],
    ParentType,
    ContextType,
    RequireFields<MutationSetApiTokenArgs, "input">
  >;
  setCodexCredential?: Resolver<
    ResolversTypes["CodexCredentialStatus"],
    ParentType,
    ContextType,
    RequireFields<MutationSetCodexCredentialArgs, "input">
  >;
  setLinkedCheckoutAutoSync?: Resolver<
    ResolversTypes["LinkedCheckoutActionResult"],
    ParentType,
    ContextType,
    RequireFields<MutationSetLinkedCheckoutAutoSyncArgs, "enabled" | "repoId" | "sessionGroupId">
  >;
  setOrgSecret?: Resolver<
    ResolversTypes["OrgSecret"],
    ParentType,
    ContextType,
    RequireFields<MutationSetOrgSecretArgs, "input">
  >;
  setReviewThreadSelected?: Resolver<
    ResolversTypes["ReviewThread"],
    ParentType,
    ContextType,
    RequireFields<MutationSetReviewThreadSelectedArgs, "selected" | "threadId">
  >;
  startSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationStartSessionArgs, "input">
  >;
  startSessionApplication?: Resolver<
    Array<ResolversTypes["SessionApplicationProcess"]>,
    ParentType,
    ContextType,
    RequireFields<MutationStartSessionApplicationArgs, "appConfigId" | "sessionGroupId">
  >;
  startSessionProcess?: Resolver<
    ResolversTypes["SessionApplicationProcess"],
    ParentType,
    ContextType,
    RequireFields<
      MutationStartSessionProcessArgs,
      "appConfigId" | "processConfigId" | "sessionGroupId"
    >
  >;
  steerQueuedMessage?: Resolver<
    ResolversTypes["Event"],
    ParentType,
    ContextType,
    RequireFields<MutationSteerQueuedMessageArgs, "id">
  >;
  stopSessionApplication?: Resolver<
    Array<ResolversTypes["SessionApplicationProcess"]>,
    ParentType,
    ContextType,
    RequireFields<MutationStopSessionApplicationArgs, "appConfigId" | "sessionGroupId">
  >;
  stopSessionProcess?: Resolver<
    ResolversTypes["SessionApplicationProcess"],
    ParentType,
    ContextType,
    RequireFields<
      MutationStopSessionProcessArgs,
      "appConfigId" | "processConfigId" | "sessionGroupId"
    >
  >;
  submitReviewToProvider?: Resolver<
    ResolversTypes["ReviewDelivery"],
    ParentType,
    ContextType,
    RequireFields<MutationSubmitReviewToProviderArgs, "input">
  >;
  subscribe?: Resolver<
    ResolversTypes["Participant"],
    ParentType,
    ContextType,
    RequireFields<MutationSubscribeArgs, "scopeId" | "scopeType">
  >;
  syncLinkedCheckout?: Resolver<
    ResolversTypes["LinkedCheckoutActionResult"],
    ParentType,
    ContextType,
    RequireFields<MutationSyncLinkedCheckoutArgs, "branch" | "repoId" | "sessionGroupId">
  >;
  terminateSession?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationTerminateSessionArgs, "id">
  >;
  testAgentEnvironment?: Resolver<
    ResolversTypes["AgentEnvironmentTestResult"],
    ParentType,
    ContextType,
    RequireFields<MutationTestAgentEnvironmentArgs, "id">
  >;
  unassignTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationUnassignTicketArgs, "ticketId" | "userId">
  >;
  unlinkTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationUnlinkTicketArgs, "entityId" | "entityType" | "ticketId">
  >;
  unmuteScope?: Resolver<
    ResolversTypes["Participant"],
    ParentType,
    ContextType,
    RequireFields<MutationUnmuteScopeArgs, "scopeId" | "scopeType">
  >;
  unregisterPushToken?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationUnregisterPushTokenArgs, "token">
  >;
  unregisterRepoWebhook?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationUnregisterRepoWebhookArgs, "repoId">
  >;
  unsubscribe?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<MutationUnsubscribeArgs, "scopeId" | "scopeType">
  >;
  updateAgentEnvironment?: Resolver<
    ResolversTypes["AgentEnvironment"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateAgentEnvironmentArgs, "input">
  >;
  updateBridgeAccessGrant?: Resolver<
    ResolversTypes["BridgeAccessGrant"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateBridgeAccessGrantArgs, "capabilities" | "grantId">
  >;
  updateChannel?: Resolver<
    ResolversTypes["Channel"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateChannelArgs, "id" | "input">
  >;
  updateChannelGroup?: Resolver<
    ResolversTypes["ChannelGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateChannelGroupArgs, "id" | "input">
  >;
  updateDesignElementStyles?: Resolver<
    ResolversTypes["DesignElementStyleEditResult"],
    ParentType,
    ContextType,
    RequireFields<
      MutationUpdateDesignElementStylesArgs,
      "elementId" | "expectedSourceHash" | "sessionGroupId" | "styles"
    >
  >;
  updateDesignElementText?: Resolver<
    ResolversTypes["DesignElementTextEditResult"],
    ParentType,
    ContextType,
    RequireFields<
      MutationUpdateDesignElementTextArgs,
      "elementId" | "expectedSourceHash" | "filePath" | "sessionGroupId" | "text"
    >
  >;
  updateOrgMemberRole?: Resolver<
    ResolversTypes["OrgMember"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateOrgMemberRoleArgs, "organizationId" | "role" | "userId">
  >;
  updatePdfSessionFormat?: Resolver<
    ResolversTypes["Boolean"],
    ParentType,
    ContextType,
    RequireFields<
      MutationUpdatePdfSessionFormatArgs,
      "height" | "sessionGroupId" | "unit" | "width"
    >
  >;
  updateQueuedMessage?: Resolver<
    ResolversTypes["QueuedMessage"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateQueuedMessageArgs, "id" | "text">
  >;
  updateRepo?: Resolver<
    ResolversTypes["Repo"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateRepoArgs, "id" | "input">
  >;
  updateSessionConfig?: Resolver<
    ResolversTypes["Session"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateSessionConfigArgs, "sessionId">
  >;
  updateSessionDefaults?: Resolver<
    ResolversTypes["User"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateSessionDefaultsArgs, "input">
  >;
  updateSessionEndpointTrafficCapture?: Resolver<
    ResolversTypes["SessionEndpoint"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateSessionEndpointTrafficCaptureArgs, "endpointId" | "mode">
  >;
  updateSessionGroupVisibility?: Resolver<
    ResolversTypes["SessionGroup"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateSessionGroupVisibilityArgs, "id" | "visibility">
  >;
  updateTicket?: Resolver<
    ResolversTypes["Ticket"],
    ParentType,
    ContextType,
    RequireFields<MutationUpdateTicketArgs, "id" | "input">
  >;
  upsertAppIntegrationBinding?: Resolver<
    ResolversTypes["AppIntegrationBinding"],
    ParentType,
    ContextType,
    RequireFields<MutationUpsertAppIntegrationBindingArgs, "input">
  >;
}>;

export type NangoConnectSessionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["NangoConnectSession"] =
    ResolversParentTypes["NangoConnectSession"],
> = ResolversObject<{
  connectLink?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  expiresAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type NotificationResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Notification"] = ResolversParentTypes["Notification"],
> = ResolversObject<{
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  message?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  type?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type OrgMemberResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["OrgMember"] = ResolversParentTypes["OrgMember"],
> = ResolversObject<{
  joinedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  organization?: Resolver<ResolversTypes["Organization"], ParentType, ContextType>;
  role?: Resolver<ResolversTypes["UserRole"], ParentType, ContextType>;
  user?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type OrgSecretResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["OrgSecret"] = ResolversParentTypes["OrgSecret"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  orgId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type OrganizationResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Organization"] = ResolversParentTypes["Organization"],
> = ResolversObject<{
  agentEnvironments?: Resolver<Array<ResolversTypes["AgentEnvironment"]>, ParentType, ContextType>;
  channels?: Resolver<Array<ResolversTypes["Channel"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes["OrgMember"]>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  projects?: Resolver<Array<ResolversTypes["Project"]>, ParentType, ContextType>;
  repos?: Resolver<Array<ResolversTypes["Repo"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ParticipantResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Participant"] = ResolversParentTypes["Participant"],
> = ResolversObject<{
  muted?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  scopeId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  scopeType?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  subscribedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  user?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type PortEndpointResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["PortEndpoint"] = ResolversParentTypes["PortEndpoint"],
> = ResolversObject<{
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  port?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  url?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ProjectResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Project"] = ResolversParentTypes["Project"],
> = ResolversObject<{
  channels?: Resolver<Array<ResolversTypes["Channel"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  repo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  sessions?: Resolver<Array<ResolversTypes["Session"]>, ParentType, ContextType>;
  tickets?: Resolver<Array<ResolversTypes["Ticket"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type QueryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Query"] = ResolversParentTypes["Query"],
> = ResolversObject<{
  agentEnvironments?: Resolver<
    Array<ResolversTypes["AgentEnvironment"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAgentEnvironmentsArgs, "orgId">
  >;
  animationSessionGroups?: Resolver<
    Array<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAnimationSessionGroupsArgs, "organizationId">
  >;
  appDeployments?: Resolver<
    Array<ResolversTypes["AppDeployment"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAppDeploymentsArgs, "sessionGroupId">
  >;
  appIntegrationBindings?: Resolver<
    Array<ResolversTypes["AppIntegrationBinding"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAppIntegrationBindingsArgs, "sessionGroupId">
  >;
  appSessionGroups?: Resolver<
    Array<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAppSessionGroupsArgs, "organizationId">
  >;
  artifacts?: Resolver<
    Array<ResolversTypes["Artifact"]>,
    ParentType,
    ContextType,
    Partial<QueryArtifactsArgs>
  >;
  availableRuntimes?: Resolver<
    Array<ResolversTypes["SessionRuntimeInstance"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAvailableRuntimesArgs, "tool">
  >;
  availableSessionRuntimes?: Resolver<
    Array<ResolversTypes["SessionRuntimeInstance"]>,
    ParentType,
    ContextType,
    RequireFields<QueryAvailableSessionRuntimesArgs, "sessionId">
  >;
  bridgeRuntimeAccess?: Resolver<
    ResolversTypes["BridgeRuntimeAccess"],
    ParentType,
    ContextType,
    RequireFields<QueryBridgeRuntimeAccessArgs, "runtimeInstanceId">
  >;
  channel?: Resolver<
    Maybe<ResolversTypes["Channel"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChannelArgs, "id">
  >;
  channelGroups?: Resolver<
    Array<ResolversTypes["ChannelGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChannelGroupsArgs, "organizationId">
  >;
  channelMessages?: Resolver<
    Array<ResolversTypes["Message"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChannelMessagesArgs, "channelId">
  >;
  channelTerminals?: Resolver<
    Array<ResolversTypes["Terminal"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChannelTerminalsArgs, "bridgeRuntimeId" | "channelId">
  >;
  channels?: Resolver<
    Array<ResolversTypes["Channel"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChannelsArgs, "organizationId">
  >;
  chat?: Resolver<
    Maybe<ResolversTypes["Chat"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChatArgs, "id">
  >;
  chatMessages?: Resolver<
    Array<ResolversTypes["Message"]>,
    ParentType,
    ContextType,
    RequireFields<QueryChatMessagesArgs, "chatId">
  >;
  chats?: Resolver<Array<ResolversTypes["Chat"]>, ParentType, ContextType>;
  designElementStyleSource?: Resolver<
    ResolversTypes["DesignElementStyleSource"],
    ParentType,
    ContextType,
    RequireFields<QueryDesignElementStyleSourceArgs, "elementId" | "sessionGroupId">
  >;
  designElementTextSource?: Resolver<
    ResolversTypes["DesignElementTextSource"],
    ParentType,
    ContextType,
    RequireFields<QueryDesignElementTextSourceArgs, "elementId" | "filePath" | "sessionGroupId">
  >;
  designSessionGroups?: Resolver<
    Array<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QueryDesignSessionGroupsArgs, "organizationId">
  >;
  designSystem?: Resolver<
    Maybe<ResolversTypes["DesignSystem"]>,
    ParentType,
    ContextType,
    RequireFields<QueryDesignSystemArgs, "id">
  >;
  designSystemCommitArtifacts?: Resolver<
    ResolversTypes["DesignSystemCommitArtifactConnection"],
    ParentType,
    ContextType,
    RequireFields<QueryDesignSystemCommitArtifactsArgs, "designSystemId">
  >;
  designSystemVersions?: Resolver<
    Array<ResolversTypes["DesignSystemVersion"]>,
    ParentType,
    ContextType,
    RequireFields<QueryDesignSystemVersionsArgs, "designSystemId">
  >;
  designSystems?: Resolver<
    Array<ResolversTypes["DesignSystem"]>,
    ParentType,
    ContextType,
    RequireFields<QueryDesignSystemsArgs, "organizationId">
  >;
  endpointTraffic?: Resolver<
    Array<ResolversTypes["EndpointTrafficEntry"]>,
    ParentType,
    ContextType,
    RequireFields<QueryEndpointTrafficArgs, "endpointId">
  >;
  events?: Resolver<
    Array<ResolversTypes["Event"]>,
    ParentType,
    ContextType,
    RequireFields<QueryEventsArgs, "organizationId">
  >;
  hiddenSessionTabs?: Resolver<
    Array<ResolversTypes["HiddenSessionTab"]>,
    ParentType,
    ContextType,
    RequireFields<QueryHiddenSessionTabsArgs, "sessionGroupId">
  >;
  inboxItems?: Resolver<
    Array<ResolversTypes["InboxItem"]>,
    ParentType,
    ContextType,
    RequireFields<QueryInboxItemsArgs, "organizationId">
  >;
  integrationConnections?: Resolver<
    Array<ResolversTypes["IntegrationConnection"]>,
    ParentType,
    ContextType
  >;
  linkedCheckoutChangedFile?: Resolver<
    ResolversTypes["LinkedCheckoutChangedFile"],
    ParentType,
    ContextType,
    RequireFields<QueryLinkedCheckoutChangedFileArgs, "filePath" | "repoId" | "sessionGroupId">
  >;
  linkedCheckoutStatus?: Resolver<
    ResolversTypes["LinkedCheckoutStatus"],
    ParentType,
    ContextType,
    RequireFields<QueryLinkedCheckoutStatusArgs, "repoId" | "sessionGroupId">
  >;
  myApiTokens?: Resolver<Array<ResolversTypes["ApiTokenStatus"]>, ParentType, ContextType>;
  myBridgeRuntimes?: Resolver<Array<ResolversTypes["BridgeRuntime"]>, ParentType, ContextType>;
  myCodexCredential?: Resolver<
    Maybe<ResolversTypes["CodexCredentialStatus"]>,
    ParentType,
    ContextType
  >;
  myConnections?: Resolver<Array<ResolversTypes["ConnectionsBridge"]>, ParentType, ContextType>;
  myOrganizations?: Resolver<Array<ResolversTypes["OrgMember"]>, ParentType, ContextType>;
  mySessions?: Resolver<
    Array<ResolversTypes["Session"]>,
    ParentType,
    ContextType,
    RequireFields<QueryMySessionsArgs, "organizationId">
  >;
  nangoIntegrationConfigured?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  orgSecrets?: Resolver<
    Array<ResolversTypes["OrgSecret"]>,
    ParentType,
    ContextType,
    RequireFields<QueryOrgSecretsArgs, "orgId">
  >;
  organization?: Resolver<
    Maybe<ResolversTypes["Organization"]>,
    ParentType,
    ContextType,
    RequireFields<QueryOrganizationArgs, "id">
  >;
  participants?: Resolver<
    Array<ResolversTypes["Participant"]>,
    ParentType,
    ContextType,
    RequireFields<QueryParticipantsArgs, "scopeId" | "scopeType">
  >;
  pdfSessionDownloadUrl?: Resolver<
    Maybe<ResolversTypes["String"]>,
    ParentType,
    ContextType,
    RequireFields<QueryPdfSessionDownloadUrlArgs, "sessionGroupId">
  >;
  pdfSessionGroups?: Resolver<
    Array<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QueryPdfSessionGroupsArgs, "organizationId">
  >;
  pdfSessionPreviewUrl?: Resolver<
    Maybe<ResolversTypes["String"]>,
    ParentType,
    ContextType,
    RequireFields<QueryPdfSessionPreviewUrlArgs, "sessionGroupId">
  >;
  project?: Resolver<
    Maybe<ResolversTypes["Project"]>,
    ParentType,
    ContextType,
    RequireFields<QueryProjectArgs, "id">
  >;
  projects?: Resolver<
    Array<ResolversTypes["Project"]>,
    ParentType,
    ContextType,
    RequireFields<QueryProjectsArgs, "organizationId">
  >;
  repo?: Resolver<
    Maybe<ResolversTypes["Repo"]>,
    ParentType,
    ContextType,
    RequireFields<QueryRepoArgs, "id">
  >;
  repoBranches?: Resolver<
    Array<ResolversTypes["String"]>,
    ParentType,
    ContextType,
    RequireFields<QueryRepoBranchesArgs, "repoId">
  >;
  repoWorktrees?: Resolver<
    Array<ResolversTypes["RepoWorktree"]>,
    ParentType,
    ContextType,
    RequireFields<QueryRepoWorktreesArgs, "repoId">
  >;
  repos?: Resolver<
    Array<ResolversTypes["Repo"]>,
    ParentType,
    ContextType,
    RequireFields<QueryReposArgs, "organizationId">
  >;
  review?: Resolver<
    Maybe<ResolversTypes["Review"]>,
    ParentType,
    ContextType,
    RequireFields<QueryReviewArgs, "id">
  >;
  reviewCodeExcerpt?: Resolver<
    ResolversTypes["ReviewCodeExcerpt"],
    ParentType,
    ContextType,
    RequireFields<QueryReviewCodeExcerptArgs, "endLine" | "filePath" | "snapshotId" | "startLine">
  >;
  reviewDiffFile?: Resolver<
    ResolversTypes["ReviewDiffFile"],
    ParentType,
    ContextType,
    RequireFields<QueryReviewDiffFileArgs, "filePath" | "snapshotId">
  >;
  reviewForSessionGroup?: Resolver<
    Maybe<ResolversTypes["Review"]>,
    ParentType,
    ContextType,
    RequireFields<QueryReviewForSessionGroupArgs, "sessionGroupId">
  >;
  searchMessages?: Resolver<
    Array<ResolversTypes["MessageSearchHit"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySearchMessagesArgs, "query">
  >;
  searchSessions?: Resolver<
    ResolversTypes["SessionSearchResults"],
    ParentType,
    ContextType,
    RequireFields<QuerySearchSessionsArgs, "query">
  >;
  searchUsers?: Resolver<
    Array<ResolversTypes["User"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySearchUsersArgs, "query">
  >;
  session?: Resolver<
    Maybe<ResolversTypes["Session"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionArgs, "id">
  >;
  sessionApplicationLogs?: Resolver<
    Array<ResolversTypes["SessionApplicationLogEntry"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionApplicationLogsArgs, "processId">
  >;
  sessionApplicationProcesses?: Resolver<
    Array<ResolversTypes["SessionApplicationProcess"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionApplicationProcessesArgs, "sessionGroupId">
  >;
  sessionApplicationState?: Resolver<
    ResolversTypes["SessionApplicationState"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionApplicationStateArgs, "sessionGroupId">
  >;
  sessionEndpoints?: Resolver<
    Array<ResolversTypes["SessionEndpoint"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionEndpointsArgs, "sessionGroupId">
  >;
  sessionEventsAroundEvent?: Resolver<
    Array<ResolversTypes["Event"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionEventsAroundEventArgs, "eventId" | "organizationId" | "sessionId">
  >;
  sessionGroup?: Resolver<
    Maybe<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupArgs, "id">
  >;
  sessionGroupBranchDiff?: Resolver<
    Array<ResolversTypes["BranchDiffFile"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupBranchDiffArgs, "sessionGroupId">
  >;
  sessionGroupDirectoryEntries?: Resolver<
    Array<ResolversTypes["SessionGroupDirectoryEntry"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupDirectoryEntriesArgs, "directoryPath" | "sessionGroupId">
  >;
  sessionGroupFileAtRef?: Resolver<
    ResolversTypes["String"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupFileAtRefArgs, "filePath" | "ref" | "sessionGroupId">
  >;
  sessionGroupFileContent?: Resolver<
    ResolversTypes["String"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupFileContentArgs, "filePath" | "sessionGroupId">
  >;
  sessionGroupFileContentWithSource?: Resolver<
    ResolversTypes["SessionGroupFileContentResult"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupFileContentWithSourceArgs, "filePath" | "sessionGroupId">
  >;
  sessionGroupFileTree?: Resolver<
    ResolversTypes["SessionGroupFileTree"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupFileTreeArgs, "sessionGroupId">
  >;
  sessionGroupFiles?: Resolver<
    Array<ResolversTypes["String"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupFilesArgs, "sessionGroupId">
  >;
  sessionGroupPullRequestStatuses?: Resolver<
    Array<ResolversTypes["SessionPullRequestStatus"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupPullRequestStatusesArgs, "ids">
  >;
  sessionGroupWorktreeChanges?: Resolver<
    ResolversTypes["WorktreeChangesResult"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupWorktreeChangesArgs, "sessionGroupId">
  >;
  sessionGroups?: Resolver<
    Array<ResolversTypes["SessionGroup"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionGroupsArgs, "channelId">
  >;
  sessionMessages?: Resolver<
    Array<ResolversTypes["SessionMessage"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionMessagesArgs, "sessionId">
  >;
  sessionPromptIndex?: Resolver<
    Array<ResolversTypes["SessionPromptIndexItem"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionPromptIndexArgs, "organizationId" | "sessionId">
  >;
  sessionSetupScriptRuns?: Resolver<
    Array<ResolversTypes["SessionSetupScriptRun"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionSetupScriptRunsArgs, "sessionGroupId">
  >;
  sessionSlashCommands?: Resolver<
    Array<ResolversTypes["SlashCommand"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionSlashCommandsArgs, "sessionId">
  >;
  sessionTerminals?: Resolver<
    Array<ResolversTypes["Terminal"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionTerminalsArgs, "sessionId">
  >;
  sessionTimeline?: Resolver<
    ResolversTypes["SessionTimelinePage"],
    ParentType,
    ContextType,
    RequireFields<QuerySessionTimelineArgs, "organizationId" | "sessionId">
  >;
  sessions?: Resolver<
    Array<ResolversTypes["Session"]>,
    ParentType,
    ContextType,
    RequireFields<QuerySessionsArgs, "organizationId">
  >;
  supportedAppIntegrations?: Resolver<
    Array<ResolversTypes["SupportedAppIntegration"]>,
    ParentType,
    ContextType
  >;
  terminalCapture?: Resolver<
    ResolversTypes["TerminalCapture"],
    ParentType,
    ContextType,
    RequireFields<QueryTerminalCaptureArgs, "terminalId">
  >;
  threadReplies?: Resolver<
    Array<ResolversTypes["Message"]>,
    ParentType,
    ContextType,
    RequireFields<QueryThreadRepliesArgs, "rootMessageId">
  >;
  threadSummary?: Resolver<
    Maybe<ResolversTypes["ThreadSummary"]>,
    ParentType,
    ContextType,
    RequireFields<QueryThreadSummaryArgs, "rootMessageId">
  >;
  ticket?: Resolver<
    Maybe<ResolversTypes["Ticket"]>,
    ParentType,
    ContextType,
    RequireFields<QueryTicketArgs, "id">
  >;
  tickets?: Resolver<
    Array<ResolversTypes["Ticket"]>,
    ParentType,
    ContextType,
    RequireFields<QueryTicketsArgs, "organizationId">
  >;
}>;

export type QueuedMessageResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["QueuedMessage"] = ResolversParentTypes["QueuedMessage"],
> = ResolversObject<{
  attachmentKeys?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  imageKeys?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  interactionMode?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  position?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Repo"] = ResolversParentTypes["Repo"],
> = ResolversObject<{
  applicationConfig?: Resolver<ResolversTypes["RepoApplicationConfig"], ParentType, ContextType>;
  defaultBranch?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  projects?: Resolver<Array<ResolversTypes["Project"]>, ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["RepoProvider"], ParentType, ContextType>;
  remoteUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sessions?: Resolver<Array<ResolversTypes["Session"]>, ParentType, ContextType>;
  webhookActive?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoApplicationConfigResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoApplicationConfig"] =
    ResolversParentTypes["RepoApplicationConfig"],
> = ResolversObject<{
  applications?: Resolver<
    Array<ResolversTypes["RepoApplicationDefinition"]>,
    ParentType,
    ContextType
  >;
  runScripts?: Resolver<Array<ResolversTypes["RepoRunScript"]>, ParentType, ContextType>;
  setupScripts?: Resolver<Array<ResolversTypes["RepoSetupScript"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoApplicationDefinitionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoApplicationDefinition"] =
    ResolversParentTypes["RepoApplicationDefinition"],
> = ResolversObject<{
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  processes?: Resolver<Array<ResolversTypes["RepoProcessDefinition"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoEnvVarResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoEnvVar"] = ResolversParentTypes["RepoEnvVar"],
> = ResolversObject<{
  key?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  secretName?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoPortDefinitionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoPortDefinition"] =
    ResolversParentTypes["RepoPortDefinition"],
> = ResolversObject<{
  defaultForwardingEnabled?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  healthPath?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  port?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  protocol?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoProcessDefinitionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoProcessDefinition"] =
    ResolversParentTypes["RepoProcessDefinition"],
> = ResolversObject<{
  command?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  env?: Resolver<Array<ResolversTypes["RepoEnvVar"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  ports?: Resolver<Array<ResolversTypes["RepoPortDefinition"]>, ParentType, ContextType>;
  required?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  workingDirectory?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoRunScriptResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoRunScript"] = ResolversParentTypes["RepoRunScript"],
> = ResolversObject<{
  command?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoSetupScriptResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoSetupScript"] =
    ResolversParentTypes["RepoSetupScript"],
> = ResolversObject<{
  command?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  env?: Resolver<Array<ResolversTypes["RepoEnvVar"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  workingDirectory?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type RepoWorktreeResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["RepoWorktree"] = ResolversParentTypes["RepoWorktree"],
> = ResolversObject<{
  branch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  head?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  isMain?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  isTraceManaged?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Review"] = ResolversParentTypes["Review"],
> = ResolversObject<{
  attachedSession?: Resolver<ResolversTypes["Session"], ParentType, ContextType>;
  attachedSessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  channel?: Resolver<Maybe<ResolversTypes["Channel"]>, ParentType, ContextType>;
  channelId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  currentSnapshot?: Resolver<Maybe<ResolversTypes["ReviewSnapshot"]>, ParentType, ContextType>;
  currentSnapshotId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  guides?: Resolver<Array<ResolversTypes["ReviewGuide"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  inquiries?: Resolver<Array<ResolversTypes["ReviewInquiry"]>, ParentType, ContextType>;
  organizationId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["RepoProvider"], ParentType, ContextType>;
  pullRequestNumber?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  pullRequestUrl?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  remotePullRequestId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  repository?: Resolver<ResolversTypes["Repo"], ParentType, ContextType>;
  repositoryId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  snapshots?: Resolver<Array<ResolversTypes["ReviewSnapshot"]>, ParentType, ContextType>;
  sourceSessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  sourceSessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["ReviewStatus"], ParentType, ContextType>;
  threads?: Resolver<Array<ResolversTypes["ReviewThread"]>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewAnchorResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewAnchor"] = ResolversParentTypes["ReviewAnchor"],
> = ResolversObject<{
  baseBlobId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  context?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  endLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  filePath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  headBlobId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  hunkId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  originalLine?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  selectedText?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  side?: Resolver<ResolversTypes["ReviewDiffSide"], ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["ReviewAnchorStatus"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewCodeExcerptResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewCodeExcerpt"] =
    ResolversParentTypes["ReviewCodeExcerpt"],
> = ResolversObject<{
  addedLines?: Resolver<Array<ResolversTypes["Int"]>, ParentType, ContextType>;
  content?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  endLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewCommentResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewComment"] = ResolversParentTypes["ReviewComment"],
> = ResolversObject<{
  author?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  authorId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  body?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  deletedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  editedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  providerCommentId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  threadId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewDeliveryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewDelivery"] =
    ResolversParentTypes["ReviewDelivery"],
> = ResolversObject<{
  attempts?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  disposition?: Resolver<ResolversTypes["ReviewDisposition"], ParentType, ContextType>;
  error?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  idempotencyKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  providerCommentIds?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  providerReviewId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  reviewId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  threadIds?: Resolver<Array<ResolversTypes["ID"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewDiffFileResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewDiffFile"] =
    ResolversParentTypes["ReviewDiffFile"],
> = ResolversObject<{
  additions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  deletions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  modifiedContent?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  originalContent?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  patch?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  previousPath?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  truncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewFileResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewFile"] = ResolversParentTypes["ReviewFile"],
> = ResolversObject<{
  additions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  commentCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  deletions?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  patchAvailable?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  previousPath?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  viewed?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewGuideResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewGuide"] = ResolversParentTypes["ReviewGuide"],
> = ResolversObject<{
  content?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  generationInquiryId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  intent?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  reviewId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["ReviewGuideStatus"], ParentType, ContextType>;
  title?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  version?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewGuideReferenceResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewGuideReference"] =
    ResolversParentTypes["ReviewGuideReference"],
> = ResolversObject<{
  endLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  explanation?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  filePath?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  startLine?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  title?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewInquiryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewInquiry"] = ResolversParentTypes["ReviewInquiry"],
> = ResolversObject<{
  anchor?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  context?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  error?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  position?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  question?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  resolvedById?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  responseMessage?: Resolver<Maybe<ResolversTypes["SessionMessage"]>, ParentType, ContextType>;
  responseMessageId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  reviewId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sessionMessage?: Resolver<Maybe<ResolversTypes["SessionMessage"]>, ParentType, ContextType>;
  sessionMessageId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  snapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceKind?: Resolver<ResolversTypes["ReviewInquirySourceKind"], ParentType, ContextType>;
  startedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  state?: Resolver<ResolversTypes["ReviewInquiryState"], ParentType, ContextType>;
  structuredResult?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewSnapshotResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewSnapshot"] =
    ResolversParentTypes["ReviewSnapshot"],
> = ResolversObject<{
  baseSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdById?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  diffFormatVersion?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  files?: Resolver<Array<ResolversTypes["ReviewFile"]>, ParentType, ContextType>;
  headSha?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  patchByteLength?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  patchChecksum?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  patchStorageKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  providerMetadata?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  reviewId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["ReviewSnapshotStatus"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ReviewThreadResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ReviewThread"] = ResolversParentTypes["ReviewThread"],
> = ResolversObject<{
  anchor?: Resolver<Maybe<ResolversTypes["ReviewAnchor"]>, ParentType, ContextType>;
  author?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  authorId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  comments?: Resolver<Array<ResolversTypes["ReviewComment"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  deliveredAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  deliveryError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  deliveryStatus?: Resolver<ResolversTypes["ReviewDeliveryStatus"], ParentType, ContextType>;
  guideChapterId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  originSnapshotId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  providerCommentId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  providerReviewId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  resolvedById?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  reviewId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  scope?: Resolver<ResolversTypes["ReviewThreadScope"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Session"] = ResolversParentTypes["Session"],
> = ResolversObject<{
  agentStatus?: Resolver<ResolversTypes["AgentStatus"], ParentType, ContextType>;
  artifacts?: Resolver<Array<ResolversTypes["Artifact"]>, ParentType, ContextType>;
  branch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  cacheCreationTokens?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  cacheReadTokens?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  channel?: Resolver<Maybe<ResolversTypes["Channel"]>, ParentType, ContextType>;
  connection?: Resolver<Maybe<ResolversTypes["SessionConnection"]>, ParentType, ContextType>;
  costUsd?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdBy?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  createdById?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  endpoints?: Resolver<Maybe<ResolversTypes["SessionEndpoints"]>, ParentType, ContextType>;
  hosting?: Resolver<ResolversTypes["HostingMode"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  inputTokens?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  lastMessageAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  lastUserMessageAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  model?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  outputTokens?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  prUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  projects?: Resolver<Array<ResolversTypes["Project"]>, ParentType, ContextType>;
  queuedMessages?: Resolver<Array<ResolversTypes["QueuedMessage"]>, ParentType, ContextType>;
  reasoningEffort?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  repo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  sessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  sessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  sessionStatus?: Resolver<ResolversTypes["SessionStatus"], ParentType, ContextType>;
  tickets?: Resolver<Array<ResolversTypes["Ticket"]>, ParentType, ContextType>;
  tool?: Resolver<ResolversTypes["CodingTool"], ParentType, ContextType>;
  toolSessionId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  workdir?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  worktreeDeleted?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionApplicationLogEntryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionApplicationLogEntry"] =
    ResolversParentTypes["SessionApplicationLogEntry"],
> = ResolversObject<{
  data?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  processId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sequence?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  stream?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionApplicationProcessResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionApplicationProcess"] =
    ResolversParentTypes["SessionApplicationProcess"],
> = ResolversObject<{
  appConfigId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  endpoints?: Resolver<Array<ResolversTypes["SessionEndpoint"]>, ParentType, ContextType>;
  exitCode?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  lastError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  processConfigId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  runtimeInstanceId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["ApplicationProcessStatus"], ParentType, ContextType>;
  stoppedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionApplicationStateResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionApplicationState"] =
    ResolversParentTypes["SessionApplicationState"],
> = ResolversObject<{
  applications?: Resolver<
    Array<ResolversTypes["RepoApplicationDefinition"]>,
    ParentType,
    ContextType
  >;
  processes?: Resolver<Array<ResolversTypes["SessionApplicationProcess"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionConnectionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionConnection"] =
    ResolversParentTypes["SessionConnection"],
> = ResolversObject<{
  adapterType?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  autoRetryable?: Resolver<Maybe<ResolversTypes["Boolean"]>, ParentType, ContextType>;
  canMove?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  canRetry?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  connectedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  connectingAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  disconnectedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  environmentId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  failedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  lastDeliveryFailureAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  lastError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  lastSeen?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  providerRuntimeId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  providerRuntimeUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  provisioningAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  reconnectedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  requestedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  retryCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  runtimeInstanceId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  runtimeLabel?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  state?: Resolver<ResolversTypes["SessionConnectionState"], ParentType, ContextType>;
  stoppedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  stoppingAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  timedOutAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionEndpointResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionEndpoint"] =
    ResolversParentTypes["SessionEndpoint"],
> = ResolversObject<{
  accessMode?: Resolver<ResolversTypes["SessionEndpointAccessMode"], ParentType, ContextType>;
  appConfigId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  disabledAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  enabledAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  key?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  portConfigId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  processConfigId?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  revokedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  source?: Resolver<ResolversTypes["SessionEndpointSource"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["SessionEndpointStatus"], ParentType, ContextType>;
  targetPort?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  trafficCaptureMode?: Resolver<
    ResolversTypes["EndpointTrafficCaptureMode"],
    ParentType,
    ContextType
  >;
  url?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionEndpointPreviewResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionEndpointPreview"] =
    ResolversParentTypes["SessionEndpointPreview"],
> = ResolversObject<{
  expiresAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  url?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionEndpointsResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionEndpoints"] =
    ResolversParentTypes["SessionEndpoints"],
> = ResolversObject<{
  ports?: Resolver<Array<ResolversTypes["PortEndpoint"]>, ParentType, ContextType>;
  terminals?: Resolver<Array<ResolversTypes["TerminalEndpoint"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionGroupResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionGroup"] = ResolversParentTypes["SessionGroup"],
> = ResolversObject<{
  animationPreviewCapturedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  animationPreviewCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  animationPreviewError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  animationPreviewStatus?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  animationPreviewUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  archivedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  branch?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  channel?: Resolver<Maybe<ResolversTypes["Channel"]>, ParentType, ContextType>;
  connection?: Resolver<Maybe<ResolversTypes["SessionConnection"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  designPreviewCapturedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  designPreviewCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  designPreviewStatus?: Resolver<
    Maybe<ResolversTypes["DesignPreviewStatus"]>,
    ParentType,
    ContextType
  >;
  designPreviewUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  designSystemVersion?: Resolver<
    Maybe<ResolversTypes["DesignSystemVersion"]>,
    ParentType,
    ContextType
  >;
  designSystemVersionId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  forkedFromSessionGroup?: Resolver<Maybe<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  forkedFromSessionGroupId?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes["SessionGroupKind"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  owner?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  pdfExportCapturedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  pdfExportCommitSha?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  pdfExportError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  pdfExportStatus?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  pdfFormatVersion?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  pdfPageHeight?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  pdfPageUnit?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  pdfPageWidth?: Resolver<ResolversTypes["Float"], ParentType, ContextType>;
  prUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  repo?: Resolver<Maybe<ResolversTypes["Repo"]>, ParentType, ContextType>;
  reviews?: Resolver<Array<ResolversTypes["Review"]>, ParentType, ContextType>;
  sessions?: Resolver<Array<ResolversTypes["Session"]>, ParentType, ContextType>;
  setupError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  setupStatus?: Resolver<ResolversTypes["SetupStatus"], ParentType, ContextType>;
  slug?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["SessionGroupStatus"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  visibility?: Resolver<ResolversTypes["SessionGroupVisibility"], ParentType, ContextType>;
  workdir?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  worktreeAdopted?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  worktreeDeleted?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionGroupDirectoryEntryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionGroupDirectoryEntry"] =
    ResolversParentTypes["SessionGroupDirectoryEntry"],
> = ResolversObject<{
  isDirectory?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  path?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionGroupFileContentResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionGroupFileContentResult"] =
    ResolversParentTypes["SessionGroupFileContentResult"],
> = ResolversObject<{
  content?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  ref?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  requestedRef?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  usedFallback?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionGroupFileTreeResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionGroupFileTree"] =
    ResolversParentTypes["SessionGroupFileTree"],
> = ResolversObject<{
  paths?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  truncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionMessageResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionMessage"] =
    ResolversParentTypes["SessionMessage"],
> = ResolversObject<{
  actor?: Resolver<ResolversTypes["Actor"], ParentType, ContextType>;
  attachments?: Resolver<Maybe<ResolversTypes["JSON"]>, ParentType, ContextType>;
  content?: Resolver<ResolversTypes["JSON"], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  role?: Resolver<ResolversTypes["SessionMessageRole"], ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  sourceEventId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  text?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionPromptIndexItemResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionPromptIndexItem"] =
    ResolversParentTypes["SessionPromptIndexItem"],
> = ResolversObject<{
  actor?: Resolver<ResolversTypes["Actor"], ParentType, ContextType>;
  eventId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  imageCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  preview?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  timestamp?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionPullRequestStatusResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionPullRequestStatus"] =
    ResolversParentTypes["SessionPullRequestStatus"],
> = ResolversObject<{
  checks?: Resolver<ResolversTypes["PullRequestCheckStatus"], ParentType, ContextType>;
  prUrl?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  review?: Resolver<ResolversTypes["PullRequestReviewStatus"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionRuntimeInstanceResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionRuntimeInstance"] =
    ResolversParentTypes["SessionRuntimeInstance"],
> = ResolversObject<{
  access?: Resolver<ResolversTypes["BridgeRuntimeAccess"], ParentType, ContextType>;
  connected?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  hostingMode?: Resolver<ResolversTypes["HostingMode"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  registeredRepoIds?: Resolver<Array<ResolversTypes["ID"]>, ParentType, ContextType>;
  sessionCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  supportedTools?: Resolver<Array<ResolversTypes["CodingTool"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionSearchResultsResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionSearchResults"] =
    ResolversParentTypes["SessionSearchResults"],
> = ResolversObject<{
  sessionGroups?: Resolver<Array<ResolversTypes["SessionGroup"]>, ParentType, ContextType>;
  sessions?: Resolver<Array<ResolversTypes["Session"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionSetupScriptRunResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionSetupScriptRun"] =
    ResolversParentTypes["SessionSetupScriptRun"],
> = ResolversObject<{
  command?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  completedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  exitCode?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  label?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  lastError?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  outputPreview?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  outputTruncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  resolvedAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  resolvedById?: Resolver<Maybe<ResolversTypes["ID"]>, ParentType, ContextType>;
  scriptConfigId?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  sessionGroupId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  startedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["SetupScriptRunStatus"], ParentType, ContextType>;
  workingDirectory?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionTimelineItemResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionTimelineItem"] =
    ResolversParentTypes["SessionTimelineItem"],
> = ResolversObject<{
  collapsed?: Resolver<Maybe<ResolversTypes["CollapsedSessionEvents"]>, ParentType, ContextType>;
  event?: Resolver<Maybe<ResolversTypes["Event"]>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  kind?: Resolver<ResolversTypes["SessionTimelineItemKind"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SessionTimelinePageResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SessionTimelinePage"] =
    ResolversParentTypes["SessionTimelinePage"],
> = ResolversObject<{
  hasOlder?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  items?: Resolver<Array<ResolversTypes["SessionTimelineItem"]>, ParentType, ContextType>;
  mode?: Resolver<ResolversTypes["SessionTimelineMode"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SlashCommandResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SlashCommand"] = ResolversParentTypes["SlashCommand"],
> = ResolversObject<{
  category?: Resolver<ResolversTypes["SlashCommandCategory"], ParentType, ContextType>;
  description?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  source?: Resolver<ResolversTypes["SlashCommandSource"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SubscriptionResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Subscription"] = ResolversParentTypes["Subscription"],
> = ResolversObject<{
  channelEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "channelEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionChannelEventsArgs, "channelId" | "organizationId">
  >;
  chatEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "chatEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionChatEventsArgs, "chatId">
  >;
  orgEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "orgEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionOrgEventsArgs, "organizationId">
  >;
  reviewEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "reviewEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionReviewEventsArgs, "organizationId" | "reviewId">
  >;
  sessionEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "sessionEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionSessionEventsArgs, "organizationId" | "sessionId">
  >;
  sessionPortsChanged?: SubscriptionResolver<
    ResolversTypes["SessionEndpoints"],
    "sessionPortsChanged",
    ParentType,
    ContextType,
    RequireFields<SubscriptionSessionPortsChangedArgs, "organizationId" | "sessionId">
  >;
  sessionStatusChanged?: SubscriptionResolver<
    ResolversTypes["Session"],
    "sessionStatusChanged",
    ParentType,
    ContextType,
    RequireFields<SubscriptionSessionStatusChangedArgs, "organizationId" | "sessionId">
  >;
  ticketEvents?: SubscriptionResolver<
    ResolversTypes["Event"],
    "ticketEvents",
    ParentType,
    ContextType,
    RequireFields<SubscriptionTicketEventsArgs, "organizationId" | "ticketId">
  >;
  userNotifications?: SubscriptionResolver<
    ResolversTypes["Notification"],
    "userNotifications",
    ParentType,
    ContextType,
    RequireFields<SubscriptionUserNotificationsArgs, "organizationId">
  >;
}>;

export type SupportedAppIntegrationResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SupportedAppIntegration"] =
    ResolversParentTypes["SupportedAppIntegration"],
> = ResolversObject<{
  capabilities?: Resolver<
    Array<ResolversTypes["SupportedIntegrationCapability"]>,
    ParentType,
    ContextType
  >;
  description?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  guide?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  provider?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  providerConfigKey?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type SupportedIntegrationCapabilityResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["SupportedIntegrationCapability"] =
    ResolversParentTypes["SupportedIntegrationCapability"],
> = ResolversObject<{
  allowedMethods?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  allowedPathPrefixes?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  guide?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type TerminalResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Terminal"] = ResolversParentTypes["Terminal"],
> = ResolversObject<{
  cols?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  connected?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  rows?: Resolver<Maybe<ResolversTypes["Int"]>, ParentType, ContextType>;
  sessionId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type TerminalCaptureResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["TerminalCapture"] =
    ResolversParentTypes["TerminalCapture"],
> = ResolversObject<{
  byteCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  capturedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  closed?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  connected?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  output?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  terminalId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  truncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type TerminalEndpointResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["TerminalEndpoint"] =
    ResolversParentTypes["TerminalEndpoint"],
> = ResolversObject<{
  id?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  status?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  wsUrl?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type ThreadSummaryResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["ThreadSummary"] = ResolversParentTypes["ThreadSummary"],
> = ResolversObject<{
  lastReplyAt?: Resolver<Maybe<ResolversTypes["DateTime"]>, ParentType, ContextType>;
  participantIds?: Resolver<Array<ResolversTypes["ID"]>, ParentType, ContextType>;
  replyCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  rootMessageId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type TicketResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["Ticket"] = ResolversParentTypes["Ticket"],
> = ResolversObject<{
  assignees?: Resolver<Array<ResolversTypes["User"]>, ParentType, ContextType>;
  channel?: Resolver<Maybe<ResolversTypes["Channel"]>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  createdBy?: Resolver<ResolversTypes["User"], ParentType, ContextType>;
  description?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  labels?: Resolver<Array<ResolversTypes["String"]>, ParentType, ContextType>;
  links?: Resolver<Array<ResolversTypes["TicketLink"]>, ParentType, ContextType>;
  origin?: Resolver<Maybe<ResolversTypes["Event"]>, ParentType, ContextType>;
  priority?: Resolver<ResolversTypes["Priority"], ParentType, ContextType>;
  projects?: Resolver<Array<ResolversTypes["Project"]>, ParentType, ContextType>;
  sessions?: Resolver<Array<ResolversTypes["Session"]>, ParentType, ContextType>;
  status?: Resolver<ResolversTypes["TicketStatus"], ParentType, ContextType>;
  title?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type TicketLinkResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["TicketLink"] = ResolversParentTypes["TicketLink"],
> = ResolversObject<{
  createdAt?: Resolver<ResolversTypes["DateTime"], ParentType, ContextType>;
  entityId?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  entityType?: Resolver<ResolversTypes["EntityType"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type UserResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["User"] = ResolversParentTypes["User"],
> = ResolversObject<{
  autoArchiveMergedSessions?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  avatarUrl?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  defaultSessionModel?: Resolver<Maybe<ResolversTypes["String"]>, ParentType, ContextType>;
  defaultSessionReasoningEffort?: Resolver<
    Maybe<ResolversTypes["String"]>,
    ParentType,
    ContextType
  >;
  defaultSessionTool?: Resolver<Maybe<ResolversTypes["CodingTool"]>, ParentType, ContextType>;
  email?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  enableClaudeInChrome?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  id?: Resolver<ResolversTypes["ID"], ParentType, ContextType>;
  name?: Resolver<ResolversTypes["String"], ParentType, ContextType>;
  organizations?: Resolver<Array<ResolversTypes["OrgMember"]>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type WorktreeChangesResultResolvers<
  ContextType = Context,
  ParentType extends ResolversParentTypes["WorktreeChangesResult"] =
    ResolversParentTypes["WorktreeChangesResult"],
> = ResolversObject<{
  files?: Resolver<Array<ResolversTypes["LinkedCheckoutChangedFile"]>, ParentType, ContextType>;
  totalCount?: Resolver<ResolversTypes["Int"], ParentType, ContextType>;
  truncated?: Resolver<ResolversTypes["Boolean"], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Resolvers<ContextType = Context> = ResolversObject<{
  Actor?: ActorResolvers<ContextType>;
  AgentEnvironment?: AgentEnvironmentResolvers<ContextType>;
  AgentEnvironmentTestResult?: AgentEnvironmentTestResultResolvers<ContextType>;
  ApiTokenStatus?: ApiTokenStatusResolvers<ContextType>;
  AppDeployment?: AppDeploymentResolvers<ContextType>;
  AppIntegrationBinding?: AppIntegrationBindingResolvers<ContextType>;
  Artifact?: ArtifactResolvers<ContextType>;
  ArtifactApprovalResult?: ArtifactApprovalResultResolvers<ContextType>;
  ArtifactFile?: ArtifactFileResolvers<ContextType>;
  ArtifactManifest?: ArtifactManifestResolvers<ContextType>;
  BranchDiffFile?: BranchDiffFileResolvers<ContextType>;
  BridgeAccessGrant?: BridgeAccessGrantResolvers<ContextType>;
  BridgeAccessRequest?: BridgeAccessRequestResolvers<ContextType>;
  BridgeRuntime?: BridgeRuntimeResolvers<ContextType>;
  BridgeRuntimeAccess?: BridgeRuntimeAccessResolvers<ContextType>;
  Channel?: ChannelResolvers<ContextType>;
  ChannelGroup?: ChannelGroupResolvers<ContextType>;
  ChannelMember?: ChannelMemberResolvers<ContextType>;
  Chat?: ChatResolvers<ContextType>;
  ChatMember?: ChatMemberResolvers<ContextType>;
  CodexCredentialStatus?: CodexCredentialStatusResolvers<ContextType>;
  CollapsedSessionEvents?: CollapsedSessionEventsResolvers<ContextType>;
  ConnectionsBridge?: ConnectionsBridgeResolvers<ContextType>;
  ConnectionsRepoEntry?: ConnectionsRepoEntryResolvers<ContextType>;
  DateTime?: GraphQLScalarType;
  DesignElementStyleEditResult?: DesignElementStyleEditResultResolvers<ContextType>;
  DesignElementStyleSource?: DesignElementStyleSourceResolvers<ContextType>;
  DesignElementStyles?: DesignElementStylesResolvers<ContextType>;
  DesignElementTextEditResult?: DesignElementTextEditResultResolvers<ContextType>;
  DesignElementTextSource?: DesignElementTextSourceResolvers<ContextType>;
  DesignSystem?: DesignSystemResolvers<ContextType>;
  DesignSystemCommitArtifact?: DesignSystemCommitArtifactResolvers<ContextType>;
  DesignSystemCommitArtifactConnection?: DesignSystemCommitArtifactConnectionResolvers<ContextType>;
  DesignSystemCommitArtifactEdge?: DesignSystemCommitArtifactEdgeResolvers<ContextType>;
  DesignSystemVersion?: DesignSystemVersionResolvers<ContextType>;
  EndpointTrafficEntry?: EndpointTrafficEntryResolvers<ContextType>;
  Event?: EventResolvers<ContextType>;
  HiddenSessionTab?: HiddenSessionTabResolvers<ContextType>;
  InboxItem?: InboxItemResolvers<ContextType>;
  IntegrationConnection?: IntegrationConnectionResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  LinkedCheckoutActionResult?: LinkedCheckoutActionResultResolvers<ContextType>;
  LinkedCheckoutChangedFile?: LinkedCheckoutChangedFileResolvers<ContextType>;
  LinkedCheckoutStatus?: LinkedCheckoutStatusResolvers<ContextType>;
  ManualElementEditResult?: ManualElementEditResultResolvers<ContextType>;
  Message?: MessageResolvers<ContextType>;
  MessageSearchHit?: MessageSearchHitResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  NangoConnectSession?: NangoConnectSessionResolvers<ContextType>;
  Notification?: NotificationResolvers<ContextType>;
  OrgMember?: OrgMemberResolvers<ContextType>;
  OrgSecret?: OrgSecretResolvers<ContextType>;
  Organization?: OrganizationResolvers<ContextType>;
  Participant?: ParticipantResolvers<ContextType>;
  PortEndpoint?: PortEndpointResolvers<ContextType>;
  Project?: ProjectResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  QueuedMessage?: QueuedMessageResolvers<ContextType>;
  Repo?: RepoResolvers<ContextType>;
  RepoApplicationConfig?: RepoApplicationConfigResolvers<ContextType>;
  RepoApplicationDefinition?: RepoApplicationDefinitionResolvers<ContextType>;
  RepoEnvVar?: RepoEnvVarResolvers<ContextType>;
  RepoPortDefinition?: RepoPortDefinitionResolvers<ContextType>;
  RepoProcessDefinition?: RepoProcessDefinitionResolvers<ContextType>;
  RepoRunScript?: RepoRunScriptResolvers<ContextType>;
  RepoSetupScript?: RepoSetupScriptResolvers<ContextType>;
  RepoWorktree?: RepoWorktreeResolvers<ContextType>;
  Review?: ReviewResolvers<ContextType>;
  ReviewAnchor?: ReviewAnchorResolvers<ContextType>;
  ReviewCodeExcerpt?: ReviewCodeExcerptResolvers<ContextType>;
  ReviewComment?: ReviewCommentResolvers<ContextType>;
  ReviewDelivery?: ReviewDeliveryResolvers<ContextType>;
  ReviewDiffFile?: ReviewDiffFileResolvers<ContextType>;
  ReviewFile?: ReviewFileResolvers<ContextType>;
  ReviewGuide?: ReviewGuideResolvers<ContextType>;
  ReviewGuideReference?: ReviewGuideReferenceResolvers<ContextType>;
  ReviewInquiry?: ReviewInquiryResolvers<ContextType>;
  ReviewSnapshot?: ReviewSnapshotResolvers<ContextType>;
  ReviewThread?: ReviewThreadResolvers<ContextType>;
  Session?: SessionResolvers<ContextType>;
  SessionApplicationLogEntry?: SessionApplicationLogEntryResolvers<ContextType>;
  SessionApplicationProcess?: SessionApplicationProcessResolvers<ContextType>;
  SessionApplicationState?: SessionApplicationStateResolvers<ContextType>;
  SessionConnection?: SessionConnectionResolvers<ContextType>;
  SessionEndpoint?: SessionEndpointResolvers<ContextType>;
  SessionEndpointPreview?: SessionEndpointPreviewResolvers<ContextType>;
  SessionEndpoints?: SessionEndpointsResolvers<ContextType>;
  SessionGroup?: SessionGroupResolvers<ContextType>;
  SessionGroupDirectoryEntry?: SessionGroupDirectoryEntryResolvers<ContextType>;
  SessionGroupFileContentResult?: SessionGroupFileContentResultResolvers<ContextType>;
  SessionGroupFileTree?: SessionGroupFileTreeResolvers<ContextType>;
  SessionMessage?: SessionMessageResolvers<ContextType>;
  SessionPromptIndexItem?: SessionPromptIndexItemResolvers<ContextType>;
  SessionPullRequestStatus?: SessionPullRequestStatusResolvers<ContextType>;
  SessionRuntimeInstance?: SessionRuntimeInstanceResolvers<ContextType>;
  SessionSearchResults?: SessionSearchResultsResolvers<ContextType>;
  SessionSetupScriptRun?: SessionSetupScriptRunResolvers<ContextType>;
  SessionTimelineItem?: SessionTimelineItemResolvers<ContextType>;
  SessionTimelinePage?: SessionTimelinePageResolvers<ContextType>;
  SlashCommand?: SlashCommandResolvers<ContextType>;
  Subscription?: SubscriptionResolvers<ContextType>;
  SupportedAppIntegration?: SupportedAppIntegrationResolvers<ContextType>;
  SupportedIntegrationCapability?: SupportedIntegrationCapabilityResolvers<ContextType>;
  Terminal?: TerminalResolvers<ContextType>;
  TerminalCapture?: TerminalCaptureResolvers<ContextType>;
  TerminalEndpoint?: TerminalEndpointResolvers<ContextType>;
  ThreadSummary?: ThreadSummaryResolvers<ContextType>;
  Ticket?: TicketResolvers<ContextType>;
  TicketLink?: TicketLinkResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
  WorktreeChangesResult?: WorktreeChangesResultResolvers<ContextType>;
}>;
