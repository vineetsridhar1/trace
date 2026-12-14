/* eslint-disable */
import { JsonValue } from "../../json";
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never };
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

export type SessionGroupArtifactsQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupArtifactsQuery = {
  __typename?: "Query";
  artifacts: Array<{
    __typename?: "Artifact";
    id: string;
    organizationId: string;
    sessionId: string;
    type: string;
    key: string;
    bundleDigest: string;
    byteSize: number;
    createdAt: string;
    manifest: {
      __typename?: "ArtifactManifest";
      schemaVersion: number;
      files: Array<{
        __typename?: "ArtifactFile";
        path: string;
        mediaType: string;
        size: number;
        digest: string;
      }>;
    };
    session: { __typename?: "Session"; id: string; name: string; sessionGroupId?: string | null };
  }>;
};

export type AddChannelMemberMutationVariables = Exact<{
  input: AddChannelMemberInput;
}>;

export type AddChannelMemberMutation = {
  __typename?: "Mutation";
  addChannelMember: { __typename?: "Channel"; id: string };
};

export type SendChannelMessageMutationVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  html?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type SendChannelMessageMutation = {
  __typename?: "Mutation";
  sendChannelMessage: { __typename?: "Message"; id: string };
};

export type SessionGroupsQueryVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type SessionGroupsQuery = {
  __typename?: "Query";
  sessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    slug?: string | null;
    forkedFromSessionGroupId?: string | null;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    archivedAt?: string | null;
    setupStatus: SetupStatus;
    setupError?: string | null;
    createdAt: string;
    updatedAt: string;
    owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    channel?: { __typename?: "Channel"; id: string } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      name: string;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      tool: CodingTool;
      model?: string | null;
      reasoningEffort?: string | null;
      hosting: HostingMode;
      branch?: string | null;
      workdir?: string | null;
      prUrl?: string | null;
      worktreeDeleted: boolean;
      sessionGroupId?: string | null;
      lastUserMessageAt?: string | null;
      lastMessageAt?: string | null;
      inputTokens: number;
      outputTokens: number;
      cacheReadTokens: number;
      cacheCreationTokens: number;
      createdAt: string;
      updatedAt: string;
      connection?: {
        __typename?: "SessionConnection";
        state: SessionConnectionState;
        runtimeInstanceId?: string | null;
        runtimeLabel?: string | null;
        lastError?: string | null;
        retryCount: number;
        canRetry: boolean;
        canMove: boolean;
        autoRetryable?: boolean | null;
      } | null;
      createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
      repo?: { __typename?: "Repo"; id: string; name: string; remoteUrl?: string | null } | null;
      channel?: { __typename?: "Channel"; id: string } | null;
    }>;
  }>;
};

export type FilteredSessionGroupsQueryVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
  status?: InputMaybe<SessionGroupStatus>;
}>;

export type FilteredSessionGroupsQuery = {
  __typename?: "Query";
  sessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    forkedFromSessionGroupId?: string | null;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    archivedAt?: string | null;
    setupStatus: SetupStatus;
    setupError?: string | null;
    createdAt: string;
    updatedAt: string;
    owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    channel?: { __typename?: "Channel"; id: string } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      name: string;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      tool: CodingTool;
      model?: string | null;
      reasoningEffort?: string | null;
      hosting: HostingMode;
      branch?: string | null;
      workdir?: string | null;
      prUrl?: string | null;
      worktreeDeleted: boolean;
      sessionGroupId?: string | null;
      lastUserMessageAt?: string | null;
      lastMessageAt?: string | null;
      inputTokens: number;
      outputTokens: number;
      cacheReadTokens: number;
      cacheCreationTokens: number;
      createdAt: string;
      updatedAt: string;
      connection?: {
        __typename?: "SessionConnection";
        state: SessionConnectionState;
        runtimeInstanceId?: string | null;
        runtimeLabel?: string | null;
        lastError?: string | null;
        retryCount: number;
        canRetry: boolean;
        canMove: boolean;
        autoRetryable?: boolean | null;
      } | null;
      createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
      repo?: { __typename?: "Repo"; id: string; name: string; remoteUrl?: string | null } | null;
      channel?: { __typename?: "Channel"; id: string } | null;
    }>;
  }>;
};

export type ChannelMembersQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ChannelMembersQuery = {
  __typename?: "Query";
  channel?: {
    __typename?: "Channel";
    id: string;
    members: Array<{
      __typename?: "ChannelMember";
      user: {
        __typename?: "User";
        id: string;
        name: string;
        email: string;
        avatarUrl?: string | null;
      };
    }>;
  } | null;
};

export type AddChatMemberMutationVariables = Exact<{
  input: AddChatMemberInput;
}>;

export type AddChatMemberMutation = {
  __typename?: "Mutation";
  addChatMember: { __typename?: "Chat"; id: string };
};

export type SendChatMessageMutationVariables = Exact<{
  chatId: Scalars["ID"]["input"];
  html?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["ID"]["input"]>;
  clientMutationId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type SendChatMessageMutation = {
  __typename?: "Mutation";
  sendChatMessage: { __typename?: "Message"; id: string };
};

export type RenameChatMutationVariables = Exact<{
  chatId: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
}>;

export type RenameChatMutation = {
  __typename?: "Mutation";
  renameChat: { __typename?: "Chat"; id: string; name?: string | null };
};

export type ThreadRepliesQueryVariables = Exact<{
  rootMessageId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ThreadRepliesQuery = {
  __typename?: "Query";
  threadReplies: Array<{
    __typename?: "Message";
    id: string;
    chatId?: string | null;
    channelId?: string | null;
    text: string;
    html?: string | null;
    mentions?: JsonValue | null;
    parentMessageId?: string | null;
    replyCount: number;
    latestReplyAt?: string | null;
    createdAt: string;
    updatedAt: string;
    editedAt?: string | null;
    deletedAt?: string | null;
    threadRepliers: Array<{
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    }>;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type DesignCreationOptionsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type DesignCreationOptionsQuery = {
  __typename?: "Query";
  repos: Array<{
    __typename?: "Repo";
    id: string;
    name: string;
    remoteUrl?: string | null;
    provider: RepoProvider;
  }>;
  agentEnvironments: Array<{
    __typename?: "AgentEnvironment";
    id: string;
    name: string;
    adapterType: AgentEnvironmentAdapterType;
    enabled: boolean;
    isDefault: boolean;
  }>;
};

export type CreateDesignSystemMutationVariables = Exact<{
  input: CreateDesignSystemInput;
}>;

export type CreateDesignSystemMutation = {
  __typename?: "Mutation";
  createDesignSystem: { __typename?: "DesignSystem"; id: string; authoringSessionGroupId: string };
};

export type HomeComposerDesignsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type HomeComposerDesignsQuery = {
  __typename?: "Query";
  designSessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    kind: SessionGroupKind;
    archivedAt?: string | null;
    designPreviewCommitSha?: string | null;
  }>;
};

export type HomeComposerDesignSystemsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type HomeComposerDesignSystemsQuery = {
  __typename?: "Query";
  designSystems: Array<{
    __typename?: "DesignSystem";
    id: string;
    name: string;
    status: DesignSystemStatus;
    archivedAt?: string | null;
    activeVersionId?: string | null;
    activeVersion?: { __typename?: "DesignSystemVersion"; id: string; version: number } | null;
    sourceRepo?: { __typename?: "Repo"; id: string; name: string } | null;
  }>;
};

export type HomeCreationsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type HomeCreationsQuery = {
  __typename?: "Query";
  appSessionGroups: Array<
    { __typename?: "SessionGroup" } & {
      " $fragmentRefs"?: { BaseCreationGroupFragment: BaseCreationGroupFragment };
    }
  >;
};

export type BaseCreationGroupFragment = {
  __typename?: "SessionGroup";
  id: string;
  name: string;
  slug?: string | null;
  kind: SessionGroupKind;
  status: SessionGroupStatus;
  visibility: SessionGroupVisibility;
  archivedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
  connection?: { __typename?: "SessionConnection"; state: SessionConnectionState } | null;
  sessions: Array<{
    __typename?: "Session";
    id: string;
    sessionGroupId?: string | null;
    createdById: string;
    agentStatus: AgentStatus;
    sessionStatus: SessionStatus;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    lastMessageAt?: string | null;
    lastUserMessageAt?: string | null;
    updatedAt: string;
    createdAt: string;
  }>;
} & { " $fragmentName"?: "BaseCreationGroupFragment" };

export type HomeDesignsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type HomeDesignsQuery = {
  __typename?: "Query";
  designSessionGroups: Array<
    { __typename?: "SessionGroup" } & {
      " $fragmentRefs"?: { DesignCreationGroupFragment: DesignCreationGroupFragment };
    }
  >;
};

export type DesignCreationGroupFragment = {
  __typename?: "SessionGroup";
  id: string;
  name: string;
  slug?: string | null;
  kind: SessionGroupKind;
  status: SessionGroupStatus;
  visibility: SessionGroupVisibility;
  archivedAt?: string | null;
  designPreviewUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
  connection?: { __typename?: "SessionConnection"; state: SessionConnectionState } | null;
  sessions: Array<{
    __typename?: "Session";
    id: string;
    sessionGroupId?: string | null;
    createdById: string;
    agentStatus: AgentStatus;
    sessionStatus: SessionStatus;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    lastMessageAt?: string | null;
    lastUserMessageAt?: string | null;
    updatedAt: string;
    createdAt: string;
  }>;
} & { " $fragmentName"?: "DesignCreationGroupFragment" };

export type CreateReviewThreadMutationVariables = Exact<{
  input: CreateReviewThreadInput;
}>;

export type CreateReviewThreadMutation = {
  __typename?: "Mutation";
  createReviewThread: { __typename?: "ReviewThread"; id: string };
};

export type EnqueueReviewInquiryMutationVariables = Exact<{
  input: EnqueueReviewInquiryInput;
}>;

export type EnqueueReviewInquiryMutation = {
  __typename?: "Mutation";
  enqueueReviewInquiry: { __typename?: "ReviewInquiry"; id: string };
};

export type ReviewDiffFileQueryVariables = Exact<{
  snapshotId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
}>;

export type ReviewDiffFileQuery = {
  __typename?: "Query";
  reviewDiffFile: {
    __typename?: "ReviewDiffFile";
    snapshotId: string;
    path: string;
    status: string;
    additions: number;
    deletions: number;
    patch: string;
    truncated: boolean;
  };
};

export type ReviewHiddenDiffLinesQueryVariables = Exact<{
  snapshotId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
  startLine: Scalars["Int"]["input"];
  endLine: Scalars["Int"]["input"];
}>;

export type ReviewHiddenDiffLinesQuery = {
  __typename?: "Query";
  reviewCodeExcerpt: {
    __typename?: "ReviewCodeExcerpt";
    startLine: number;
    endLine: number;
    content: string;
  };
};

export type CreateReviewGuideThreadMutationVariables = Exact<{
  input: CreateReviewThreadInput;
}>;

export type CreateReviewGuideThreadMutation = {
  __typename?: "Mutation";
  createReviewThread: { __typename?: "ReviewThread"; id: string };
};

export type EnqueueGuideInquiryMutationVariables = Exact<{
  input: EnqueueReviewInquiryInput;
}>;

export type EnqueueGuideInquiryMutation = {
  __typename?: "Mutation";
  enqueueReviewInquiry: {
    __typename?: "ReviewInquiry";
    id: string;
    state: ReviewInquiryState;
    position: number;
  };
};

export type ResolveReviewInquiryMutationVariables = Exact<{
  inquiryId: Scalars["ID"]["input"];
  resolved: Scalars["Boolean"]["input"];
}>;

export type ResolveReviewInquiryMutation = {
  __typename?: "Mutation";
  resolveReviewInquiry: { __typename?: "ReviewInquiry"; id: string };
};

export type EnqueueReviewFollowUpMutationVariables = Exact<{
  input: EnqueueReviewInquiryInput;
}>;

export type EnqueueReviewFollowUpMutation = {
  __typename?: "Mutation";
  enqueueReviewInquiry: { __typename?: "ReviewInquiry"; id: string };
};

export type SubmitReviewMutationVariables = Exact<{
  input: SubmitReviewInput;
}>;

export type SubmitReviewMutation = {
  __typename?: "Mutation";
  submitReviewToProvider: {
    __typename?: "ReviewDelivery";
    id: string;
    status: string;
    error?: string | null;
    providerReviewId?: string | null;
  };
};

export type RefreshReviewSnapshotMutationVariables = Exact<{
  reviewId: Scalars["ID"]["input"];
}>;

export type RefreshReviewSnapshotMutation = {
  __typename?: "Mutation";
  refreshReviewSnapshot: { __typename?: "Review"; id: string };
};

export type ResolveReviewThreadMutationVariables = Exact<{
  threadId: Scalars["ID"]["input"];
  resolved: Scalars["Boolean"]["input"];
}>;

export type ResolveReviewThreadMutation = {
  __typename?: "Mutation";
  resolveReviewThread: { __typename?: "ReviewThread"; id: string };
};

export type ReplyToReviewThreadMutationVariables = Exact<{
  threadId: Scalars["ID"]["input"];
  body: Scalars["String"]["input"];
}>;

export type ReplyToReviewThreadMutation = {
  __typename?: "Mutation";
  replyToReviewThread: { __typename?: "ReviewComment"; id: string };
};

export type GenerateReviewGuideMutationVariables = Exact<{
  input: EnqueueReviewInquiryInput;
}>;

export type GenerateReviewGuideMutation = {
  __typename?: "Mutation";
  enqueueReviewInquiry: { __typename?: "ReviewInquiry"; id: string };
};

export type GuideCodeExcerptQueryVariables = Exact<{
  snapshotId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
  startLine: Scalars["Int"]["input"];
  endLine: Scalars["Int"]["input"];
}>;

export type GuideCodeExcerptQuery = {
  __typename?: "Query";
  reviewCodeExcerpt: {
    __typename?: "ReviewCodeExcerpt";
    snapshotId: string;
    path: string;
    startLine: number;
    endLine: number;
    content: string;
    addedLines: Array<number>;
  };
};

export type ReviewWorkspaceFieldsFragment = {
  __typename?: "Review";
  id: string;
  organizationId: string;
  repositoryId: string;
  channelId?: string | null;
  sourceSessionGroupId?: string | null;
  attachedSessionId: string;
  provider: RepoProvider;
  remotePullRequestId: string;
  pullRequestNumber: number;
  pullRequestUrl: string;
  title: string;
  description: string;
  status: ReviewStatus;
  currentSnapshotId?: string | null;
  createdAt: string;
  updatedAt: string;
  repository: { __typename?: "Repo"; id: string; name: string; remoteUrl?: string | null };
  currentSnapshot?: {
    __typename?: "ReviewSnapshot";
    id: string;
    reviewId: string;
    baseSha: string;
    headSha: string;
    status: ReviewSnapshotStatus;
    patchChecksum: string;
    patchByteLength: number;
    diffFormatVersion: number;
    providerMetadata: JsonValue;
    createdById: string;
    createdAt: string;
    files: Array<{
      __typename?: "ReviewFile";
      path: string;
      previousPath?: string | null;
      status: string;
      additions: number;
      deletions: number;
      patchAvailable: boolean;
      viewed: boolean;
      commentCount: number;
    }>;
  } | null;
  snapshots: Array<{
    __typename?: "ReviewSnapshot";
    id: string;
    reviewId: string;
    baseSha: string;
    headSha: string;
    status: ReviewSnapshotStatus;
    patchChecksum: string;
    patchByteLength: number;
    diffFormatVersion: number;
    providerMetadata: JsonValue;
    createdById: string;
    createdAt: string;
    files: Array<{
      __typename?: "ReviewFile";
      path: string;
      previousPath?: string | null;
      status: string;
      additions: number;
      deletions: number;
      patchAvailable: boolean;
      viewed: boolean;
      commentCount: number;
    }>;
  }>;
  threads: Array<{
    __typename?: "ReviewThread";
    id: string;
    reviewId: string;
    originSnapshotId: string;
    authorId: string;
    scope: ReviewThreadScope;
    guideChapterId?: string | null;
    resolvedAt?: string | null;
    resolvedById?: string | null;
    deliveryStatus: ReviewDeliveryStatus;
    providerReviewId?: string | null;
    providerCommentId?: string | null;
    deliveredAt?: string | null;
    deliveryError?: string | null;
    createdAt: string;
    updatedAt: string;
    author: {
      __typename?: "User";
      id: string;
      name: string;
      email: string;
      avatarUrl?: string | null;
    };
    anchor?: {
      __typename?: "ReviewAnchor";
      snapshotId: string;
      filePath: string;
      side: ReviewDiffSide;
      startLine: number;
      endLine: number;
      originalLine?: number | null;
      selectedText: string;
      context: string;
      hunkId?: string | null;
      baseBlobId?: string | null;
      headBlobId?: string | null;
      status: ReviewAnchorStatus;
    } | null;
    comments: Array<{
      __typename?: "ReviewComment";
      id: string;
      threadId: string;
      authorId: string;
      body: string;
      editedAt?: string | null;
      deletedAt?: string | null;
      providerCommentId?: string | null;
      createdAt: string;
      updatedAt: string;
      author: {
        __typename?: "User";
        id: string;
        name: string;
        email: string;
        avatarUrl?: string | null;
      };
    }>;
  }>;
  inquiries: Array<{
    __typename?: "ReviewInquiry";
    id: string;
    reviewId: string;
    snapshotId: string;
    sessionId: string;
    sourceKind: ReviewInquirySourceKind;
    question: string;
    anchor?: JsonValue | null;
    context: JsonValue;
    sessionMessageId?: string | null;
    responseMessageId?: string | null;
    position: number;
    state: ReviewInquiryState;
    error?: string | null;
    structuredResult?: JsonValue | null;
    createdAt: string;
    startedAt?: string | null;
    completedAt?: string | null;
    resolvedAt?: string | null;
    resolvedById?: string | null;
    responseMessage?: {
      __typename?: "SessionMessage";
      id: string;
      sessionId: string;
      role: SessionMessageRole;
      text: string;
      content: JsonValue;
      attachments?: JsonValue | null;
      sourceEventId: string;
      createdAt: string;
    } | null;
  }>;
  guides: Array<{
    __typename?: "ReviewGuide";
    id: string;
    reviewId: string;
    snapshotId: string;
    generationInquiryId: string;
    status: ReviewGuideStatus;
    title: string;
    intent: string;
    content: JsonValue;
    version: number;
    createdAt: string;
  }>;
} & { " $fragmentName"?: "ReviewWorkspaceFieldsFragment" };

export type ReviewWorkspaceQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ReviewWorkspaceQuery = {
  __typename?: "Query";
  review?:
    | ({ __typename?: "Review" } & {
        " $fragmentRefs"?: { ReviewWorkspaceFieldsFragment: ReviewWorkspaceFieldsFragment };
      })
    | null;
};

export type ReviewForSessionGroupQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type ReviewForSessionGroupQuery = {
  __typename?: "Query";
  reviewForSessionGroup?:
    | ({ __typename?: "Review" } & {
        " $fragmentRefs"?: { ReviewWorkspaceFieldsFragment: ReviewWorkspaceFieldsFragment };
      })
    | null;
};

export type SessionGroupBranchDiffQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupBranchDiffQuery = {
  __typename?: "Query";
  sessionGroupBranchDiff: Array<{
    __typename?: "BranchDiffFile";
    path: string;
    status: string;
    additions: number;
    deletions: number;
  }>;
};

export type SessionGroupWorktreeChangesQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupWorktreeChangesQuery = {
  __typename?: "Query";
  sessionGroupWorktreeChanges: {
    __typename?: "WorktreeChangesResult";
    totalCount: number;
    truncated: boolean;
    files: Array<{
      __typename?: "LinkedCheckoutChangedFile";
      path: string;
      status: string;
      additions: number;
      deletions: number;
      diff: string;
      truncated: boolean;
      originalContent: string;
      modifiedContent: string;
      contentTruncated: boolean;
    }>;
  };
};

export type RevertSessionGroupFileChangeMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
}>;

export type RevertSessionGroupFileChangeMutation = {
  __typename?: "Mutation";
  revertSessionGroupFileChange: boolean;
};

export type DesignPickerGroupsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type DesignPickerGroupsQuery = {
  __typename?: "Query";
  designSessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    slug?: string | null;
    kind: SessionGroupKind;
    archivedAt?: string | null;
    designPreviewUrl?: string | null;
  }>;
};

export type AttachDesignToSessionMutationVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
  designSessionGroupId: Scalars["ID"]["input"];
}>;

