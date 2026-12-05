import type { SessionPullRequestStatus } from "@trace/gql";
import { prisma } from "../lib/db.js";
import { visibleSessionGroupWhere } from "./access.js";
import { apiTokenService } from "./api-token.js";

type JsonRecord = Record<string, unknown>;

function record(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : null;
}

function status(prUrl: string): SessionPullRequestStatus {
  return { prUrl, review: "unknown", checks: "unknown" };
}

function parseStatus(value: unknown, prUrl: string): SessionPullRequestStatus {
  const result = status(prUrl);
  const pr = record(record(record(record(value)?.data)?.repository)?.pullRequest);
  if (!pr) return result;
  if (pr.reviewDecision === "APPROVED") result.review = "approved";
  else if (pr.reviewDecision === "CHANGES_REQUESTED") result.review = "changes_requested";
  else if (pr.reviewDecision === "REVIEW_REQUIRED") result.review = "pending";
  const checkState = record(pr.statusCheckRollup)?.state;
  if (checkState === "SUCCESS") result.checks = "success";
  else if (checkState === "FAILURE" || checkState === "ERROR") result.checks = "failure";
  else if (checkState === "PENDING" || checkState === "EXPECTED") result.checks = "pending";
  return result;
}

export const sessionPullRequestService = {
  async getStatuses(
    ids: string[],
    organizationId: string,
    userId: string,
  ): Promise<SessionPullRequestStatus[]> {
    const uniqueIds = [...new Set(ids)];
    if (uniqueIds.length > 100) throw new Error("At most 100 workspaces may be requested");
    if (!uniqueIds.length) return [];
    const groups = await prisma.sessionGroup.findMany({
      where: { id: { in: uniqueIds }, organizationId, ...visibleSessionGroupWhere(userId) },
      select: { prUrl: true },
    });
    if (groups.length !== uniqueIds.length) throw new Error("Not authorized for this session group");
    const urls = [...new Set(groups.flatMap((group) => (group.prUrl ? [group.prUrl] : [])))];
    const results = new Map(urls.map((prUrl) => [prUrl, status(prUrl)]));
    const token = (await apiTokenService.getDecryptedTokens(userId)).github;
    if (!token) return [...results.values()];
    for (const prUrl of urls) {
      const match = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)\/?$/.exec(prUrl);
      if (!match) continue;
      try {
        const response = await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          signal: AbortSignal.timeout(10_000),
          body: JSON.stringify({
            query: `query($owner: String!, $repo: String!, $number: Int!) { repository(owner: $owner, name: $repo) { pullRequest(number: $number) { reviewDecision statusCheckRollup { state } } } }`,
            variables: { owner: match[1], repo: match[2], number: Number(match[3]) },
          }),
        });
        if (response.ok) results.set(prUrl, parseStatus(await response.json(), prUrl));
      } catch {
        // Keep the unavailable status for this PR and continue the batch.
      }
    }
    return [...results.values()];
  },
};
