import React from "react";
import TestRenderer, { act } from "react-test-renderer";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import RenameWorkspaceScreen from "../../../app/sheets/rename-workspace";

const mocks = vi.hoisted(() => ({
  back: vi.fn(),
  mutation: vi.fn(),
  patch: vi.fn(),
  rollback: vi.fn(),
  alert: vi.fn(),
}));
vi.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ groupId: "group" }),
  useRouter: () => ({ back: mocks.back }),
}));
vi.mock("react-native", () => ({
  Alert: { alert: mocks.alert },
  StyleSheet: { create: (styles: unknown) => styles },
  TextInput: "TextInput",
  View: "View",
}));
vi.mock("@trace/client-core", () => ({
  RENAME_SESSION_GROUP_MUTATION: "rename",
  useEntityField: () => "Original",
}));
vi.mock("@/components/design-system", () => ({
  Button: "Button",
  Sheet: "Sheet",
  Text: "Text",
}));
vi.mock("@/lib/urql", () => ({ getClient: () => ({ mutation: mocks.mutation }) }));
vi.mock("@/lib/optimisticEntity", () => ({ applyOptimisticPatch: mocks.patch }));
vi.mock("@/theme", () => ({
  useTheme: () => ({ colors: {}, radius: {} }),
}));

let renderer: TestRenderer.ReactTestRenderer;
beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.clearAllMocks();
  mocks.patch.mockReturnValue(mocks.rollback);
  mocks.mutation.mockReturnValue({ toPromise: async () => ({}) });
  await act(async () => {
    renderer = TestRenderer.create(<RenameWorkspaceScreen />);
  });
});
afterEach(async () => {
  await act(async () => renderer.unmount());
  vi.unstubAllGlobals();
});
async function enter(value: string) {
  await act(async () =>
    renderer.root.findByProps({ accessibilityLabel: "Workspace name" }).props.onChangeText(value),
  );
}
async function save() {
  await act(async () => renderer.root.findByProps({ title: "Save" }).props.onPress());
}
it("prefills the workspace name and rejects blank names", async () => {
  expect(renderer.root.findByProps({ accessibilityLabel: "Workspace name" }).props.value).toBe(
    "Original",
  );
  await enter("  ");
  expect(renderer.root.findByProps({ title: "Save" }).props.disabled).toBe(true);
  await save();
  expect(mocks.mutation).not.toHaveBeenCalled();
});
it("trims the name, applies an optimistic change, and closes after saving", async () => {
  await enter("  New name  ");
  await save();
  expect(mocks.patch).toHaveBeenCalledWith("sessionGroups", "group", { name: "New name" });
  expect(mocks.mutation).toHaveBeenCalledWith("rename", { id: "group", name: "New name" });
  expect(mocks.back).toHaveBeenCalledOnce();
  expect(mocks.rollback).not.toHaveBeenCalled();
});
it("restores the old name and keeps the sheet open on failure", async () => {
  mocks.mutation.mockReturnValue({ toPromise: async () => ({ error: new Error("offline") }) });
  await enter("New name");
  await save();
  expect(mocks.rollback).toHaveBeenCalledOnce();
  expect(mocks.back).not.toHaveBeenCalled();
  expect(mocks.alert).toHaveBeenCalledWith("Couldn't rename workspace", "offline");
});