export type AttachDesignToSessionMutation = {
  __typename?: "Mutation";
  attachDesignToSession: { __typename?: "Event"; id: string };
};

export type SessionGroupFileAtRefQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
  ref: Scalars["String"]["input"];
}>;

export type SessionGroupFileAtRefQuery = { __typename?: "Query"; sessionGroupFileAtRef: string };

export type SessionGroupFileContentForDiffQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
}>;

export type SessionGroupFileContentForDiffQuery = {
  __typename?: "Query";
  sessionGroupFileContent: string;
};

export type SessionGroupFileContentQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
}>;

export type SessionGroupFileContentQuery = {
  __typename?: "Query";
  sessionGroupFileContentWithSource: {
    __typename?: "SessionGroupFileContentResult";
    content: string;
    ref: string;
    requestedRef: string;
    usedFallback: boolean;
  };
};

export type SaveSessionGroupFileMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
}>;

export type SaveSessionGroupFileMutation = {
  __typename?: "Mutation";
  saveSessionGroupFile: boolean;
};

export type CommitSessionGroupFileChangesMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  message?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type CommitSessionGroupFileChangesMutation = {
  __typename?: "Mutation";
  commitSessionGroupFileChanges: string;
};

export type SessionGroupWorktreeChangesForCommitButtonQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupWorktreeChangesForCommitButtonQuery = {
  __typename?: "Query";
  sessionGroupWorktreeChanges: { __typename?: "WorktreeChangesResult"; totalCount: number };
};

export type ApproveArtifactMutationVariables = Exact<{
  artifactId: Scalars["ID"]["input"];
  action: ArtifactApprovalAction;
  prompt: Scalars["String"]["input"];
}>;

export type ApproveArtifactMutation = {
  __typename?: "Mutation";
  approveArtifact: {
    __typename?: "ArtifactApprovalResult";
    implementationSession: {
      __typename?: "Session";
      id: string;
      sessionGroupId?: string | null;
      channel?: { __typename?: "Channel"; id: string } | null;
    };
  };
};

export type SessionDetailQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type SessionDetailQuery = {
  __typename?: "Query";
  session?: {
    __typename?: "Session";
    id: string;
    name: string;
    agentStatus: AgentStatus;
    sessionStatus: SessionStatus;
    tool: CodingTool;
    model?: string | null;
    reasoningEffort?: string | null;
    hosting: HostingMode;
    branch?: string | null;
    workdir?: string | null;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    lastUserMessageAt?: string | null;
    lastMessageAt?: string | null;
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheCreationTokens: number;
    sessionGroupId?: string | null;
    createdAt: string;
    updatedAt: string;
    repo?: { __typename?: "Repo"; id: string; name: string; remoteUrl?: string | null } | null;
    connection?: {
      __typename?: "SessionConnection";
      state: SessionConnectionState;
      runtimeInstanceId?: string | null;
      runtimeLabel?: string | null;
      lastError?: string | null;
      retryCount: number;
      canRetry: boolean;
      canMove: boolean;
      autoRetryable?: boolean | null;
    } | null;
    createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    sessionGroup?: {
      __typename?: "SessionGroup";
      id: string;
      name: string;
      branch?: string | null;
      prUrl?: string | null;
      workdir?: string | null;
      worktreeDeleted: boolean;
      designPreviewUrl?: string | null;
      createdAt: string;
      updatedAt: string;
      setupStatus: SetupStatus;
      setupError?: string | null;
      channel?: { __typename?: "Channel"; id: string } | null;
      repo?: {
        __typename?: "Repo";
        id: string;
        name: string;
        remoteUrl?: string | null;
        applicationConfig: {
          __typename?: "RepoApplicationConfig";
          setupScripts: Array<{
            __typename?: "RepoSetupScript";
            id: string;
            name: string;
            command: string;
            workingDirectory?: string | null;
            env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
          }>;
          applications: Array<{
            __typename?: "RepoApplicationDefinition";
            id: string;
            name: string;
            processes: Array<{
              __typename?: "RepoProcessDefinition";
              id: string;
              name: string;
              command: string;
              workingDirectory?: string | null;
              required: boolean;
              env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
              ports: Array<{
                __typename?: "RepoPortDefinition";
                id: string;
                label: string;
                port: number;
                protocol: string;
                defaultForwardingEnabled: boolean;
                healthPath?: string | null;
              }>;
            }>;
          }>;
        };
      } | null;
      connection?: {
        __typename?: "SessionConnection";
        state: SessionConnectionState;
        runtimeInstanceId?: string | null;
        runtimeLabel?: string | null;
        lastError?: string | null;
        retryCount: number;
        canRetry: boolean;
        canMove: boolean;
        autoRetryable?: boolean | null;
      } | null;
    } | null;
    channel?: { __typename?: "Channel"; id: string } | null;
    queuedMessages: Array<{
      __typename?: "QueuedMessage";
      id: string;
      sessionId: string;
      text: string;
      interactionMode?: string | null;
      position: number;
      createdAt: string;
      imageKeys: Array<string>;
    }>;
    artifacts: Array<{
      __typename?: "Artifact";
      id: string;
      organizationId: string;
      sessionId: string;
      type: string;
      key: string;
      bundleDigest: string;
      byteSize: number;
      createdAt: string;
      manifest: {
        __typename?: "ArtifactManifest";
        schemaVersion: number;
        files: Array<{
          __typename?: "ArtifactFile";
          path: string;
          mediaType: string;
          size: number;
          digest: string;
        }>;
      };
      createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    }>;
  } | null;
};

export type HiddenSessionTabsQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type HiddenSessionTabsQuery = {
  __typename?: "Query";
  hiddenSessionTabs: Array<{
    __typename?: "HiddenSessionTab";
    sessionId: string;
    hiddenAt: string;
  }>;
};

export type OpenReviewForPullRequestMutationVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
  pullRequestUrl: Scalars["String"]["input"];
}>;

export type OpenReviewForPullRequestMutation = {
  __typename?: "Mutation";
  openReviewForPullRequest: { __typename?: "Review"; id: string };
};

export type SessionGroupDetailQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type SessionGroupDetailQuery = {
  __typename?: "Query";
  sessionGroup?: {
    __typename?: "SessionGroup";
    id: string;
    name: string;
    kind: SessionGroupKind;
    slug?: string | null;
    forkedFromSessionGroupId?: string | null;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    designSystemVersionId?: string | null;
    archivedAt?: string | null;
    branch?: string | null;
    prUrl?: string | null;
    workdir?: string | null;
    worktreeDeleted: boolean;
    worktreeAdopted: boolean;
    designPreviewUrl?: string | null;
    pdfExportStatus?: string | null;
    pdfExportCommitSha?: string | null;
    pdfExportCapturedAt?: string | null;
    pdfExportError?: string | null;
    pdfPageWidth: number;
    pdfPageHeight: number;
    pdfPageUnit: string;
    pdfFormatVersion: number;
    animationPreviewUrl?: string | null;
    animationPreviewStatus?: string | null;
    animationPreviewCommitSha?: string | null;
    animationPreviewCapturedAt?: string | null;
    animationPreviewError?: string | null;
    setupStatus: SetupStatus;
    setupError?: string | null;
    createdAt: string;
    updatedAt: string;
    owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    repo?: {
      __typename?: "Repo";
      id: string;
      name: string;
      remoteUrl?: string | null;
      defaultBranch: string;
    } | null;
    connection?: {
      __typename?: "SessionConnection";
      state: SessionConnectionState;
      runtimeInstanceId?: string | null;
      runtimeLabel?: string | null;
      lastError?: string | null;
      retryCount: number;
      canRetry: boolean;
      canMove: boolean;
      autoRetryable?: boolean | null;
    } | null;
    channel?: { __typename?: "Channel"; id: string } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      name: string;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      tool: CodingTool;
      model?: string | null;
      reasoningEffort?: string | null;
      hosting: HostingMode;
      branch?: string | null;
      workdir?: string | null;
      worktreeDeleted: boolean;
      sessionGroupId?: string | null;
      lastUserMessageAt?: string | null;
      lastMessageAt?: string | null;
      inputTokens: number;
      outputTokens: number;
      cacheReadTokens: number;
      cacheCreationTokens: number;
      createdAt: string;
      updatedAt: string;
      connection?: {
        __typename?: "SessionConnection";
        state: SessionConnectionState;
        runtimeInstanceId?: string | null;
        runtimeLabel?: string | null;
        lastError?: string | null;
        retryCount: number;
        canRetry: boolean;
        canMove: boolean;
        autoRetryable?: boolean | null;
      } | null;
      createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
      repo?: { __typename?: "Repo"; id: string; name: string; remoteUrl?: string | null } | null;
      channel?: { __typename?: "Channel"; id: string } | null;
    }>;
  } | null;
};

export type DesignComposerOptionsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type DesignComposerOptionsQuery = {
  __typename?: "Query";
  designSystems: Array<{
    __typename?: "DesignSystem";
    id: string;
    name: string;
    status: DesignSystemStatus;
    archivedAt?: string | null;
    commitArtifactStatus?: DesignSystemCommitArtifactStatus | null;
    publishStatus: DesignSystemPublishStatus;
    activeVersionId?: string | null;
    latestCommitArtifact?: {
      __typename?: "DesignSystemCommitArtifact";
      id: string;
      status: DesignSystemCommitArtifactStatus;
      packageValid?: boolean | null;
      validationSummary?: JsonValue | null;
    } | null;
    activeVersion?: { __typename?: "DesignSystemVersion"; id: string; version: number } | null;
    sourceRepo?: { __typename?: "Repo"; id: string; name: string } | null;
  }>;
};

export type SessionEndpointTrafficEndpointsQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionEndpointTrafficEndpointsQuery = {
  __typename?: "Query";
  sessionEndpoints: Array<{
    __typename?: "SessionEndpoint";
    id: string;
    key: string;
    url: string;
    sessionGroupId: string;
    appConfigId?: string | null;
    processConfigId?: string | null;
    portConfigId?: string | null;
    label: string;
    targetPort: number;
    status: SessionEndpointStatus;
    accessMode: SessionEndpointAccessMode;
    trafficCaptureMode: EndpointTrafficCaptureMode;
    enabledAt?: string | null;
    disabledAt?: string | null;
    revokedAt?: string | null;
  }>;
};

export type EndpointTrafficTabQueryVariables = Exact<{
  endpointId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type EndpointTrafficTabQuery = {
  __typename?: "Query";
  endpointTraffic: Array<{
    __typename?: "EndpointTrafficEntry";
    id: string;
    endpointId: string;
    startedAt: string;
    durationMs?: number | null;
    requestMethod: string;
    requestPath: string;
    responseStatus?: number | null;
    error?: string | null;
  }>;
};

export type ClearEndpointTrafficTabMutationVariables = Exact<{
  endpointId: Scalars["ID"]["input"];
}>;

export type ClearEndpointTrafficTabMutation = {
  __typename?: "Mutation";
  clearEndpointTraffic: boolean;
};

export type SessionApplicationsStateQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionApplicationsStateQuery = {
  __typename?: "Query";
  sessionGroup?: {
    __typename?: "SessionGroup";
    id: string;
    repo?: {
      __typename?: "Repo";
      id: string;
      applicationConfig: {
        __typename?: "RepoApplicationConfig";
        setupScripts: Array<{
          __typename?: "RepoSetupScript";
          id: string;
          name: string;
          command: string;
          workingDirectory?: string | null;
          env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
        }>;
        runScripts: Array<{
          __typename?: "RepoRunScript";
          id: string;
          name: string;
          command: string;
        }>;
        applications: Array<{
          __typename?: "RepoApplicationDefinition";
          id: string;
          name: string;
          processes: Array<{
            __typename?: "RepoProcessDefinition";
            id: string;
            name: string;
            command: string;
            workingDirectory?: string | null;
            required: boolean;
            env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
            ports: Array<{
              __typename?: "RepoPortDefinition";
              id: string;
              label: string;
              port: number;
              protocol: string;
              defaultForwardingEnabled: boolean;
              healthPath?: string | null;
            }>;
          }>;
        }>;
      };
    } | null;
  } | null;
  sessionApplicationProcesses: Array<{
    __typename?: "SessionApplicationProcess";
    id: string;
    sessionGroupId: string;
    appConfigId: string;
    processConfigId: string;
    label: string;
    status: ApplicationProcessStatus;
    runtimeInstanceId?: string | null;
    startedAt?: string | null;
    stoppedAt?: string | null;
    exitCode?: number | null;
    lastError?: string | null;
  }>;
  sessionSetupScriptRuns: Array<{
    __typename?: "SessionSetupScriptRun";
    id: string;
    sessionGroupId: string;
    scriptConfigId: string;
    label: string;
    command: string;
    workingDirectory: string;
    status: SetupScriptRunStatus;
    exitCode?: number | null;
    outputPreview?: string | null;
    outputTruncated: boolean;
    lastError?: string | null;
    startedAt: string;
    completedAt?: string | null;
  }>;
  sessionEndpoints: Array<{
    __typename?: "SessionEndpoint";
    id: string;
    key: string;
    url: string;
    sessionGroupId: string;
    appConfigId?: string | null;
    processConfigId?: string | null;
    portConfigId?: string | null;
    label: string;
    targetPort: number;
    status: SessionEndpointStatus;
    accessMode: SessionEndpointAccessMode;
    trafficCaptureMode: EndpointTrafficCaptureMode;
    enabledAt?: string | null;
    disabledAt?: string | null;
    revokedAt?: string | null;
  }>;
  appDeployments: Array<{
    __typename?: "AppDeployment";
    id: string;
    sessionGroupId: string;
    repoId: string;
    commitSha: string;
    status: AppDeploymentStatus;
    target: string;
    spec: JsonValue;
    appSlug: string;
    externalJobId?: string | null;
    imageDigest?: string | null;
    staticPrefix?: string | null;
    serviceName?: string | null;
    url?: string | null;
    errorMessage?: string | null;
    queuedAt: string;
    startedAt?: string | null;
    completedAt?: string | null;
    createdAt: string;
    updatedAt: string;
  }>;
};

export type SessionApplicationProcessLogsQueryVariables = Exact<{
  processId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type SessionApplicationProcessLogsQuery = {
  __typename?: "Query";
  sessionApplicationLogs: Array<{
    __typename?: "SessionApplicationLogEntry";
    id: string;
    processId: string;
    stream: string;
    data: string;
    sequence: number;
    timestamp: string;
  }>;
};

export type RunSessionGroupSetupScriptMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  scriptId: Scalars["ID"]["input"];
}>;

export type RunSessionGroupSetupScriptMutation = {
  __typename?: "Mutation";
  runSessionGroupSetupScript: boolean;
};

export type StartSessionProcessMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  appConfigId: Scalars["ID"]["input"];
  processConfigId: Scalars["ID"]["input"];
}>;

