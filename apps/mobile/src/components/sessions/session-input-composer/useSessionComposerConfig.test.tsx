import React from "react";
import TestRenderer, { act } from "react-test-renderer";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useSessionComposerConfig } from "./useSessionComposerConfig";

// Exercise the source entry point Metro uses, not an old dist build.
vi.mock("@trace/shared", () => import("../../../../../../packages/shared/src/react-native"));
vi.mock("@trace/client-core", () => ({ UPDATE_SESSION_CONFIG_MUTATION: "updateSessionConfig" }));
const mocks = vi.hoisted(() => ({
  mutation: vi.fn(),
  patch: vi.fn(),
  rollback: vi.fn(),
}));
vi.mock("@/lib/urql", () => ({ getClient: () => ({ mutation: mocks.mutation }) }));
vi.mock("@/lib/optimisticEntity", () => ({ applyOptimisticPatch: mocks.patch }));
vi.mock("@/lib/haptics", () => ({ haptic: { error: vi.fn() } }));

type Options = Parameters<typeof useSessionComposerConfig>[0];
let config: ReturnType<typeof useSessionComposerConfig>;
let renderer: TestRenderer.ReactTestRenderer;
function Harness({ options }: { options: Options }) {
  config = useSessionComposerConfig(options);
  return null;
}
async function render(overrides: Partial<Options> = {}) {
  await act(async () => {
    renderer = TestRenderer.create(
      <Harness
        options={{
          connection: null,
          currentTool: "codex",
          hosting: "cloud",
          isNotStarted: true,
          isOptimistic: false,
          model: null,
          reasoningEffort: "ultra",
          sessionId: "session",
          tool: "codex",
          ...overrides,
        }}
      />,
    );
  });
}
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.clearAllMocks();
  mocks.patch.mockReturnValue(mocks.rollback);
  mocks.mutation.mockReturnValue({ toPromise: async () => ({}) });
});
afterEach(async () => {
  if (renderer) await act(async () => renderer.unmount());
  vi.unstubAllGlobals();
});

it("exposes the current Codex catalog and selects its default on mobile", async () => {
  await render();
  expect(config.model).toBe("gpt-6-astra");
  expect(config.modelOptions.map((model) => model.value)).toEqual(
    expect.arrayContaining(["gpt-6.1-sol", "gpt-6-sol", "gpt-6-luna"]),
  );
});
it("exposes Opus 5.5 and its long-context default on mobile", async () => {
  await render({ currentTool: "claude_code", tool: "claude_code" });
  expect(config.model).toBe("claude-opus-5-5[1m]");
  expect(config.modelOptions.map((model) => model.value)).toEqual(
    expect.arrayContaining(["claude-opus-5-5", "claude-opus-5-5[1m]"]),
  );
});
it("resets unsupported effort when switching to Sol 6.1", async () => {
  await render();
  expect(await config.handleModelChange("gpt-6.1-sol")).toBe(true);
  expect(mocks.mutation).toHaveBeenCalledWith("updateSessionConfig", {
    sessionId: "session",
    model: "gpt-6.1-sol",
    reasoningEffort: "medium",
  });
  expect(mocks.patch).toHaveBeenCalledWith("sessions", "session", {
    model: "gpt-6.1-sol",
    reasoningEffort: "medium",
  });
});
it("preserves supported effort and exposes the model-specific maximum", async () => {
  await render({ model: "gpt-6.1-sol", reasoningEffort: "max" });
  expect(config.reasoningEffortOptions.map((effort) => effort.value)).toContain("max");
  expect(config.reasoningEffortOptions.map((effort) => effort.value)).not.toContain("ultra");
  await config.handleModelChange("gpt-6-luna");
  expect(mocks.mutation).toHaveBeenCalledWith("updateSessionConfig", {
    sessionId: "session",
    model: "gpt-6-luna",
    reasoningEffort: "max",
  });
});
it("rolls back optimistic model changes if saving fails", async () => {
  await render();
  mocks.mutation.mockReturnValue({ toPromise: async () => ({ error: new Error("offline") }) });
  expect(await config.handleModelChange("gpt-6-sol")).toBe(false);
  expect(mocks.rollback).toHaveBeenCalledOnce();
});