export type StartSessionProcessMutation = {
  __typename?: "Mutation";
  startSessionProcess: { __typename?: "SessionApplicationProcess"; id: string };
};

export type StopSessionProcessMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  appConfigId: Scalars["ID"]["input"];
  processConfigId: Scalars["ID"]["input"];
}>;

export type StopSessionProcessMutation = {
  __typename?: "Mutation";
  stopSessionProcess: { __typename?: "SessionApplicationProcess"; id: string };
};

export type EnableSessionEndpointForwardingMutationVariables = Exact<{
  endpointId: Scalars["ID"]["input"];
  accessMode: SessionEndpointAccessMode;
}>;

export type EnableSessionEndpointForwardingMutation = {
  __typename?: "Mutation";
  enableSessionEndpointForwarding: { __typename?: "SessionEndpoint"; id: string };
};

export type DisableSessionEndpointForwardingMutationVariables = Exact<{
  endpointId: Scalars["ID"]["input"];
}>;

export type DisableSessionEndpointForwardingMutation = {
  __typename?: "Mutation";
  disableSessionEndpointForwarding: { __typename?: "SessionEndpoint"; id: string };
};

export type CreateSessionEndpointPreviewMutationVariables = Exact<{
  endpointId: Scalars["ID"]["input"];
}>;

export type CreateSessionEndpointPreviewMutation = {
  __typename?: "Mutation";
  createSessionEndpointPreview: {
    __typename?: "SessionEndpointPreview";
    url: string;
    expiresAt: string;
  };
};

export type AppIntegrationsQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type AppIntegrationsQuery = {
  __typename?: "Query";
  supportedAppIntegrations: Array<{
    __typename?: "SupportedAppIntegration";
    id: string;
    name: string;
    provider: string;
    providerConfigKey: string;
    description: string;
    capabilities: Array<{
      __typename?: "SupportedIntegrationCapability";
      id: string;
      name: string;
      description: string;
      allowedMethods: Array<string>;
      allowedPathPrefixes: Array<string>;
    }>;
  }>;
  integrationConnections: Array<{
    __typename?: "IntegrationConnection";
    id: string;
    ownerUserId: string;
    provider: string;
    providerConfigKey: string;
    displayName: string;
    kind: IntegrationConnectionKind;
    status: IntegrationConnectionStatus;
    lastError?: string | null;
    createdAt: string;
    updatedAt: string;
  }>;
  appIntegrationBindings: Array<{
    __typename?: "AppIntegrationBinding";
    id: string;
    integrationId?: string | null;
    sessionGroupId: string;
    label: string;
    provider: string;
    providerConfigKey: string;
    executionIdentity: IntegrationExecutionIdentity;
    sharedConnectionId?: string | null;
    allowedMethods: Array<string>;
    allowedPathPrefixes: Array<string>;
    createdAt: string;
    updatedAt: string;
  }>;
};

export type UpsertAppIntegrationBindingMutationVariables = Exact<{
  input: UpsertAppIntegrationBindingInput;
}>;

export type UpsertAppIntegrationBindingMutation = {
  __typename?: "Mutation";
  upsertAppIntegrationBinding: {
    __typename?: "AppIntegrationBinding";
    id: string;
    integrationId?: string | null;
    sessionGroupId: string;
    label: string;
    provider: string;
    providerConfigKey: string;
    executionIdentity: IntegrationExecutionIdentity;
    sharedConnectionId?: string | null;
    allowedMethods: Array<string>;
    allowedPathPrefixes: Array<string>;
    createdAt: string;
    updatedAt: string;
  };
};

export type DeleteAppIntegrationBindingMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteAppIntegrationBindingMutation = {
  __typename?: "Mutation";
  deleteAppIntegrationBinding: boolean;
};

export type UpdatePdfFormatMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  width: Scalars["Float"]["input"];
  height: Scalars["Float"]["input"];
  unit: Scalars["String"]["input"];
}>;

export type UpdatePdfFormatMutation = { __typename?: "Mutation"; updatePdfSessionFormat: boolean };

export type RequestPdfExportMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type RequestPdfExportMutation = {
  __typename?: "Mutation";
  requestPdfSessionExport: boolean;
};

export type PdfSessionDownloadUrlQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type PdfSessionDownloadUrlQuery = {
  __typename?: "Query";
  pdfSessionDownloadUrl?: string | null;
};

export type AppPreviewStateQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  includePdf: Scalars["Boolean"]["input"];
}>;

export type AppPreviewStateQuery = {
  __typename?: "Query";
  pdfSessionPreviewUrl?: string | null;
  pdfSessionDownloadUrl?: string | null;
  sessionEndpoints: Array<{
    __typename?: "SessionEndpoint";
    id: string;
    sessionGroupId: string;
    appConfigId?: string | null;
    processConfigId?: string | null;
    portConfigId?: string | null;
    label: string;
    targetPort: number;
    url: string;
    status: SessionEndpointStatus;
    accessMode: SessionEndpointAccessMode;
    trafficCaptureMode: EndpointTrafficCaptureMode;
    enabledAt?: string | null;
    disabledAt?: string | null;
    revokedAt?: string | null;
  }>;
  sessionApplicationProcesses: Array<{
    __typename?: "SessionApplicationProcess";
    id: string;
    sessionGroupId: string;
    appConfigId: string;
    processConfigId: string;
    label: string;
    status: ApplicationProcessStatus;
    runtimeInstanceId?: string | null;
    startedAt?: string | null;
    stoppedAt?: string | null;
    exitCode?: number | null;
    lastError?: string | null;
  }>;
  appDeployments: Array<{
    __typename?: "AppDeployment";
    id: string;
    status: AppDeploymentStatus;
    url?: string | null;
    updatedAt: string;
  }>;
  sessionGroup?: {
    __typename?: "SessionGroup";
    id: string;
    designPreviewUrl?: string | null;
  } | null;
};

export type SetApiTokenFromRecoveryCardMutationVariables = Exact<{
  input: SetApiTokenInput;
}>;

export type SetApiTokenFromRecoveryCardMutation = {
  __typename?: "Mutation";
  setApiToken: { __typename?: "ApiTokenStatus"; provider: ApiTokenProvider; isSet: boolean };
};

export type SetCodexCredentialFromRecoveryCardMutationVariables = Exact<{
  input: SetCodexCredentialInput;
}>;

export type SetCodexCredentialFromRecoveryCardMutation = {
  __typename?: "Mutation";
  setCodexCredential: {
    __typename?: "CodexCredentialStatus";
    method: CodexAuthMethod;
    updatedAt: string;
  };
};

export type SessionGroupFileTreeQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupFileTreeQuery = {
  __typename?: "Query";
  sessionGroupFileTree: {
    __typename?: "SessionGroupFileTree";
    paths: Array<string>;
    truncated: boolean;
  };
};

export type SessionGroupDirectoryEntriesQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  directoryPath: Scalars["String"]["input"];
  depth?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type SessionGroupDirectoryEntriesQuery = {
  __typename?: "Query";
  sessionGroupDirectoryEntries: Array<{
    __typename?: "SessionGroupDirectoryEntry";
    name: string;
    path: string;
    isDirectory: boolean;
  }>;
};

export type SessionGroupFilesQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
}>;

export type SessionGroupFilesQuery = { __typename?: "Query"; sessionGroupFiles: Array<string> };

export type HideSessionTabMutationVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
}>;

export type HideSessionTabMutation = {
  __typename?: "Mutation";
  hideSessionTab: { __typename?: "HiddenSessionTab"; sessionId: string; hiddenAt: string };
};

export type RestoreSessionTabMutationVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
}>;

export type RestoreSessionTabMutation = { __typename?: "Mutation"; restoreSessionTab: boolean };

export type MyApiTokensQueryVariables = Exact<{ [key: string]: never }>;

export type MyApiTokensQuery = {
  __typename?: "Query";
  myApiTokens: Array<{
    __typename?: "ApiTokenStatus";
    provider: ApiTokenProvider;
    isSet: boolean;
    updatedAt?: string | null;
  }>;
  myCodexCredential?: {
    __typename?: "CodexCredentialStatus";
    method: CodexAuthMethod;
    updatedAt: string;
  } | null;
};

export type SetApiTokenMutationVariables = Exact<{
  input: SetApiTokenInput;
}>;

export type SetApiTokenMutation = {
  __typename?: "Mutation";
  setApiToken: {
    __typename?: "ApiTokenStatus";
    provider: ApiTokenProvider;
    isSet: boolean;
    updatedAt?: string | null;
  };
};

export type DeleteApiTokenMutationVariables = Exact<{
  provider: ApiTokenProvider;
}>;

export type DeleteApiTokenMutation = { __typename?: "Mutation"; deleteApiToken: boolean };

export type SetCodexCredentialMutationVariables = Exact<{
  input: SetCodexCredentialInput;
}>;

export type SetCodexCredentialMutation = {
  __typename?: "Mutation";
  setCodexCredential: {
    __typename?: "CodexCredentialStatus";
    method: CodexAuthMethod;
    updatedAt: string;
  };
};

export type DeleteCodexCredentialMutationVariables = Exact<{ [key: string]: never }>;

export type DeleteCodexCredentialMutation = {
  __typename?: "Mutation";
  deleteCodexCredential: boolean;
};

export type AddOrgMemberMutationVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
  role?: InputMaybe<UserRole>;
}>;

export type AddOrgMemberMutation = {
  __typename?: "Mutation";
  addOrgMember: {
    __typename?: "OrgMember";
    role: UserRole;
    joinedAt: string;
    user: {
      __typename?: "User";
      id: string;
      name: string;
      email: string;
      avatarUrl?: string | null;
    };
  };
};

export type RemoveOrgMemberMutationVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
}>;

export type RemoveOrgMemberMutation = { __typename?: "Mutation"; removeOrgMember: boolean };

export type UpdateOrgMemberRoleMutationVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  userId: Scalars["ID"]["input"];
  role: UserRole;
}>;

export type UpdateOrgMemberRoleMutation = {
  __typename?: "Mutation";
  updateOrgMemberRole: {
    __typename?: "OrgMember";
    role: UserRole;
    user: { __typename?: "User"; id: string };
  };
};

export type SearchUsersQueryVariables = Exact<{
  query: Scalars["String"]["input"];
}>;

export type SearchUsersQuery = {
  __typename?: "Query";
  searchUsers: Array<{
    __typename?: "User";
    id: string;
    name: string;
    email: string;
    avatarUrl?: string | null;
  }>;
};

export type SettingsReposQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type SettingsReposQuery = {
  __typename?: "Query";
  repos: Array<{
    __typename?: "Repo";
    id: string;
    name: string;
    provider: RepoProvider;
    remoteUrl?: string | null;
    defaultBranch: string;
    webhookActive: boolean;
    applicationConfig: {
      __typename?: "RepoApplicationConfig";
      setupScripts: Array<{
        __typename?: "RepoSetupScript";
        id: string;
        name: string;
        command: string;
        workingDirectory?: string | null;
        env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
      }>;
      runScripts: Array<{
        __typename?: "RepoRunScript";
        id: string;
        name: string;
        command: string;
      }>;
      applications: Array<{
        __typename?: "RepoApplicationDefinition";
        id: string;
        name: string;
        processes: Array<{
          __typename?: "RepoProcessDefinition";
          id: string;
          name: string;
          command: string;
          workingDirectory?: string | null;
          required: boolean;
          env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
          ports: Array<{
            __typename?: "RepoPortDefinition";
            id: string;
            label: string;
            port: number;
            protocol: string;
            defaultForwardingEnabled: boolean;
            healthPath?: string | null;
          }>;
        }>;
      }>;
    };
  }>;
};

export type AgentEnvironmentsSettingsQueryVariables = Exact<{
  orgId: Scalars["ID"]["input"];
  organizationId: Scalars["ID"]["input"];
}>;

export type AgentEnvironmentsSettingsQuery = {
  __typename?: "Query";
  agentEnvironments: Array<{
    __typename?: "AgentEnvironment";
    id: string;
    orgId: string;
    name: string;
    adapterType: AgentEnvironmentAdapterType;
    config: JsonValue;
    enabled: boolean;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
  }>;
  repos: Array<{
    __typename?: "Repo";
    id: string;
    name: string;
    provider: RepoProvider;
    remoteUrl?: string | null;
    defaultBranch: string;
    webhookActive: boolean;
  }>;
  orgSecrets: Array<{
    __typename?: "OrgSecret";
    id: string;
    orgId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  }>;
  myBridgeRuntimes: Array<{
    __typename?: "BridgeRuntime";
    instanceId: string;
    label: string;
    hostingMode: HostingMode;
    connected: boolean;
    registeredRepoIds: Array<string>;
  }>;
};

export type OrgSecretsQueryVariables = Exact<{
  orgId: Scalars["ID"]["input"];
}>;

export type OrgSecretsQuery = {
  __typename?: "Query";
  orgSecrets: Array<{
    __typename?: "OrgSecret";
    id: string;
    orgId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  }>;
};

export type CreateAgentEnvironmentMutationVariables = Exact<{
  input: CreateAgentEnvironmentInput;
}>;

export type CreateAgentEnvironmentMutation = {
  __typename?: "Mutation";
  createAgentEnvironment: {
    __typename?: "AgentEnvironment";
    id: string;
    orgId: string;
    name: string;
    adapterType: AgentEnvironmentAdapterType;
    config: JsonValue;
    enabled: boolean;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
  };
};

export type UpdateAgentEnvironmentMutationVariables = Exact<{
  input: UpdateAgentEnvironmentInput;
}>;

export type UpdateAgentEnvironmentMutation = {
  __typename?: "Mutation";
  updateAgentEnvironment: {
    __typename?: "AgentEnvironment";
    id: string;
    orgId: string;
    name: string;
    adapterType: AgentEnvironmentAdapterType;
    config: JsonValue;
    enabled: boolean;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
  };
};

export type DeleteAgentEnvironmentMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteAgentEnvironmentMutation = {
  __typename?: "Mutation";
  deleteAgentEnvironment: boolean;
};

export type TestAgentEnvironmentMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type TestAgentEnvironmentMutation = {
  __typename?: "Mutation";
  testAgentEnvironment: {
    __typename?: "AgentEnvironmentTestResult";
    ok: boolean;
    message?: string | null;
  };
};

export type SetOrgSecretMutationVariables = Exact<{
  input: SetOrgSecretInput;
}>;

export type SetOrgSecretMutation = {
  __typename?: "Mutation";
  setOrgSecret: {
    __typename?: "OrgSecret";
    id: string;
    orgId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type DeleteOrgSecretMutationVariables = Exact<{
  orgId: Scalars["ID"]["input"];
  id: Scalars["ID"]["input"];
}>;

export type DeleteOrgSecretMutation = { __typename?: "Mutation"; deleteOrgSecret: boolean };

export type IntegrationConnectionsQueryVariables = Exact<{ [key: string]: never }>;

export type IntegrationConnectionsQuery = {
  __typename?: "Query";
  nangoIntegrationConfigured: boolean;
  supportedAppIntegrations: Array<{
    __typename?: "SupportedAppIntegration";
    id: string;
    name: string;
    provider: string;
    providerConfigKey: string;
    description: string;
    capabilities: Array<{
      __typename?: "SupportedIntegrationCapability";
      id: string;
      name: string;
      description: string;
      allowedMethods: Array<string>;
      allowedPathPrefixes: Array<string>;
    }>;
  }>;
  integrationConnections: Array<{
    __typename?: "IntegrationConnection";
    id: string;
    ownerUserId: string;
    provider: string;
    providerConfigKey: string;
    displayName: string;
    kind: IntegrationConnectionKind;
    status: IntegrationConnectionStatus;
    lastError?: string | null;
    createdAt: string;
    updatedAt: string;
  }>;
};

export type CreateNangoConnectSessionMutationVariables = Exact<{
  input: CreateNangoConnectSessionInput;
}>;

export type CreateNangoConnectSessionMutation = {
  __typename?: "Mutation";
  createNangoConnectSession: {
    __typename?: "NangoConnectSession";
    connectLink: string;
    expiresAt: string;
  };
};

export type DeleteIntegrationConnectionMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteIntegrationConnectionMutation = {
  __typename?: "Mutation";
  deleteIntegrationConnection: boolean;
};

export type CreateRepoMutationVariables = Exact<{
  input: CreateRepoInput;
}>;

export type CreateRepoMutation = {
  __typename?: "Mutation";
  createRepo: { __typename?: "Repo"; id: string };
};

export type CreateDmMutationVariables = Exact<{
  input: CreateChatInput;
}>;

export type CreateDmMutation = {
  __typename?: "Mutation";
  createChat: { __typename?: "Chat"; id: string };
};

export type AppSessionGroupsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type AppSessionGroupsQuery = {
  __typename?: "Query";
  appSessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    slug?: string | null;
    kind: SessionGroupKind;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    connection?: { __typename?: "SessionConnection"; state: SessionConnectionState } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      sessionGroupId?: string | null;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      prUrl?: string | null;
      worktreeDeleted: boolean;
      lastMessageAt?: string | null;
      lastUserMessageAt?: string | null;
      updatedAt: string;
      createdAt: string;
    }>;
  }>;
};

export type AllChannelsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type AllChannelsQuery = {
  __typename?: "Query";
  channels: Array<{
    __typename?: "Channel";
    id: string;
    name: string;
    type: ChannelType;
    visibility: ChannelVisibility;
    memberCount: number;
    viewerIsMember: boolean;
  }>;
};

export type JoinChannelMutationVariables = Exact<{
  channelId: Scalars["ID"]["input"];
}>;

export type JoinChannelMutation = {
  __typename?: "Mutation";
  joinChannel: { __typename?: "Channel"; id: string };
};

export type LeaveChannelMutationVariables = Exact<{
  channelId: Scalars["ID"]["input"];
}>;

export type LeaveChannelMutation = {
  __typename?: "Mutation";
  leaveChannel: { __typename?: "Channel"; id: string };
};

export type UpdateChannelGroupCollapseMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  input: UpdateChannelGroupInput;
}>;

export type UpdateChannelGroupCollapseMutation = {
  __typename?: "Mutation";
  updateChannelGroup: { __typename?: "ChannelGroup"; id: string };
};

export type CreateChannelMutationVariables = Exact<{
  input: CreateChannelInput;
}>;

export type CreateChannelMutation = {
  __typename?: "Mutation";
  createChannel: { __typename?: "Channel"; id: string };
};

export type CreateChannelGroupMutationVariables = Exact<{
  input: CreateChannelGroupInput;
}>;

export type CreateChannelGroupMutation = {
  __typename?: "Mutation";
  createChannelGroup: { __typename?: "ChannelGroup"; id: string };
};

export type CreateChatMutationVariables = Exact<{
  input: CreateChatInput;
}>;

export type CreateChatMutation = {
  __typename?: "Mutation";
  createChat: { __typename?: "Chat"; id: string };
};

export type DesignSessionGroupsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type DesignSessionGroupsQuery = {
  __typename?: "Query";
  designSessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    slug?: string | null;
    kind: SessionGroupKind;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    archivedAt?: string | null;
    connection?: { __typename?: "SessionConnection"; state: SessionConnectionState } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      sessionGroupId?: string | null;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      prUrl?: string | null;
      worktreeDeleted: boolean;
      lastMessageAt?: string | null;
      lastUserMessageAt?: string | null;
      updatedAt: string;
      createdAt: string;
    }>;
  }>;
};

export type RenameChannelGroupMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  input: UpdateChannelGroupInput;
}>;

export type RenameChannelGroupMutation = {
  __typename?: "Mutation";
  updateChannelGroup: { __typename?: "ChannelGroup"; id: string };
};

export type DeleteChannelGroupMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteChannelGroupMutation = { __typename?: "Mutation"; deleteChannelGroup: boolean };

export type TicketsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type TicketsQuery = {
  __typename?: "Query";
  tickets: Array<{
    __typename?: "Ticket";
    id: string;
    title: string;
    description: string;
    status: TicketStatus;
    priority: Priority;
    labels: Array<string>;
    createdAt: string;
    updatedAt: string;
    assignees: Array<{ __typename?: "User"; id: string; name: string; avatarUrl?: string | null }>;
    createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    channel?: { __typename?: "Channel"; id: string } | null;
  }>;
};

export type MoveChannelMutationVariables = Exact<{
  input: MoveChannelInput;
}>;

export type MoveChannelMutation = {
  __typename?: "Mutation";
  moveChannel: { __typename?: "Channel"; id: string };
};

export type UpdateChannelGroupPositionMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  input: UpdateChannelGroupInput;
}>;

export type UpdateChannelGroupPositionMutation = {
  __typename?: "Mutation";
  updateChannelGroup: { __typename?: "ChannelGroup"; id: string };
};

export type ReorderChannelsMutationVariables = Exact<{
  input: ReorderChannelsInput;
}>;

export type ReorderChannelsMutation = {
  __typename?: "Mutation";
  reorderChannels: Array<{ __typename?: "Channel"; id: string }>;
};

export type ChannelMessagesQueryVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
}>;

export type ChannelMessagesQuery = {
  __typename?: "Query";
  channelMessages: Array<{
    __typename?: "Message";
    id: string;
    chatId?: string | null;
    channelId?: string | null;
    text: string;
    html?: string | null;
    mentions?: JsonValue | null;
    parentMessageId?: string | null;
    replyCount: number;
    latestReplyAt?: string | null;
    createdAt: string;
    updatedAt: string;
    editedAt?: string | null;
    deletedAt?: string | null;
    threadRepliers: Array<{
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    }>;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type ChannelEventsForMessagesSubscriptionVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  organizationId: Scalars["ID"]["input"];
  types?: InputMaybe<Array<Scalars["String"]["input"]> | Scalars["String"]["input"]>;
}>;

export type ChannelEventsForMessagesSubscription = {
  __typename?: "Subscription";
  channelEvents: {
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export type ChatMessagesQueryVariables = Exact<{
  chatId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
}>;

export type ChatMessagesQuery = {
  __typename?: "Query";
  chatMessages: Array<{
    __typename?: "Message";
    id: string;
    chatId?: string | null;
    text: string;
    html?: string | null;
    mentions?: JsonValue | null;
    parentMessageId?: string | null;
    replyCount: number;
    latestReplyAt?: string | null;
    createdAt: string;
    updatedAt: string;
    editedAt?: string | null;
    deletedAt?: string | null;
    threadRepliers: Array<{
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    }>;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type ChatEventsSubscriptionSubscriptionVariables = Exact<{
  chatId: Scalars["ID"]["input"];
  types?: InputMaybe<Array<Scalars["String"]["input"]> | Scalars["String"]["input"]>;
}>;

export type ChatEventsSubscriptionSubscription = {
  __typename?: "Subscription";
  chatEvents: {
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export type OrgEventsSubscriptionVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type OrgEventsSubscription = {
  __typename?: "Subscription";
  orgEvents: {
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export type ReviewEventsLiveSubscriptionVariables = Exact<{
  reviewId: Scalars["ID"]["input"];
  organizationId: Scalars["ID"]["input"];
}>;

export type ReviewEventsLiveSubscription = {
  __typename?: "Subscription";
  reviewEvents: {
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export type SearchMessagesPageQueryVariables = Exact<{
  query: Scalars["String"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type SearchMessagesPageQuery = {
  __typename?: "Query";
  searchMessages: Array<{
    __typename?: "MessageSearchHit";
    id: string;
    chatId?: string | null;
    channelId?: string | null;
    sessionId?: string | null;
    sessionGroupId?: string | null;
    text: string;
    createdAt: string;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type SessionTimelineQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeEventId?: InputMaybe<Scalars["ID"]["input"]>;
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]> | Scalars["String"]["input"]>;
}>;

export type SessionTimelineQuery = {
  __typename?: "Query";
  sessionTimeline: {
    __typename?: "SessionTimelinePage";
    mode: SessionTimelineMode;
    hasOlder: boolean;
    items: Array<{
      __typename?: "SessionTimelineItem";
      id: string;
      kind: SessionTimelineItemKind;
      event?: {
        __typename?: "Event";
        id: string;
        scopeType: ScopeType;
        scopeId: string;
        eventType: EventType;
        payload: JsonValue;
        parentId?: string | null;
        timestamp: string;
        metadata?: JsonValue | null;
        actor: {
          __typename?: "Actor";
          type: ActorType;
          id: string;
          name?: string | null;
          avatarUrl?: string | null;
        };
      } | null;
      collapsed?: {
        __typename?: "CollapsedSessionEvents";
        id: string;
        startEventId: string;
        startTimestamp: string;
        endEventId: string;
        endTimestamp: string;
        actionCount: number;
      } | null;
    }>;
  };
};

export type SessionEventsAroundEventQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
  eventId: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]> | Scalars["String"]["input"]>;
}>;

export type SessionEventsAroundEventQuery = {
  __typename?: "Query";
  sessionEventsAroundEvent: Array<{
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type SessionEventsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  scope?: InputMaybe<ScopeInput>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  after?: InputMaybe<Scalars["DateTime"]["input"]>;
  afterEventId?: InputMaybe<Scalars["ID"]["input"]>;
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeEventId?: InputMaybe<Scalars["ID"]["input"]>;
  excludePayloadTypes?: InputMaybe<Array<Scalars["String"]["input"]> | Scalars["String"]["input"]>;
}>;

export type SessionEventsQuery = {
  __typename?: "Query";
  events: Array<{
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type SessionEventsLiveSubscriptionVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
  organizationId: Scalars["ID"]["input"];
}>;

export type SessionEventsLiveSubscription = {
  __typename?: "Subscription";
  sessionEvents: {
    __typename?: "Event";
    id: string;
    scopeType: ScopeType;
    scopeId: string;
    eventType: EventType;
    payload: JsonValue;
    parentId?: string | null;
    timestamp: string;
    metadata?: JsonValue | null;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export type SessionMessagesQueryVariables = Exact<{
  sessionId: Scalars["ID"]["input"];
  before?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeMessageId?: InputMaybe<Scalars["ID"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type SessionMessagesQuery = {
  __typename?: "Query";
  sessionMessages: Array<{
    __typename?: "SessionMessage";
    id: string;
    role: SessionMessageRole;
    text: string;
    content: JsonValue;
    attachments?: JsonValue | null;
    sourceEventId: string;
    createdAt: string;
    actor: {
      __typename?: "Actor";
      id: string;
      type: ActorType;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type SessionPromptIndexQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  sessionId: Scalars["ID"]["input"];
}>;

export type SessionPromptIndexQuery = {
  __typename?: "Query";
  sessionPromptIndex: Array<{
    __typename?: "SessionPromptIndexItem";
    eventId: string;
    timestamp: string;
    preview: string;
    imageCount: number;
    actor: {
      __typename?: "Actor";
      type: ActorType;
      id: string;
      name?: string | null;
      avatarUrl?: string | null;
    };
  }>;
};

export type ChannelsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
  memberOnly?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ChannelsQuery = {
  __typename?: "Query";
  channels: Array<{
    __typename?: "Channel";
    id: string;
    name: string;
    type: ChannelType;
    visibility: ChannelVisibility;
    position: number;
    groupId?: string | null;
    baseBranch?: string | null;
    setupScript?: string | null;
    runScripts?: JsonValue | null;
    viewerIsMember: boolean;
    repo?: { __typename?: "Repo"; id: string; name: string } | null;
  }>;
};

export type ChannelGroupsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type ChannelGroupsQuery = {
  __typename?: "Query";
  channelGroups: Array<{
    __typename?: "ChannelGroup";
    id: string;
    name: string;
    position: number;
    isCollapsed: boolean;
  }>;
};

export type ReposQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type ReposQuery = {
  __typename?: "Query";
  repos: Array<{
    __typename?: "Repo";
    id: string;
    name: string;
    provider: RepoProvider;
    remoteUrl?: string | null;
    defaultBranch: string;
    webhookActive: boolean;
    applicationConfig: {
      __typename?: "RepoApplicationConfig";
      setupScripts: Array<{
        __typename?: "RepoSetupScript";
        id: string;
        name: string;
        command: string;
        workingDirectory?: string | null;
        env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
      }>;
      runScripts: Array<{
        __typename?: "RepoRunScript";
        id: string;
        name: string;
        command: string;
      }>;
      applications: Array<{
        __typename?: "RepoApplicationDefinition";
        id: string;
        name: string;
        processes: Array<{
          __typename?: "RepoProcessDefinition";
          id: string;
          name: string;
          command: string;
          workingDirectory?: string | null;
          required: boolean;
          env: Array<{ __typename?: "RepoEnvVar"; key: string; secretName: string }>;
          ports: Array<{
            __typename?: "RepoPortDefinition";
            id: string;
            label: string;
            port: number;
            protocol: string;
            defaultForwardingEnabled: boolean;
            healthPath?: string | null;
          }>;
        }>;
      }>;
    };
  }>;
};

export type ProjectsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type ProjectsQuery = {
  __typename?: "Query";
  projects: Array<{
    __typename?: "Project";
    id: string;
    name: string;
    repo?: { __typename?: "Repo"; id: string; name: string } | null;
  }>;
};

export type ChatsQueryVariables = Exact<{ [key: string]: never }>;

export type ChatsQuery = {
  __typename?: "Query";
  chats: Array<{
    __typename?: "Chat";
    id: string;
    type: ChatType;
    name?: string | null;
    createdAt: string;
    updatedAt: string;
    members: Array<{
      __typename?: "ChatMember";
      joinedAt: string;
      user: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    }>;
  }>;
};

export type InboxItemsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type InboxItemsQuery = {
  __typename?: "Query";
  inboxItems: Array<{
    __typename?: "InboxItem";
    id: string;
    itemType: InboxItemType;
    status: InboxItemStatus;
    title: string;
    summary?: string | null;
    payload: JsonValue;
    userId: string;
    sourceType: string;
    sourceId: string;
    createdAt: string;
    resolvedAt?: string | null;
  }>;
};

export type SidebarSessionGroupsQueryVariables = Exact<{
  channelId: Scalars["ID"]["input"];
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
  includeActiveMerged?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type SidebarSessionGroupsQuery = {
  __typename?: "Query";
  sessionGroups: Array<{
    __typename?: "SessionGroup";
    id: string;
    name: string;
    slug?: string | null;
    status: SessionGroupStatus;
    visibility: SessionGroupVisibility;
    prUrl?: string | null;
    worktreeDeleted: boolean;
    archivedAt?: string | null;
    setupStatus: SetupStatus;
    setupError?: string | null;
    branch?: string | null;
    workdir?: string | null;
    createdAt: string;
    updatedAt: string;
    owner: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
    channel?: { __typename?: "Channel"; id: string } | null;
    repo?: { __typename?: "Repo"; id: string; name: string } | null;
    connection?: {
      __typename?: "SessionConnection";
      state: SessionConnectionState;
      runtimeInstanceId?: string | null;
      runtimeLabel?: string | null;
      lastError?: string | null;
      retryCount: number;
      canRetry: boolean;
      canMove: boolean;
      autoRetryable?: boolean | null;
    } | null;
    sessions: Array<{
      __typename?: "Session";
      id: string;
      name: string;
      agentStatus: AgentStatus;
      sessionStatus: SessionStatus;
      tool: CodingTool;
      model?: string | null;
      reasoningEffort?: string | null;
      hosting: HostingMode;
      branch?: string | null;
      workdir?: string | null;
      prUrl?: string | null;
      worktreeDeleted: boolean;
      sessionGroupId?: string | null;
      lastUserMessageAt?: string | null;
      lastMessageAt?: string | null;
      inputTokens: number;
      outputTokens: number;
      cacheReadTokens: number;
      cacheCreationTokens: number;
      createdAt: string;
      updatedAt: string;
      connection?: {
        __typename?: "SessionConnection";
        state: SessionConnectionState;
        runtimeInstanceId?: string | null;
        runtimeLabel?: string | null;
        lastError?: string | null;
        retryCount: number;
        canRetry: boolean;
        canMove: boolean;
        autoRetryable?: boolean | null;
      } | null;
      createdBy: { __typename?: "User"; id: string; name: string; avatarUrl?: string | null };
      repo?: { __typename?: "Repo"; id: string; name: string } | null;
      channel?: { __typename?: "Channel"; id: string } | null;
    }>;
  }>;
};

export type JoinProjectMutationVariables = Exact<{
  channelId: Scalars["ID"]["input"];
}>;

export type JoinProjectMutation = {
  __typename?: "Mutation";
  joinChannel: { __typename?: "Channel"; id: string };
};

export type SharedChannelQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type SharedChannelQuery = {
  __typename?: "Query";
  channel?: {
    __typename?: "Channel";
    id: string;
    name: string;
    type: ChannelType;
    visibility: ChannelVisibility;
    position: number;
    groupId?: string | null;
    baseBranch?: string | null;
    setupScript?: string | null;
    runScripts?: JsonValue | null;
    viewerIsMember: boolean;
    repo?: { __typename?: "Repo"; id: string; name: string } | null;
  } | null;
};

export type DesignElementEditorStyleSourceQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  elementId: Scalars["String"]["input"];
}>;

export type DesignElementEditorStyleSourceQuery = {
  __typename?: "Query";
  designElementStyleSource: {
    __typename?: "DesignElementStyleSource";
    sourceHash: string;
    styles: {
      __typename?: "DesignElementStyles";
      color?: string | null;
      backgroundColor?: string | null;
      fontFamily?: string | null;
      fontSize?: number | null;
      fontWeight?: number | null;
      fontStyle?: string | null;
      textDecoration?: string | null;
      textAlign?: string | null;
      lineHeight?: number | null;
      letterSpacing?: number | null;
      textTransform?: string | null;
      width?: string | null;
      height?: string | null;
      minWidth?: string | null;
      maxWidth?: string | null;
      minHeight?: string | null;
      maxHeight?: string | null;
      flexGrow?: number | null;
      alignSelf?: string | null;
      position?: string | null;
      top?: string | null;
      right?: string | null;
      bottom?: string | null;
      left?: string | null;
      zIndex?: string | null;
      display?: string | null;
      flexDirection?: string | null;
      justifyContent?: string | null;
      alignItems?: string | null;
      gap?: number | null;
      borderRadius?: number | null;
      paddingX?: number | null;
      paddingY?: number | null;
      paddingTop?: number | null;
      paddingRight?: number | null;
      paddingBottom?: number | null;
      paddingLeft?: number | null;
      marginTop?: number | null;
      marginRight?: number | null;
      marginBottom?: number | null;
      marginLeft?: number | null;
      opacity?: number | null;
      overflow?: string | null;
      objectFit?: string | null;
      borderColor?: string | null;
      borderWidth?: number | null;
      borderStyle?: string | null;
      cursor?: string | null;
      pointerEvents?: string | null;
      whiteSpace?: string | null;
      textOverflow?: string | null;
      boxSizing?: string | null;
      aspectRatio?: string | null;
      boxShadow?: string | null;
      textShadow?: string | null;
      transform?: string | null;
      filter?: string | null;
    };
  };
};

export type DesignElementEditorTextSourceQueryVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  filePath: Scalars["String"]["input"];
  elementId: Scalars["String"]["input"];
}>;

export type DesignElementEditorTextSourceQuery = {
  __typename?: "Query";
  designElementTextSource: {
    __typename?: "DesignElementTextSource";
    text: string;
    sourceHash: string;
  };
};

export type SaveManualElementEditsMutationVariables = Exact<{
  sessionGroupId: Scalars["ID"]["input"];
  inputs: Array<ManualElementEditInput> | ManualElementEditInput;
}>;

export type SaveManualElementEditsMutation = {
  __typename?: "Mutation";
  saveManualElementEdits: Array<{ __typename?: "ManualElementEditResult"; commitSha: string }>;
};

export type OnboardingReposQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type OnboardingReposQuery = {
  __typename?: "Query";
  repos: Array<{
    __typename?: "Repo";
    id: string;
    name: string;
    provider: RepoProvider;
    remoteUrl?: string | null;
    defaultBranch: string;
    webhookActive: boolean;
  }>;
};

export type OnboardingSessionsQueryVariables = Exact<{
  organizationId: Scalars["ID"]["input"];
}>;

export type OnboardingSessionsQuery = {
  __typename?: "Query";
  sessions: Array<{ __typename?: "Session"; id: string }>;
};

export const BaseCreationGroupFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BaseCreationGroup" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "SessionGroup" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "connection" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BaseCreationGroupFragment, unknown>;
export const DesignCreationGroupFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DesignCreationGroup" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "SessionGroup" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "connection" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DesignCreationGroupFragment, unknown>;
export const ReviewWorkspaceFieldsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ReviewWorkspaceFields" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "Review" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "organizationId" } },
          { kind: "Field", name: { kind: "Name", value: "repositoryId" } },
          { kind: "Field", name: { kind: "Name", value: "channelId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceSessionGroupId" } },
          { kind: "Field", name: { kind: "Name", value: "attachedSessionId" } },
          { kind: "Field", name: { kind: "Name", value: "provider" } },
          { kind: "Field", name: { kind: "Name", value: "remotePullRequestId" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestNumber" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestUrl" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "currentSnapshotId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "repository" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "currentSnapshot" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "snapshots" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "threads" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "originSnapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "authorId" } },
                { kind: "Field", name: { kind: "Name", value: "scope" } },
                { kind: "Field", name: { kind: "Name", value: "guideChapterId" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryStatus" } },
                { kind: "Field", name: { kind: "Name", value: "providerReviewId" } },
                { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                { kind: "Field", name: { kind: "Name", value: "deliveredAt" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "anchor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                      { kind: "Field", name: { kind: "Name", value: "filePath" } },
                      { kind: "Field", name: { kind: "Name", value: "side" } },
                      { kind: "Field", name: { kind: "Name", value: "startLine" } },
                      { kind: "Field", name: { kind: "Name", value: "endLine" } },
                      { kind: "Field", name: { kind: "Name", value: "originalLine" } },
                      { kind: "Field", name: { kind: "Name", value: "selectedText" } },
                      { kind: "Field", name: { kind: "Name", value: "context" } },
                      { kind: "Field", name: { kind: "Name", value: "hunkId" } },
                      { kind: "Field", name: { kind: "Name", value: "baseBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "headBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "comments" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "threadId" } },
                      { kind: "Field", name: { kind: "Name", value: "authorId" } },
                      { kind: "Field", name: { kind: "Name", value: "body" } },
                      { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "author" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "email" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inquiries" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "sourceKind" } },
                { kind: "Field", name: { kind: "Name", value: "question" } },
                { kind: "Field", name: { kind: "Name", value: "anchor" } },
                { kind: "Field", name: { kind: "Name", value: "context" } },
                { kind: "Field", name: { kind: "Name", value: "sessionMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "responseMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "state" } },
                { kind: "Field", name: { kind: "Name", value: "error" } },
                { kind: "Field", name: { kind: "Name", value: "structuredResult" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "completedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "responseMessage" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      { kind: "Field", name: { kind: "Name", value: "text" } },
                      { kind: "Field", name: { kind: "Name", value: "content" } },
                      { kind: "Field", name: { kind: "Name", value: "attachments" } },
                      { kind: "Field", name: { kind: "Name", value: "sourceEventId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "guides" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "generationInquiryId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "intent" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewWorkspaceFieldsFragment, unknown>;
export const SessionGroupArtifactsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupArtifacts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "artifacts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "organizationId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "key" } },
                { kind: "Field", name: { kind: "Name", value: "bundleDigest" } },
                { kind: "Field", name: { kind: "Name", value: "byteSize" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "manifest" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "schemaVersion" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "files" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "path" } },
                            { kind: "Field", name: { kind: "Name", value: "mediaType" } },
                            { kind: "Field", name: { kind: "Name", value: "size" } },
                            { kind: "Field", name: { kind: "Name", value: "digest" } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "session" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupArtifactsQuery, SessionGroupArtifactsQueryVariables>;
export const AddChannelMemberDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddChannelMember" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "AddChannelMemberInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addChannelMember" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AddChannelMemberMutation, AddChannelMemberMutationVariables>;
export const SendChannelMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendChannelMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "html" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "parentId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendChannelMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "html" },
                value: { kind: "Variable", name: { kind: "Name", value: "html" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parentId" },
                value: { kind: "Variable", name: { kind: "Name", value: "parentId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SendChannelMessageMutation, SendChannelMessageMutationVariables>;
export const SessionGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "archived" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "archived" },
                value: { kind: "Variable", name: { kind: "Name", value: "archived" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "forkedFromSessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "owner" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "setupStatus" } },
                { kind: "Field", name: { kind: "Name", value: "setupError" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "tool" } },
                      { kind: "Field", name: { kind: "Name", value: "model" } },
                      { kind: "Field", name: { kind: "Name", value: "reasoningEffort" } },
                      { kind: "Field", name: { kind: "Name", value: "hosting" } },
                      { kind: "Field", name: { kind: "Name", value: "branch" } },
                      { kind: "Field", name: { kind: "Name", value: "workdir" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "inputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "outputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheReadTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheCreationTokens" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "connection" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "state" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                            { kind: "Field", name: { kind: "Name", value: "lastError" } },
                            { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                            { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                            { kind: "Field", name: { kind: "Name", value: "canMove" } },
                            { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "repo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupsQuery, SessionGroupsQueryVariables>;
export const FilteredSessionGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FilteredSessionGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "archived" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "status" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "SessionGroupStatus" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "archived" },
                value: { kind: "Variable", name: { kind: "Name", value: "archived" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: { kind: "Variable", name: { kind: "Name", value: "status" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "forkedFromSessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "owner" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "setupStatus" } },
                { kind: "Field", name: { kind: "Name", value: "setupError" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "tool" } },
                      { kind: "Field", name: { kind: "Name", value: "model" } },
                      { kind: "Field", name: { kind: "Name", value: "reasoningEffort" } },
                      { kind: "Field", name: { kind: "Name", value: "hosting" } },
                      { kind: "Field", name: { kind: "Name", value: "branch" } },
                      { kind: "Field", name: { kind: "Name", value: "workdir" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "inputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "outputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheReadTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheCreationTokens" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "connection" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "state" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                            { kind: "Field", name: { kind: "Name", value: "lastError" } },
                            { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                            { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                            { kind: "Field", name: { kind: "Name", value: "canMove" } },
                            { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "repo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FilteredSessionGroupsQuery, FilteredSessionGroupsQueryVariables>;
export const ChannelMembersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChannelMembers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "members" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "user" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "email" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChannelMembersQuery, ChannelMembersQueryVariables>;
export const AddChatMemberDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddChatMember" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "AddChatMemberInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addChatMember" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AddChatMemberMutation, AddChatMemberMutationVariables>;
export const SendChatMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendChatMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "html" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "parentId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "clientMutationId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendChatMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "html" },
                value: { kind: "Variable", name: { kind: "Name", value: "html" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parentId" },
                value: { kind: "Variable", name: { kind: "Name", value: "parentId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "clientMutationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "clientMutationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SendChatMessageMutation, SendChatMessageMutationVariables>;
export const RenameChatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RenameChat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "renameChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: { kind: "Variable", name: { kind: "Name", value: "name" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RenameChatMutation, RenameChatMutationVariables>;
export const ThreadRepliesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ThreadReplies" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "rootMessageId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "threadReplies" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "rootMessageId" },
                value: { kind: "Variable", name: { kind: "Name", value: "rootMessageId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "channelId" } },
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "html" } },
                { kind: "Field", name: { kind: "Name", value: "mentions" } },
                { kind: "Field", name: { kind: "Name", value: "parentMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "replyCount" } },
                { kind: "Field", name: { kind: "Name", value: "latestReplyAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "threadRepliers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ThreadRepliesQuery, ThreadRepliesQueryVariables>;
export const DesignCreationOptionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignCreationOptions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "repos" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "agentEnvironments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "orgId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "adapterType" } },
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "isDefault" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DesignCreationOptionsQuery, DesignCreationOptionsQueryVariables>;
export const CreateDesignSystemDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateDesignSystem" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateDesignSystemInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createDesignSystem" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "authoringSessionGroupId" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateDesignSystemMutation, CreateDesignSystemMutationVariables>;
export const HomeComposerDesignsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "HomeComposerDesigns" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "designPreviewCommitSha" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HomeComposerDesignsQuery, HomeComposerDesignsQueryVariables>;
export const HomeComposerDesignSystemsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "HomeComposerDesignSystems" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSystems" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "activeVersionId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "activeVersion" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "version" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sourceRepo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  HomeComposerDesignSystemsQuery,
  HomeComposerDesignSystemsQueryVariables
>;
export const HomeCreationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "HomeCreations" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "appSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeArchived" },
                value: { kind: "BooleanValue", value: true },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "FragmentSpread", name: { kind: "Name", value: "BaseCreationGroup" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "BaseCreationGroup" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "SessionGroup" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "connection" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HomeCreationsQuery, HomeCreationsQueryVariables>;
export const HomeDesignsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "HomeDesigns" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeArchived" },
                value: { kind: "BooleanValue", value: true },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "FragmentSpread", name: { kind: "Name", value: "DesignCreationGroup" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DesignCreationGroup" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "SessionGroup" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "kind" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "visibility" } },
          { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
          { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "connection" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessions" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HomeDesignsQuery, HomeDesignsQueryVariables>;
export const CreateReviewThreadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateReviewThread" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateReviewThreadInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createReviewThread" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateReviewThreadMutation, CreateReviewThreadMutationVariables>;
export const EnqueueReviewInquiryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EnqueueReviewInquiry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "EnqueueReviewInquiryInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "enqueueReviewInquiry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EnqueueReviewInquiryMutation, EnqueueReviewInquiryMutationVariables>;
export const ReviewDiffFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDiffFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDiffFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "snapshotId" },
                value: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "additions" } },
                { kind: "Field", name: { kind: "Name", value: "deletions" } },
                { kind: "Field", name: { kind: "Name", value: "patch" } },
                { kind: "Field", name: { kind: "Name", value: "truncated" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewDiffFileQuery, ReviewDiffFileQueryVariables>;
export const ReviewHiddenDiffLinesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewHiddenDiffLines" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "startLine" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endLine" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewCodeExcerpt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "snapshotId" },
                value: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "startLine" },
                value: { kind: "Variable", name: { kind: "Name", value: "startLine" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "endLine" },
                value: { kind: "Variable", name: { kind: "Name", value: "endLine" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "startLine" } },
                { kind: "Field", name: { kind: "Name", value: "endLine" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewHiddenDiffLinesQuery, ReviewHiddenDiffLinesQueryVariables>;
export const CreateReviewGuideThreadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateReviewGuideThread" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateReviewThreadInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createReviewThread" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateReviewGuideThreadMutation,
  CreateReviewGuideThreadMutationVariables
>;
export const EnqueueGuideInquiryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EnqueueGuideInquiry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "EnqueueReviewInquiryInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "enqueueReviewInquiry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "state" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EnqueueGuideInquiryMutation, EnqueueGuideInquiryMutationVariables>;
export const ResolveReviewInquiryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ResolveReviewInquiry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "inquiryId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "resolved" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "resolveReviewInquiry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "inquiryId" },
                value: { kind: "Variable", name: { kind: "Name", value: "inquiryId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resolved" },
                value: { kind: "Variable", name: { kind: "Name", value: "resolved" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ResolveReviewInquiryMutation, ResolveReviewInquiryMutationVariables>;
export const EnqueueReviewFollowUpDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EnqueueReviewFollowUp" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "EnqueueReviewInquiryInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "enqueueReviewInquiry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EnqueueReviewFollowUpMutation, EnqueueReviewFollowUpMutationVariables>;
export const SubmitReviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitReview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SubmitReviewInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitReviewToProvider" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "error" } },
                { kind: "Field", name: { kind: "Name", value: "providerReviewId" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SubmitReviewMutation, SubmitReviewMutationVariables>;
export const RefreshReviewSnapshotDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RefreshReviewSnapshot" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "reviewId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "refreshReviewSnapshot" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewId" },
                value: { kind: "Variable", name: { kind: "Name", value: "reviewId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RefreshReviewSnapshotMutation, RefreshReviewSnapshotMutationVariables>;
export const ResolveReviewThreadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ResolveReviewThread" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "threadId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "resolved" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "resolveReviewThread" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "threadId" },
                value: { kind: "Variable", name: { kind: "Name", value: "threadId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resolved" },
                value: { kind: "Variable", name: { kind: "Name", value: "resolved" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ResolveReviewThreadMutation, ResolveReviewThreadMutationVariables>;
export const ReplyToReviewThreadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReplyToReviewThread" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "threadId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "body" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "replyToReviewThread" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "threadId" },
                value: { kind: "Variable", name: { kind: "Name", value: "threadId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "body" },
                value: { kind: "Variable", name: { kind: "Name", value: "body" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReplyToReviewThreadMutation, ReplyToReviewThreadMutationVariables>;
export const GenerateReviewGuideDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "GenerateReviewGuide" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "EnqueueReviewInquiryInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "enqueueReviewInquiry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GenerateReviewGuideMutation, GenerateReviewGuideMutationVariables>;
export const GuideCodeExcerptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GuideCodeExcerpt" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "startLine" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endLine" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewCodeExcerpt" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "snapshotId" },
                value: { kind: "Variable", name: { kind: "Name", value: "snapshotId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "startLine" },
                value: { kind: "Variable", name: { kind: "Name", value: "startLine" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "endLine" },
                value: { kind: "Variable", name: { kind: "Name", value: "endLine" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "startLine" } },
                { kind: "Field", name: { kind: "Name", value: "endLine" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "addedLines" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GuideCodeExcerptQuery, GuideCodeExcerptQueryVariables>;
export const ReviewWorkspaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewWorkspace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "review" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "FragmentSpread", name: { kind: "Name", value: "ReviewWorkspaceFields" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ReviewWorkspaceFields" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "Review" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "organizationId" } },
          { kind: "Field", name: { kind: "Name", value: "repositoryId" } },
          { kind: "Field", name: { kind: "Name", value: "channelId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceSessionGroupId" } },
          { kind: "Field", name: { kind: "Name", value: "attachedSessionId" } },
          { kind: "Field", name: { kind: "Name", value: "provider" } },
          { kind: "Field", name: { kind: "Name", value: "remotePullRequestId" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestNumber" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestUrl" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "currentSnapshotId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "repository" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "currentSnapshot" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "snapshots" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "threads" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "originSnapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "authorId" } },
                { kind: "Field", name: { kind: "Name", value: "scope" } },
                { kind: "Field", name: { kind: "Name", value: "guideChapterId" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryStatus" } },
                { kind: "Field", name: { kind: "Name", value: "providerReviewId" } },
                { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                { kind: "Field", name: { kind: "Name", value: "deliveredAt" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "anchor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                      { kind: "Field", name: { kind: "Name", value: "filePath" } },
                      { kind: "Field", name: { kind: "Name", value: "side" } },
                      { kind: "Field", name: { kind: "Name", value: "startLine" } },
                      { kind: "Field", name: { kind: "Name", value: "endLine" } },
                      { kind: "Field", name: { kind: "Name", value: "originalLine" } },
                      { kind: "Field", name: { kind: "Name", value: "selectedText" } },
                      { kind: "Field", name: { kind: "Name", value: "context" } },
                      { kind: "Field", name: { kind: "Name", value: "hunkId" } },
                      { kind: "Field", name: { kind: "Name", value: "baseBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "headBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "comments" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "threadId" } },
                      { kind: "Field", name: { kind: "Name", value: "authorId" } },
                      { kind: "Field", name: { kind: "Name", value: "body" } },
                      { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "author" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "email" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inquiries" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "sourceKind" } },
                { kind: "Field", name: { kind: "Name", value: "question" } },
                { kind: "Field", name: { kind: "Name", value: "anchor" } },
                { kind: "Field", name: { kind: "Name", value: "context" } },
                { kind: "Field", name: { kind: "Name", value: "sessionMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "responseMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "state" } },
                { kind: "Field", name: { kind: "Name", value: "error" } },
                { kind: "Field", name: { kind: "Name", value: "structuredResult" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "completedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "responseMessage" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      { kind: "Field", name: { kind: "Name", value: "text" } },
                      { kind: "Field", name: { kind: "Name", value: "content" } },
                      { kind: "Field", name: { kind: "Name", value: "attachments" } },
                      { kind: "Field", name: { kind: "Name", value: "sourceEventId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "guides" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "generationInquiryId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "intent" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewWorkspaceQuery, ReviewWorkspaceQueryVariables>;
export const ReviewForSessionGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewForSessionGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewForSessionGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "FragmentSpread", name: { kind: "Name", value: "ReviewWorkspaceFields" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ReviewWorkspaceFields" },
      typeCondition: { kind: "NamedType", name: { kind: "Name", value: "Review" } },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "organizationId" } },
          { kind: "Field", name: { kind: "Name", value: "repositoryId" } },
          { kind: "Field", name: { kind: "Name", value: "channelId" } },
          { kind: "Field", name: { kind: "Name", value: "sourceSessionGroupId" } },
          { kind: "Field", name: { kind: "Name", value: "attachedSessionId" } },
          { kind: "Field", name: { kind: "Name", value: "provider" } },
          { kind: "Field", name: { kind: "Name", value: "remotePullRequestId" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestNumber" } },
          { kind: "Field", name: { kind: "Name", value: "pullRequestUrl" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "currentSnapshotId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "repository" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "currentSnapshot" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "snapshots" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "baseSha" } },
                { kind: "Field", name: { kind: "Name", value: "headSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "previousPath" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "patchAvailable" } },
                      { kind: "Field", name: { kind: "Name", value: "viewed" } },
                      { kind: "Field", name: { kind: "Name", value: "commentCount" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "patchChecksum" } },
                { kind: "Field", name: { kind: "Name", value: "patchByteLength" } },
                { kind: "Field", name: { kind: "Name", value: "diffFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "providerMetadata" } },
                { kind: "Field", name: { kind: "Name", value: "createdById" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "threads" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "originSnapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "authorId" } },
                { kind: "Field", name: { kind: "Name", value: "scope" } },
                { kind: "Field", name: { kind: "Name", value: "guideChapterId" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryStatus" } },
                { kind: "Field", name: { kind: "Name", value: "providerReviewId" } },
                { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                { kind: "Field", name: { kind: "Name", value: "deliveredAt" } },
                { kind: "Field", name: { kind: "Name", value: "deliveryError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "anchor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                      { kind: "Field", name: { kind: "Name", value: "filePath" } },
                      { kind: "Field", name: { kind: "Name", value: "side" } },
                      { kind: "Field", name: { kind: "Name", value: "startLine" } },
                      { kind: "Field", name: { kind: "Name", value: "endLine" } },
                      { kind: "Field", name: { kind: "Name", value: "originalLine" } },
                      { kind: "Field", name: { kind: "Name", value: "selectedText" } },
                      { kind: "Field", name: { kind: "Name", value: "context" } },
                      { kind: "Field", name: { kind: "Name", value: "hunkId" } },
                      { kind: "Field", name: { kind: "Name", value: "baseBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "headBlobId" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "comments" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "threadId" } },
                      { kind: "Field", name: { kind: "Name", value: "authorId" } },
                      { kind: "Field", name: { kind: "Name", value: "body" } },
                      { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "providerCommentId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "author" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "email" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inquiries" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "sourceKind" } },
                { kind: "Field", name: { kind: "Name", value: "question" } },
                { kind: "Field", name: { kind: "Name", value: "anchor" } },
                { kind: "Field", name: { kind: "Name", value: "context" } },
                { kind: "Field", name: { kind: "Name", value: "sessionMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "responseMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "state" } },
                { kind: "Field", name: { kind: "Name", value: "error" } },
                { kind: "Field", name: { kind: "Name", value: "structuredResult" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "completedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedById" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "responseMessage" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      { kind: "Field", name: { kind: "Name", value: "text" } },
                      { kind: "Field", name: { kind: "Name", value: "content" } },
                      { kind: "Field", name: { kind: "Name", value: "attachments" } },
                      { kind: "Field", name: { kind: "Name", value: "sourceEventId" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "guides" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "reviewId" } },
                { kind: "Field", name: { kind: "Name", value: "snapshotId" } },
                { kind: "Field", name: { kind: "Name", value: "generationInquiryId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "intent" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewForSessionGroupQuery, ReviewForSessionGroupQueryVariables>;
export const SessionGroupBranchDiffDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupBranchDiff" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupBranchDiff" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "additions" } },
                { kind: "Field", name: { kind: "Name", value: "deletions" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupBranchDiffQuery, SessionGroupBranchDiffQueryVariables>;
export const SessionGroupWorktreeChangesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupWorktreeChanges" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupWorktreeChanges" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "files" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "additions" } },
                      { kind: "Field", name: { kind: "Name", value: "deletions" } },
                      { kind: "Field", name: { kind: "Name", value: "diff" } },
                      { kind: "Field", name: { kind: "Name", value: "truncated" } },
                      { kind: "Field", name: { kind: "Name", value: "originalContent" } },
                      { kind: "Field", name: { kind: "Name", value: "modifiedContent" } },
                      { kind: "Field", name: { kind: "Name", value: "contentTruncated" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "totalCount" } },
                { kind: "Field", name: { kind: "Name", value: "truncated" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionGroupWorktreeChangesQuery,
  SessionGroupWorktreeChangesQueryVariables
>;
export const RevertSessionGroupFileChangeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RevertSessionGroupFileChange" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "revertSessionGroupFileChange" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RevertSessionGroupFileChangeMutation,
  RevertSessionGroupFileChangeMutationVariables
>;
export const DesignPickerGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignPickerGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DesignPickerGroupsQuery, DesignPickerGroupsQueryVariables>;
export const AttachDesignToSessionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AttachDesignToSession" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "designSessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "attachDesignToSession" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "designSessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "designSessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AttachDesignToSessionMutation, AttachDesignToSessionMutationVariables>;
export const SessionGroupFileAtRefDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupFileAtRef" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ref" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupFileAtRef" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ref" },
                value: { kind: "Variable", name: { kind: "Name", value: "ref" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupFileAtRefQuery, SessionGroupFileAtRefQueryVariables>;
export const SessionGroupFileContentForDiffDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupFileContentForDiff" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupFileContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionGroupFileContentForDiffQuery,
  SessionGroupFileContentForDiffQueryVariables
>;
export const SessionGroupFileContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupFileContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupFileContentWithSource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "ref" } },
                { kind: "Field", name: { kind: "Name", value: "requestedRef" } },
                { kind: "Field", name: { kind: "Name", value: "usedFallback" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupFileContentQuery, SessionGroupFileContentQueryVariables>;
export const SaveSessionGroupFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveSessionGroupFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "content" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveSessionGroupFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "content" },
                value: { kind: "Variable", name: { kind: "Name", value: "content" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SaveSessionGroupFileMutation, SaveSessionGroupFileMutationVariables>;
export const CommitSessionGroupFileChangesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CommitSessionGroupFileChanges" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "message" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "commitSessionGroupFileChanges" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "message" },
                value: { kind: "Variable", name: { kind: "Name", value: "message" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CommitSessionGroupFileChangesMutation,
  CommitSessionGroupFileChangesMutationVariables
>;
export const SessionGroupWorktreeChangesForCommitButtonDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupWorktreeChangesForCommitButton" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupWorktreeChanges" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "totalCount" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionGroupWorktreeChangesForCommitButtonQuery,
  SessionGroupWorktreeChangesForCommitButtonQueryVariables
>;
export const ApproveArtifactDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApproveArtifact" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "artifactId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "action" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ArtifactApprovalAction" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "prompt" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "approveArtifact" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "artifactId" },
                value: { kind: "Variable", name: { kind: "Name", value: "artifactId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "action" },
                value: { kind: "Variable", name: { kind: "Name", value: "action" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "prompt" },
                value: { kind: "Variable", name: { kind: "Name", value: "prompt" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "implementationSession" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApproveArtifactMutation, ApproveArtifactMutationVariables>;
export const SessionDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "session" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                { kind: "Field", name: { kind: "Name", value: "tool" } },
                { kind: "Field", name: { kind: "Name", value: "model" } },
                { kind: "Field", name: { kind: "Name", value: "reasoningEffort" } },
                { kind: "Field", name: { kind: "Name", value: "hosting" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "branch" } },
                { kind: "Field", name: { kind: "Name", value: "workdir" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                { kind: "Field", name: { kind: "Name", value: "inputTokens" } },
                { kind: "Field", name: { kind: "Name", value: "outputTokens" } },
                { kind: "Field", name: { kind: "Name", value: "cacheReadTokens" } },
                { kind: "Field", name: { kind: "Name", value: "cacheCreationTokens" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "connection" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "state" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                      { kind: "Field", name: { kind: "Name", value: "lastError" } },
                      { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                      { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                      { kind: "Field", name: { kind: "Name", value: "canMove" } },
                      { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "createdBy" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessionGroup" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "branch" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "workdir" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "repo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "applicationConfig" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "setupScripts" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "id" } },
                                        { kind: "Field", name: { kind: "Name", value: "name" } },
                                        { kind: "Field", name: { kind: "Name", value: "command" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "workingDirectory" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "env" },
                                          selectionSet: {
                                            kind: "SelectionSet",
                                            selections: [
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "key" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "secretName" },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "applications" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "id" } },
                                        { kind: "Field", name: { kind: "Name", value: "name" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "processes" },
                                          selectionSet: {
                                            kind: "SelectionSet",
                                            selections: [
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "id" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "name" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "command" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "workingDirectory" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "env" },
                                                selectionSet: {
                                                  kind: "SelectionSet",
                                                  selections: [
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "key" },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "secretName" },
                                                    },
                                                  ],
                                                },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "required" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "ports" },
                                                selectionSet: {
                                                  kind: "SelectionSet",
                                                  selections: [
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "id" },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "label" },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "port" },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "protocol" },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: {
                                                        kind: "Name",
                                                        value: "defaultForwardingEnabled",
                                                      },
                                                    },
                                                    {
                                                      kind: "Field",
                                                      name: { kind: "Name", value: "healthPath" },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "connection" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "state" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                            { kind: "Field", name: { kind: "Name", value: "lastError" } },
                            { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                            { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                            { kind: "Field", name: { kind: "Name", value: "canMove" } },
                            { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "setupStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "setupError" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "queuedMessages" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                      { kind: "Field", name: { kind: "Name", value: "text" } },
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "imageKeys" },
                        name: { kind: "Name", value: "attachmentKeys" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "interactionMode" } },
                      { kind: "Field", name: { kind: "Name", value: "position" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "artifacts" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "organizationId" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "key" } },
                      { kind: "Field", name: { kind: "Name", value: "bundleDigest" } },
                      { kind: "Field", name: { kind: "Name", value: "byteSize" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "manifest" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "schemaVersion" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "files" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "path" } },
                                  { kind: "Field", name: { kind: "Name", value: "mediaType" } },
                                  { kind: "Field", name: { kind: "Name", value: "size" } },
                                  { kind: "Field", name: { kind: "Name", value: "digest" } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionDetailQuery, SessionDetailQueryVariables>;
export const HiddenSessionTabsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "HiddenSessionTabs" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "hiddenSessionTabs" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "hiddenAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HiddenSessionTabsQuery, HiddenSessionTabsQueryVariables>;
export const OpenReviewForPullRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "OpenReviewForPullRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "pullRequestUrl" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "openReviewForPullRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "pullRequestUrl" },
                value: { kind: "Variable", name: { kind: "Name", value: "pullRequestUrl" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OpenReviewForPullRequestMutation,
  OpenReviewForPullRequestMutationVariables
>;
export const SessionGroupDetailDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupDetail" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "forkedFromSessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                { kind: "Field", name: { kind: "Name", value: "designSystemVersionId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "owner" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "branch" } },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "workdir" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeAdopted" } },
                { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
                { kind: "Field", name: { kind: "Name", value: "pdfExportStatus" } },
                { kind: "Field", name: { kind: "Name", value: "pdfExportCommitSha" } },
                { kind: "Field", name: { kind: "Name", value: "pdfExportCapturedAt" } },
                { kind: "Field", name: { kind: "Name", value: "pdfExportError" } },
                { kind: "Field", name: { kind: "Name", value: "pdfPageWidth" } },
                { kind: "Field", name: { kind: "Name", value: "pdfPageHeight" } },
                { kind: "Field", name: { kind: "Name", value: "pdfPageUnit" } },
                { kind: "Field", name: { kind: "Name", value: "pdfFormatVersion" } },
                { kind: "Field", name: { kind: "Name", value: "animationPreviewUrl" } },
                { kind: "Field", name: { kind: "Name", value: "animationPreviewStatus" } },
                { kind: "Field", name: { kind: "Name", value: "animationPreviewCommitSha" } },
                { kind: "Field", name: { kind: "Name", value: "animationPreviewCapturedAt" } },
                { kind: "Field", name: { kind: "Name", value: "animationPreviewError" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "defaultBranch" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "connection" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "state" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                      { kind: "Field", name: { kind: "Name", value: "lastError" } },
                      { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                      { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                      { kind: "Field", name: { kind: "Name", value: "canMove" } },
                      { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "setupStatus" } },
                { kind: "Field", name: { kind: "Name", value: "setupError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "tool" } },
                      { kind: "Field", name: { kind: "Name", value: "model" } },
                      { kind: "Field", name: { kind: "Name", value: "reasoningEffort" } },
                      { kind: "Field", name: { kind: "Name", value: "hosting" } },
                      { kind: "Field", name: { kind: "Name", value: "branch" } },
                      { kind: "Field", name: { kind: "Name", value: "workdir" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "inputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "outputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheReadTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheCreationTokens" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "connection" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "state" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                            { kind: "Field", name: { kind: "Name", value: "lastError" } },
                            { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                            { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                            { kind: "Field", name: { kind: "Name", value: "canMove" } },
                            { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "repo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupDetailQuery, SessionGroupDetailQueryVariables>;
export const DesignComposerOptionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignComposerOptions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSystems" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "latestCommitArtifact" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "status" } },
                      { kind: "Field", name: { kind: "Name", value: "packageValid" } },
                      { kind: "Field", name: { kind: "Name", value: "validationSummary" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "commitArtifactStatus" } },
                { kind: "Field", name: { kind: "Name", value: "publishStatus" } },
                { kind: "Field", name: { kind: "Name", value: "activeVersionId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "activeVersion" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "version" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sourceRepo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DesignComposerOptionsQuery, DesignComposerOptionsQueryVariables>;
export const SessionEndpointTrafficEndpointsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionEndpointTrafficEndpoints" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionEndpoints" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "key" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "appConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "processConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "portConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "targetPort" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "accessMode" } },
                { kind: "Field", name: { kind: "Name", value: "trafficCaptureMode" } },
                { kind: "Field", name: { kind: "Name", value: "enabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "disabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "revokedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionEndpointTrafficEndpointsQuery,
  SessionEndpointTrafficEndpointsQueryVariables
>;
export const EndpointTrafficTabDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "EndpointTrafficTab" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "endpointTraffic" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "endpointId" },
                value: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "endpointId" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "durationMs" } },
                { kind: "Field", name: { kind: "Name", value: "requestMethod" } },
                { kind: "Field", name: { kind: "Name", value: "requestPath" } },
                { kind: "Field", name: { kind: "Name", value: "responseStatus" } },
                { kind: "Field", name: { kind: "Name", value: "error" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EndpointTrafficTabQuery, EndpointTrafficTabQueryVariables>;
export const ClearEndpointTrafficTabDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ClearEndpointTrafficTab" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "clearEndpointTraffic" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "endpointId" },
                value: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ClearEndpointTrafficTabMutation,
  ClearEndpointTrafficTabMutationVariables
>;
export const SessionApplicationsStateDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionApplicationsState" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "applicationConfig" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "setupScripts" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  { kind: "Field", name: { kind: "Name", value: "command" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "workingDirectory" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "env" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "key" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "secretName" },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "runScripts" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  { kind: "Field", name: { kind: "Name", value: "command" } },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "applications" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "processes" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "id" } },
                                        { kind: "Field", name: { kind: "Name", value: "name" } },
                                        { kind: "Field", name: { kind: "Name", value: "command" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "workingDirectory" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "env" },
                                          selectionSet: {
                                            kind: "SelectionSet",
                                            selections: [
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "key" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "secretName" },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "required" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "ports" },
                                          selectionSet: {
                                            kind: "SelectionSet",
                                            selections: [
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "id" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "label" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "port" },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "protocol" },
                                              },
                                              {
                                                kind: "Field",
                                                name: {
                                                  kind: "Name",
                                                  value: "defaultForwardingEnabled",
                                                },
                                              },
                                              {
                                                kind: "Field",
                                                name: { kind: "Name", value: "healthPath" },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionApplicationProcesses" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "appConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "processConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "stoppedAt" } },
                { kind: "Field", name: { kind: "Name", value: "exitCode" } },
                { kind: "Field", name: { kind: "Name", value: "lastError" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionSetupScriptRuns" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "scriptConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "command" } },
                { kind: "Field", name: { kind: "Name", value: "workingDirectory" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "exitCode" } },
                { kind: "Field", name: { kind: "Name", value: "outputPreview" } },
                { kind: "Field", name: { kind: "Name", value: "outputTruncated" } },
                { kind: "Field", name: { kind: "Name", value: "lastError" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "completedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionEndpoints" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "key" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "appConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "processConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "portConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "targetPort" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "accessMode" } },
                { kind: "Field", name: { kind: "Name", value: "trafficCaptureMode" } },
                { kind: "Field", name: { kind: "Name", value: "enabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "disabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "revokedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "appDeployments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "repoId" } },
                { kind: "Field", name: { kind: "Name", value: "commitSha" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "target" } },
                { kind: "Field", name: { kind: "Name", value: "spec" } },
                { kind: "Field", name: { kind: "Name", value: "appSlug" } },
                { kind: "Field", name: { kind: "Name", value: "externalJobId" } },
                { kind: "Field", name: { kind: "Name", value: "imageDigest" } },
                { kind: "Field", name: { kind: "Name", value: "staticPrefix" } },
                { kind: "Field", name: { kind: "Name", value: "serviceName" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "errorMessage" } },
                { kind: "Field", name: { kind: "Name", value: "queuedAt" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "completedAt" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionApplicationsStateQuery, SessionApplicationsStateQueryVariables>;
export const SessionApplicationProcessLogsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionApplicationProcessLogs" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "processId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionApplicationLogs" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "processId" },
                value: { kind: "Variable", name: { kind: "Name", value: "processId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "processId" } },
                { kind: "Field", name: { kind: "Name", value: "stream" } },
                { kind: "Field", name: { kind: "Name", value: "data" } },
                { kind: "Field", name: { kind: "Name", value: "sequence" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionApplicationProcessLogsQuery,
  SessionApplicationProcessLogsQueryVariables
>;
export const RunSessionGroupSetupScriptDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RunSessionGroupSetupScript" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "scriptId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "runSessionGroupSetupScript" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "scriptId" },
                value: { kind: "Variable", name: { kind: "Name", value: "scriptId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RunSessionGroupSetupScriptMutation,
  RunSessionGroupSetupScriptMutationVariables
>;
export const StartSessionProcessDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartSessionProcess" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "appConfigId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "processConfigId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startSessionProcess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "appConfigId" },
                value: { kind: "Variable", name: { kind: "Name", value: "appConfigId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "processConfigId" },
                value: { kind: "Variable", name: { kind: "Name", value: "processConfigId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<StartSessionProcessMutation, StartSessionProcessMutationVariables>;
export const StopSessionProcessDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StopSessionProcess" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "appConfigId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "processConfigId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "stopSessionProcess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "appConfigId" },
                value: { kind: "Variable", name: { kind: "Name", value: "appConfigId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "processConfigId" },
                value: { kind: "Variable", name: { kind: "Name", value: "processConfigId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<StopSessionProcessMutation, StopSessionProcessMutationVariables>;
export const EnableSessionEndpointForwardingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EnableSessionEndpointForwarding" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "accessMode" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SessionEndpointAccessMode" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "enableSessionEndpointForwarding" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "endpointId" },
                value: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "accessMode" },
                value: { kind: "Variable", name: { kind: "Name", value: "accessMode" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EnableSessionEndpointForwardingMutation,
  EnableSessionEndpointForwardingMutationVariables
>;
export const DisableSessionEndpointForwardingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DisableSessionEndpointForwarding" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "disableSessionEndpointForwarding" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "endpointId" },
                value: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DisableSessionEndpointForwardingMutation,
  DisableSessionEndpointForwardingMutationVariables
>;
export const CreateSessionEndpointPreviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateSessionEndpointPreview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createSessionEndpointPreview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "endpointId" },
                value: { kind: "Variable", name: { kind: "Name", value: "endpointId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateSessionEndpointPreviewMutation,
  CreateSessionEndpointPreviewMutationVariables
>;
export const AppIntegrationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AppIntegrations" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "supportedAppIntegrations" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "capabilities" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "description" } },
                      { kind: "Field", name: { kind: "Name", value: "allowedMethods" } },
                      { kind: "Field", name: { kind: "Name", value: "allowedPathPrefixes" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "integrationConnections" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "ownerUserId" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "lastError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "appIntegrationBindings" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "integrationId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "executionIdentity" } },
                { kind: "Field", name: { kind: "Name", value: "sharedConnectionId" } },
                { kind: "Field", name: { kind: "Name", value: "allowedMethods" } },
                { kind: "Field", name: { kind: "Name", value: "allowedPathPrefixes" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AppIntegrationsQuery, AppIntegrationsQueryVariables>;
export const UpsertAppIntegrationBindingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpsertAppIntegrationBinding" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpsertAppIntegrationBindingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "upsertAppIntegrationBinding" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "integrationId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "executionIdentity" } },
                { kind: "Field", name: { kind: "Name", value: "sharedConnectionId" } },
                { kind: "Field", name: { kind: "Name", value: "allowedMethods" } },
                { kind: "Field", name: { kind: "Name", value: "allowedPathPrefixes" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpsertAppIntegrationBindingMutation,
  UpsertAppIntegrationBindingMutationVariables
>;
export const DeleteAppIntegrationBindingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAppIntegrationBinding" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAppIntegrationBinding" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAppIntegrationBindingMutation,
  DeleteAppIntegrationBindingMutationVariables
>;
export const UpdatePdfFormatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdatePdfFormat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "width" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "height" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "unit" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updatePdfSessionFormat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "width" },
                value: { kind: "Variable", name: { kind: "Name", value: "width" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "height" },
                value: { kind: "Variable", name: { kind: "Name", value: "height" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "unit" },
                value: { kind: "Variable", name: { kind: "Name", value: "unit" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UpdatePdfFormatMutation, UpdatePdfFormatMutationVariables>;
export const RequestPdfExportDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RequestPdfExport" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "requestPdfSessionExport" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RequestPdfExportMutation, RequestPdfExportMutationVariables>;
export const PdfSessionDownloadUrlDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "PdfSessionDownloadUrl" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "pdfSessionDownloadUrl" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PdfSessionDownloadUrlQuery, PdfSessionDownloadUrlQueryVariables>;
export const AppPreviewStateDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AppPreviewState" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "includePdf" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionEndpoints" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "appConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "processConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "portConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "targetPort" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "accessMode" } },
                { kind: "Field", name: { kind: "Name", value: "trafficCaptureMode" } },
                { kind: "Field", name: { kind: "Name", value: "enabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "disabledAt" } },
                { kind: "Field", name: { kind: "Name", value: "revokedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionApplicationProcesses" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "appConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "processConfigId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                { kind: "Field", name: { kind: "Name", value: "startedAt" } },
                { kind: "Field", name: { kind: "Name", value: "stoppedAt" } },
                { kind: "Field", name: { kind: "Name", value: "exitCode" } },
                { kind: "Field", name: { kind: "Name", value: "lastError" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "appDeployments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pdfSessionPreviewUrl" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            directives: [
              {
                kind: "Directive",
                name: { kind: "Name", value: "include" },
                arguments: [
                  {
                    kind: "Argument",
                    name: { kind: "Name", value: "if" },
                    value: { kind: "Variable", name: { kind: "Name", value: "includePdf" } },
                  },
                ],
              },
            ],
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pdfSessionDownloadUrl" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            directives: [
              {
                kind: "Directive",
                name: { kind: "Name", value: "include" },
                arguments: [
                  {
                    kind: "Argument",
                    name: { kind: "Name", value: "if" },
                    value: { kind: "Variable", name: { kind: "Name", value: "includePdf" } },
                  },
                ],
              },
            ],
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "designPreviewUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AppPreviewStateQuery, AppPreviewStateQueryVariables>;
export const SetApiTokenFromRecoveryCardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetApiTokenFromRecoveryCard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SetApiTokenInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setApiToken" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "isSet" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetApiTokenFromRecoveryCardMutation,
  SetApiTokenFromRecoveryCardMutationVariables
>;
export const SetCodexCredentialFromRecoveryCardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetCodexCredentialFromRecoveryCard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SetCodexCredentialInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setCodexCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "method" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetCodexCredentialFromRecoveryCardMutation,
  SetCodexCredentialFromRecoveryCardMutationVariables
>;
export const SessionGroupFileTreeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupFileTree" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupFileTree" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "paths" } },
                { kind: "Field", name: { kind: "Name", value: "truncated" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupFileTreeQuery, SessionGroupFileTreeQueryVariables>;
export const SessionGroupDirectoryEntriesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupDirectoryEntries" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "directoryPath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "depth" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupDirectoryEntries" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "directoryPath" },
                value: { kind: "Variable", name: { kind: "Name", value: "directoryPath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "depth" },
                value: { kind: "Variable", name: { kind: "Name", value: "depth" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "isDirectory" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SessionGroupDirectoryEntriesQuery,
  SessionGroupDirectoryEntriesQueryVariables
>;
export const SessionGroupFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionGroupFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroupFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionGroupFilesQuery, SessionGroupFilesQueryVariables>;
export const HideSessionTabDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "HideSessionTab" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "hideSessionTab" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "hiddenAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<HideSessionTabMutation, HideSessionTabMutationVariables>;
export const RestoreSessionTabDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RestoreSessionTab" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "restoreSessionTab" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RestoreSessionTabMutation, RestoreSessionTabMutationVariables>;
export const MyApiTokensDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MyApiTokens" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "myApiTokens" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "isSet" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "myCodexCredential" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "method" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MyApiTokensQuery, MyApiTokensQueryVariables>;
export const SetApiTokenDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetApiToken" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SetApiTokenInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setApiToken" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "isSet" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SetApiTokenMutation, SetApiTokenMutationVariables>;
export const DeleteApiTokenDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteApiToken" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "provider" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ApiTokenProvider" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteApiToken" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "provider" },
                value: { kind: "Variable", name: { kind: "Name", value: "provider" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteApiTokenMutation, DeleteApiTokenMutationVariables>;
export const SetCodexCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetCodexCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SetCodexCredentialInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setCodexCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "method" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SetCodexCredentialMutation, SetCodexCredentialMutationVariables>;
export const DeleteCodexCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteCodexCredential" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [{ kind: "Field", name: { kind: "Name", value: "deleteCodexCredential" } }],
      },
    },
  ],
} as unknown as DocumentNode<DeleteCodexCredentialMutation, DeleteCodexCredentialMutationVariables>;
export const AddOrgMemberDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddOrgMember" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "userId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "role" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "UserRole" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addOrgMember" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: { kind: "Variable", name: { kind: "Name", value: "userId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "role" },
                value: { kind: "Variable", name: { kind: "Name", value: "role" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "user" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "joinedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AddOrgMemberMutation, AddOrgMemberMutationVariables>;
export const RemoveOrgMemberDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RemoveOrgMember" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "userId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeOrgMember" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: { kind: "Variable", name: { kind: "Name", value: "userId" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RemoveOrgMemberMutation, RemoveOrgMemberMutationVariables>;
export const UpdateOrgMemberRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateOrgMemberRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "userId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "role" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "UserRole" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateOrgMemberRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: { kind: "Variable", name: { kind: "Name", value: "userId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "role" },
                value: { kind: "Variable", name: { kind: "Name", value: "role" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "user" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "role" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UpdateOrgMemberRoleMutation, UpdateOrgMemberRoleMutationVariables>;
export const SearchUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SearchUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "query" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "searchUsers" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "query" },
                value: { kind: "Variable", name: { kind: "Name", value: "query" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SearchUsersQuery, SearchUsersQueryVariables>;
export const SettingsReposDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SettingsRepos" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "repos" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                { kind: "Field", name: { kind: "Name", value: "defaultBranch" } },
                { kind: "Field", name: { kind: "Name", value: "webhookActive" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationConfig" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "setupScripts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "command" } },
                            { kind: "Field", name: { kind: "Name", value: "workingDirectory" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "env" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "key" } },
                                  { kind: "Field", name: { kind: "Name", value: "secretName" } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "runScripts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "command" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "applications" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "processes" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  { kind: "Field", name: { kind: "Name", value: "command" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "workingDirectory" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "env" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "key" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "secretName" },
                                        },
                                      ],
                                    },
                                  },
                                  { kind: "Field", name: { kind: "Name", value: "required" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "ports" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "id" } },
                                        { kind: "Field", name: { kind: "Name", value: "label" } },
                                        { kind: "Field", name: { kind: "Name", value: "port" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "protocol" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "defaultForwardingEnabled" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "healthPath" },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SettingsReposQuery, SettingsReposQueryVariables>;
export const AgentEnvironmentsSettingsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AgentEnvironmentsSettings" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "agentEnvironments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "orgId" },
                value: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "adapterType" } },
                { kind: "Field", name: { kind: "Name", value: "config" } },
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "isDefault" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "repos" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                { kind: "Field", name: { kind: "Name", value: "defaultBranch" } },
                { kind: "Field", name: { kind: "Name", value: "webhookActive" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "orgSecrets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "orgId" },
                value: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "myBridgeRuntimes" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "instanceId" } },
                { kind: "Field", name: { kind: "Name", value: "label" } },
                { kind: "Field", name: { kind: "Name", value: "hostingMode" } },
                { kind: "Field", name: { kind: "Name", value: "connected" } },
                { kind: "Field", name: { kind: "Name", value: "registeredRepoIds" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AgentEnvironmentsSettingsQuery,
  AgentEnvironmentsSettingsQueryVariables
>;
export const OrgSecretsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "OrgSecrets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "orgSecrets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "orgId" },
                value: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OrgSecretsQuery, OrgSecretsQueryVariables>;
export const CreateAgentEnvironmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateAgentEnvironment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateAgentEnvironmentInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createAgentEnvironment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "adapterType" } },
                { kind: "Field", name: { kind: "Name", value: "config" } },
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "isDefault" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateAgentEnvironmentMutation,
  CreateAgentEnvironmentMutationVariables
>;
export const UpdateAgentEnvironmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateAgentEnvironment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpdateAgentEnvironmentInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateAgentEnvironment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "adapterType" } },
                { kind: "Field", name: { kind: "Name", value: "config" } },
                { kind: "Field", name: { kind: "Name", value: "enabled" } },
                { kind: "Field", name: { kind: "Name", value: "isDefault" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateAgentEnvironmentMutation,
  UpdateAgentEnvironmentMutationVariables
>;
export const DeleteAgentEnvironmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAgentEnvironment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAgentEnvironment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAgentEnvironmentMutation,
  DeleteAgentEnvironmentMutationVariables
>;
export const TestAgentEnvironmentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "TestAgentEnvironment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "testAgentEnvironment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "ok" } },
                { kind: "Field", name: { kind: "Name", value: "message" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TestAgentEnvironmentMutation, TestAgentEnvironmentMutationVariables>;
export const SetOrgSecretDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetOrgSecret" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "SetOrgSecretInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "setOrgSecret" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "orgId" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SetOrgSecretMutation, SetOrgSecretMutationVariables>;
export const DeleteOrgSecretDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteOrgSecret" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteOrgSecret" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "orgId" },
                value: { kind: "Variable", name: { kind: "Name", value: "orgId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteOrgSecretMutation, DeleteOrgSecretMutationVariables>;
export const IntegrationConnectionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IntegrationConnections" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "nangoIntegrationConfigured" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "supportedAppIntegrations" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "capabilities" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "description" } },
                      { kind: "Field", name: { kind: "Name", value: "allowedMethods" } },
                      { kind: "Field", name: { kind: "Name", value: "allowedPathPrefixes" } },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "integrationConnections" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "ownerUserId" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "providerConfigKey" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "lastError" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<IntegrationConnectionsQuery, IntegrationConnectionsQueryVariables>;
export const CreateNangoConnectSessionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateNangoConnectSession" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNangoConnectSessionInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNangoConnectSession" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "connectLink" } },
                { kind: "Field", name: { kind: "Name", value: "expiresAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateNangoConnectSessionMutation,
  CreateNangoConnectSessionMutationVariables
>;
export const DeleteIntegrationConnectionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteIntegrationConnection" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteIntegrationConnection" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteIntegrationConnectionMutation,
  DeleteIntegrationConnectionMutationVariables
>;
export const CreateRepoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateRepo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateRepoInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createRepo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateRepoMutation, CreateRepoMutationVariables>;
export const CreateDmDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateDM" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateChatInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateDmMutation, CreateDmMutationVariables>;
export const AppSessionGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AppSessionGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "appSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "connection" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AppSessionGroupsQuery, AppSessionGroupsQueryVariables>;
export const AllChannelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AllChannels" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channels" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                { kind: "Field", name: { kind: "Name", value: "memberCount" } },
                { kind: "Field", name: { kind: "Name", value: "viewerIsMember" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AllChannelsQuery, AllChannelsQueryVariables>;
export const JoinChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "JoinChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "joinChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<JoinChannelMutation, JoinChannelMutationVariables>;
export const LeaveChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "LeaveChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "leaveChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LeaveChannelMutation, LeaveChannelMutationVariables>;
export const UpdateChannelGroupCollapseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateChannelGroupCollapse" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "UpdateChannelGroupInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateChannelGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateChannelGroupCollapseMutation,
  UpdateChannelGroupCollapseMutationVariables
>;
export const CreateChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateChannelInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateChannelMutation, CreateChannelMutationVariables>;
export const CreateChannelGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateChannelGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateChannelGroupInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createChannelGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateChannelGroupMutation, CreateChannelGroupMutationVariables>;
export const CreateChatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateChat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "CreateChatInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateChatMutation, CreateChatMutationVariables>;
export const DesignSessionGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignSessionGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designSessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "connection" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "state" } }],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DesignSessionGroupsQuery, DesignSessionGroupsQueryVariables>;
export const RenameChannelGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RenameChannelGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "UpdateChannelGroupInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateChannelGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RenameChannelGroupMutation, RenameChannelGroupMutationVariables>;
export const DeleteChannelGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteChannelGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteChannelGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteChannelGroupMutation, DeleteChannelGroupMutationVariables>;
export const TicketsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Tickets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "tickets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "priority" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "assignees" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "labels" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "createdBy" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TicketsQuery, TicketsQueryVariables>;
export const MoveChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MoveChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "MoveChannelInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "moveChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MoveChannelMutation, MoveChannelMutationVariables>;
export const UpdateChannelGroupPositionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateChannelGroupPosition" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "UpdateChannelGroupInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateChannelGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateChannelGroupPositionMutation,
  UpdateChannelGroupPositionMutationVariables
>;
export const ReorderChannelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReorderChannels" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "input" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ReorderChannelsInput" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reorderChannels" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: { kind: "Variable", name: { kind: "Name", value: "input" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReorderChannelsMutation, ReorderChannelsMutationVariables>;
export const ChannelMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChannelMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "before" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channelMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "before" },
                value: { kind: "Variable", name: { kind: "Name", value: "before" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "channelId" } },
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "html" } },
                { kind: "Field", name: { kind: "Name", value: "mentions" } },
                { kind: "Field", name: { kind: "Name", value: "parentMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "replyCount" } },
                { kind: "Field", name: { kind: "Name", value: "latestReplyAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "threadRepliers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChannelMessagesQuery, ChannelMessagesQueryVariables>;
export const ChannelEventsForMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "ChannelEventsForMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "types" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channelEvents" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "types" },
                value: { kind: "Variable", name: { kind: "Name", value: "types" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChannelEventsForMessagesSubscription,
  ChannelEventsForMessagesSubscriptionVariables
>;
export const ChatMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "before" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "before" },
                value: { kind: "Variable", name: { kind: "Name", value: "before" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "html" } },
                { kind: "Field", name: { kind: "Name", value: "mentions" } },
                { kind: "Field", name: { kind: "Name", value: "parentMessageId" } },
                { kind: "Field", name: { kind: "Name", value: "replyCount" } },
                { kind: "Field", name: { kind: "Name", value: "latestReplyAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "threadRepliers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                { kind: "Field", name: { kind: "Name", value: "editedAt" } },
                { kind: "Field", name: { kind: "Name", value: "deletedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatMessagesQuery, ChatMessagesQueryVariables>;
export const ChatEventsSubscriptionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "ChatEventsSubscription" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "types" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chatEvents" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: { kind: "Variable", name: { kind: "Name", value: "chatId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "types" },
                value: { kind: "Variable", name: { kind: "Name", value: "types" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ChatEventsSubscriptionSubscription,
  ChatEventsSubscriptionSubscriptionVariables
>;
export const OrgEventsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OrgEvents" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "orgEvents" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OrgEventsSubscription, OrgEventsSubscriptionVariables>;
export const ReviewEventsLiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "ReviewEventsLive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "reviewId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewEvents" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewId" },
                value: { kind: "Variable", name: { kind: "Name", value: "reviewId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReviewEventsLiveSubscription, ReviewEventsLiveSubscriptionVariables>;
export const SearchMessagesPageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SearchMessagesPage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "query" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "searchMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "query" },
                value: { kind: "Variable", name: { kind: "Name", value: "query" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "channelId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionId" } },
                { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SearchMessagesPageQuery, SearchMessagesPageQueryVariables>;
export const SessionTimelineDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionTimeline" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "before" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "beforeEventId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionTimeline" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "before" },
                value: { kind: "Variable", name: { kind: "Name", value: "before" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "beforeEventId" },
                value: { kind: "Variable", name: { kind: "Name", value: "beforeEventId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "excludePayloadTypes" },
                value: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "mode" } },
                { kind: "Field", name: { kind: "Name", value: "hasOlder" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "event" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                            { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                            { kind: "Field", name: { kind: "Name", value: "eventType" } },
                            { kind: "Field", name: { kind: "Name", value: "payload" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "actor" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "type" } },
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                                ],
                              },
                            },
                            { kind: "Field", name: { kind: "Name", value: "parentId" } },
                            { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                            { kind: "Field", name: { kind: "Name", value: "metadata" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "collapsed" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "startEventId" } },
                            { kind: "Field", name: { kind: "Name", value: "startTimestamp" } },
                            { kind: "Field", name: { kind: "Name", value: "endEventId" } },
                            { kind: "Field", name: { kind: "Name", value: "endTimestamp" } },
                            { kind: "Field", name: { kind: "Name", value: "actionCount" } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionTimelineQuery, SessionTimelineQueryVariables>;
export const SessionEventsAroundEventDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionEventsAroundEvent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "eventId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionEventsAroundEvent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "eventId" },
                value: { kind: "Variable", name: { kind: "Name", value: "eventId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "excludePayloadTypes" },
                value: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionEventsAroundEventQuery, SessionEventsAroundEventQueryVariables>;
export const SessionEventsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionEvents" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "scope" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ScopeInput" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "after" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "afterEventId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "before" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "beforeEventId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "events" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "scope" },
                value: { kind: "Variable", name: { kind: "Name", value: "scope" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "after" },
                value: { kind: "Variable", name: { kind: "Name", value: "after" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "afterEventId" },
                value: { kind: "Variable", name: { kind: "Name", value: "afterEventId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "before" },
                value: { kind: "Variable", name: { kind: "Name", value: "before" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "beforeEventId" },
                value: { kind: "Variable", name: { kind: "Name", value: "beforeEventId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "excludePayloadTypes" },
                value: { kind: "Variable", name: { kind: "Name", value: "excludePayloadTypes" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionEventsQuery, SessionEventsQueryVariables>;
export const SessionEventsLiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "SessionEventsLive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionEvents" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "scopeType" } },
                { kind: "Field", name: { kind: "Name", value: "scopeId" } },
                { kind: "Field", name: { kind: "Name", value: "eventType" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "parentId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                { kind: "Field", name: { kind: "Name", value: "metadata" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionEventsLiveSubscription, SessionEventsLiveSubscriptionVariables>;
export const SessionMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "before" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "DateTime" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "beforeMessageId" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "limit" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "before" },
                value: { kind: "Variable", name: { kind: "Name", value: "before" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "beforeMessageId" },
                value: { kind: "Variable", name: { kind: "Name", value: "beforeMessageId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "Variable", name: { kind: "Name", value: "limit" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "attachments" } },
                { kind: "Field", name: { kind: "Name", value: "sourceEventId" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionMessagesQuery, SessionMessagesQueryVariables>;
export const SessionPromptIndexDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SessionPromptIndex" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionPromptIndex" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "eventId" } },
                { kind: "Field", name: { kind: "Name", value: "timestamp" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "actor" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "preview" } },
                { kind: "Field", name: { kind: "Name", value: "imageCount" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SessionPromptIndexQuery, SessionPromptIndexQueryVariables>;
export const ChannelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Channels" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "memberOnly" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channels" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "memberOnly" },
                value: { kind: "Variable", name: { kind: "Name", value: "memberOnly" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "groupId" } },
                { kind: "Field", name: { kind: "Name", value: "baseBranch" } },
                { kind: "Field", name: { kind: "Name", value: "setupScript" } },
                { kind: "Field", name: { kind: "Name", value: "runScripts" } },
                { kind: "Field", name: { kind: "Name", value: "viewerIsMember" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChannelsQuery, ChannelsQueryVariables>;
export const ChannelGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChannelGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channelGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "isCollapsed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChannelGroupsQuery, ChannelGroupsQueryVariables>;
export const ReposDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Repos" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "repos" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                { kind: "Field", name: { kind: "Name", value: "defaultBranch" } },
                { kind: "Field", name: { kind: "Name", value: "webhookActive" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationConfig" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "setupScripts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "command" } },
                            { kind: "Field", name: { kind: "Name", value: "workingDirectory" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "env" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "key" } },
                                  { kind: "Field", name: { kind: "Name", value: "secretName" } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "runScripts" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "command" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "applications" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "processes" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  { kind: "Field", name: { kind: "Name", value: "id" } },
                                  { kind: "Field", name: { kind: "Name", value: "name" } },
                                  { kind: "Field", name: { kind: "Name", value: "command" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "workingDirectory" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "env" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "key" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "secretName" },
                                        },
                                      ],
                                    },
                                  },
                                  { kind: "Field", name: { kind: "Name", value: "required" } },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "ports" },
                                    selectionSet: {
                                      kind: "SelectionSet",
                                      selections: [
                                        { kind: "Field", name: { kind: "Name", value: "id" } },
                                        { kind: "Field", name: { kind: "Name", value: "label" } },
                                        { kind: "Field", name: { kind: "Name", value: "port" } },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "protocol" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "defaultForwardingEnabled" },
                                        },
                                        {
                                          kind: "Field",
                                          name: { kind: "Name", value: "healthPath" },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ReposQuery, ReposQueryVariables>;
export const ProjectsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Projects" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "projects" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ProjectsQuery, ProjectsQueryVariables>;
export const ChatsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Chats" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "chats" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "members" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "user" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "joinedAt" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatsQuery, ChatsQueryVariables>;
export const InboxItemsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InboxItems" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "inboxItems" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "itemType" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "summary" } },
                { kind: "Field", name: { kind: "Name", value: "payload" } },
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "sourceType" } },
                { kind: "Field", name: { kind: "Name", value: "sourceId" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "resolvedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<InboxItemsQuery, InboxItemsQueryVariables>;
export const SidebarSessionGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SidebarSessionGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "archived" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "includeActiveMerged" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessionGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "archived" },
                value: { kind: "Variable", name: { kind: "Name", value: "archived" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeActiveMerged" },
                value: { kind: "Variable", name: { kind: "Name", value: "includeActiveMerged" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "owner" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                { kind: "Field", name: { kind: "Name", value: "archivedAt" } },
                { kind: "Field", name: { kind: "Name", value: "setupStatus" } },
                { kind: "Field", name: { kind: "Name", value: "setupError" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "channel" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "branch" } },
                { kind: "Field", name: { kind: "Name", value: "workdir" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "connection" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "state" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                      { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                      { kind: "Field", name: { kind: "Name", value: "lastError" } },
                      { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                      { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                      { kind: "Field", name: { kind: "Name", value: "canMove" } },
                      { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sessions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "agentStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionStatus" } },
                      { kind: "Field", name: { kind: "Name", value: "tool" } },
                      { kind: "Field", name: { kind: "Name", value: "model" } },
                      { kind: "Field", name: { kind: "Name", value: "reasoningEffort" } },
                      { kind: "Field", name: { kind: "Name", value: "hosting" } },
                      { kind: "Field", name: { kind: "Name", value: "branch" } },
                      { kind: "Field", name: { kind: "Name", value: "workdir" } },
                      { kind: "Field", name: { kind: "Name", value: "prUrl" } },
                      { kind: "Field", name: { kind: "Name", value: "worktreeDeleted" } },
                      { kind: "Field", name: { kind: "Name", value: "sessionGroupId" } },
                      { kind: "Field", name: { kind: "Name", value: "lastUserMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "lastMessageAt" } },
                      { kind: "Field", name: { kind: "Name", value: "inputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "outputTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheReadTokens" } },
                      { kind: "Field", name: { kind: "Name", value: "cacheCreationTokens" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "connection" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "state" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeInstanceId" } },
                            { kind: "Field", name: { kind: "Name", value: "runtimeLabel" } },
                            { kind: "Field", name: { kind: "Name", value: "lastError" } },
                            { kind: "Field", name: { kind: "Name", value: "retryCount" } },
                            { kind: "Field", name: { kind: "Name", value: "canRetry" } },
                            { kind: "Field", name: { kind: "Name", value: "canMove" } },
                            { kind: "Field", name: { kind: "Name", value: "autoRetryable" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                            { kind: "Field", name: { kind: "Name", value: "avatarUrl" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "repo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            { kind: "Field", name: { kind: "Name", value: "id" } },
                            { kind: "Field", name: { kind: "Name", value: "name" } },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                      { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SidebarSessionGroupsQuery, SidebarSessionGroupsQueryVariables>;
export const JoinProjectDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "JoinProject" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "joinChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channelId" },
                value: { kind: "Variable", name: { kind: "Name", value: "channelId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<JoinProjectMutation, JoinProjectMutationVariables>;
export const SharedChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SharedChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "channel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: { kind: "Variable", name: { kind: "Name", value: "id" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "visibility" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "groupId" } },
                { kind: "Field", name: { kind: "Name", value: "baseBranch" } },
                { kind: "Field", name: { kind: "Name", value: "setupScript" } },
                { kind: "Field", name: { kind: "Name", value: "runScripts" } },
                { kind: "Field", name: { kind: "Name", value: "viewerIsMember" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "repo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SharedChannelQuery, SharedChannelQueryVariables>;
export const DesignElementEditorStyleSourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignElementEditorStyleSource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "elementId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designElementStyleSource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "elementId" },
                value: { kind: "Variable", name: { kind: "Name", value: "elementId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sourceHash" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "styles" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "color" } },
                      { kind: "Field", name: { kind: "Name", value: "backgroundColor" } },
                      { kind: "Field", name: { kind: "Name", value: "fontFamily" } },
                      { kind: "Field", name: { kind: "Name", value: "fontSize" } },
                      { kind: "Field", name: { kind: "Name", value: "fontWeight" } },
                      { kind: "Field", name: { kind: "Name", value: "fontStyle" } },
                      { kind: "Field", name: { kind: "Name", value: "textDecoration" } },
                      { kind: "Field", name: { kind: "Name", value: "textAlign" } },
                      { kind: "Field", name: { kind: "Name", value: "lineHeight" } },
                      { kind: "Field", name: { kind: "Name", value: "letterSpacing" } },
                      { kind: "Field", name: { kind: "Name", value: "textTransform" } },
                      { kind: "Field", name: { kind: "Name", value: "width" } },
                      { kind: "Field", name: { kind: "Name", value: "height" } },
                      { kind: "Field", name: { kind: "Name", value: "minWidth" } },
                      { kind: "Field", name: { kind: "Name", value: "maxWidth" } },
                      { kind: "Field", name: { kind: "Name", value: "minHeight" } },
                      { kind: "Field", name: { kind: "Name", value: "maxHeight" } },
                      { kind: "Field", name: { kind: "Name", value: "flexGrow" } },
                      { kind: "Field", name: { kind: "Name", value: "alignSelf" } },
                      { kind: "Field", name: { kind: "Name", value: "position" } },
                      { kind: "Field", name: { kind: "Name", value: "top" } },
                      { kind: "Field", name: { kind: "Name", value: "right" } },
                      { kind: "Field", name: { kind: "Name", value: "bottom" } },
                      { kind: "Field", name: { kind: "Name", value: "left" } },
                      { kind: "Field", name: { kind: "Name", value: "zIndex" } },
                      { kind: "Field", name: { kind: "Name", value: "display" } },
                      { kind: "Field", name: { kind: "Name", value: "flexDirection" } },
                      { kind: "Field", name: { kind: "Name", value: "justifyContent" } },
                      { kind: "Field", name: { kind: "Name", value: "alignItems" } },
                      { kind: "Field", name: { kind: "Name", value: "gap" } },
                      { kind: "Field", name: { kind: "Name", value: "borderRadius" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingX" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingY" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingTop" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingRight" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingBottom" } },
                      { kind: "Field", name: { kind: "Name", value: "paddingLeft" } },
                      { kind: "Field", name: { kind: "Name", value: "marginTop" } },
                      { kind: "Field", name: { kind: "Name", value: "marginRight" } },
                      { kind: "Field", name: { kind: "Name", value: "marginBottom" } },
                      { kind: "Field", name: { kind: "Name", value: "marginLeft" } },
                      { kind: "Field", name: { kind: "Name", value: "opacity" } },
                      { kind: "Field", name: { kind: "Name", value: "overflow" } },
                      { kind: "Field", name: { kind: "Name", value: "objectFit" } },
                      { kind: "Field", name: { kind: "Name", value: "borderColor" } },
                      { kind: "Field", name: { kind: "Name", value: "borderWidth" } },
                      { kind: "Field", name: { kind: "Name", value: "borderStyle" } },
                      { kind: "Field", name: { kind: "Name", value: "cursor" } },
                      { kind: "Field", name: { kind: "Name", value: "pointerEvents" } },
                      { kind: "Field", name: { kind: "Name", value: "whiteSpace" } },
                      { kind: "Field", name: { kind: "Name", value: "textOverflow" } },
                      { kind: "Field", name: { kind: "Name", value: "boxSizing" } },
                      { kind: "Field", name: { kind: "Name", value: "aspectRatio" } },
                      { kind: "Field", name: { kind: "Name", value: "boxShadow" } },
                      { kind: "Field", name: { kind: "Name", value: "textShadow" } },
                      { kind: "Field", name: { kind: "Name", value: "transform" } },
                      { kind: "Field", name: { kind: "Name", value: "filter" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DesignElementEditorStyleSourceQuery,
  DesignElementEditorStyleSourceQueryVariables
>;
export const DesignElementEditorTextSourceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DesignElementEditorTextSource" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "elementId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "designElementTextSource" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filePath" },
                value: { kind: "Variable", name: { kind: "Name", value: "filePath" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "elementId" },
                value: { kind: "Variable", name: { kind: "Name", value: "elementId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "text" } },
                { kind: "Field", name: { kind: "Name", value: "sourceHash" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DesignElementEditorTextSourceQuery,
  DesignElementEditorTextSourceQueryVariables
>;
export const SaveManualElementEditsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveManualElementEdits" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "inputs" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ManualElementEditInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "saveManualElementEdits" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sessionGroupId" },
                value: { kind: "Variable", name: { kind: "Name", value: "sessionGroupId" } },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "inputs" },
                value: { kind: "Variable", name: { kind: "Name", value: "inputs" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "commitSha" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SaveManualElementEditsMutation,
  SaveManualElementEditsMutationVariables
>;
export const OnboardingReposDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "OnboardingRepos" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "repos" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "provider" } },
                { kind: "Field", name: { kind: "Name", value: "remoteUrl" } },
                { kind: "Field", name: { kind: "Name", value: "defaultBranch" } },
                { kind: "Field", name: { kind: "Name", value: "webhookActive" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OnboardingReposQuery, OnboardingReposQueryVariables>;
export const OnboardingSessionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "OnboardingSessions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sessions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "organizationId" },
                value: { kind: "Variable", name: { kind: "Name", value: "organizationId" } },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "id" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OnboardingSessionsQuery, OnboardingSessionsQueryVariables>;
