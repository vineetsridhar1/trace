import React, { createContext } from "react";
import TestRenderer, { act, type ReactTestRenderer } from "react-test-renderer";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SessionSurface } from "./SessionSurface";
import { SessionInputComposer } from "./SessionInputComposer";
import { CloudRuntimeNotice } from "./CloudRuntimeNotice";
import { QueuedMessagesStrip, QueuedMessageComposerEditor } from "./QueuedMessagesStrip";

const session = vi.hoisted(() => ({ state: "connecting", hosting: "cloud" }));
vi.mock("react-native", () => ({
  View: "View",
  useWindowDimensions: () => ({ width: 390, height: 844 }),
  Platform: { OS: "ios" },
  Keyboard: { addListener: () => ({ remove() {} }) },
  StyleSheet: { create: (styles: unknown) => styles, absoluteFillObject: {}, hairlineWidth: 1 },
}));
vi.mock("react-native-bottom-tabs", () => ({ BottomTabBarHeightContext: createContext(0) }));
vi.mock("react-native-keyboard-controller", () => ({ KeyboardStickyView: "KeyboardStickyView" }));
vi.mock("react-native-safe-area-context", () => ({ useSafeAreaInsets: () => ({ bottom: 20 }) }));
vi.mock("expo-symbols", () => ({ SymbolView: "SymbolView" }));
vi.mock("expo-router", () => ({ useFocusEffect: () => undefined }));
vi.mock("@trace/client-core", () => ({
  useEntityField: (_entity: string, _id: string, field: string) => {
    if (field === "sessionGroupId") return "group-1";
    if (field === "name") return "Workspace";
    if (field === "hosting") return session.hosting;
    if (field === "agentStatus") return "active";
    if (field === "connection") return { state: session.state };
    return null;
  },
}));
vi.mock("@/theme", () => ({
  alpha: (color: string) => color,
  useTheme: () => ({
    colors: { background: "#000", border: "#333", foreground: "#fff", destructive: "#f00" },
    spacing: { md: 16, lg: 24 },
  }),
}));
vi.mock("@/components/design-system", () => ({
  Glass: "Glass",
  Text: "Text",
  TraceLoader: "TraceLoader",
}));
vi.mock("@/hooks/useBridgeRuntimeAccess", () => ({
  useBridgeRuntimeAccess: () => ({ access: null, refresh: vi.fn() }),
  isBridgeInteractionAllowed: () => true,
}));
vi.mock("@/hooks/useSessionGroupDetail", () => ({
  useEnsureSessionGroupDetail: () => ({ loading: false }),
}));
vi.mock("@/hooks/useSessionDetail", () => ({ useSessionDetail: () => undefined }));
vi.mock("@/hooks/useSessionPendingInput", () => ({ useSessionPendingInput: () => null }));
vi.mock("@/stores/ui", () => ({
  useMobileUIStore: { getState: () => ({ setActiveSessionId() {}, setActiveSessionGroupId() {} }) },
}));
vi.mock("./SessionInputComposer", () => ({ SessionInputComposer: "SessionInputComposer" }));
vi.mock("./QueuedMessagesStrip", () => ({
  QueuedMessagesStrip: "QueuedMessagesStrip",
  QueuedMessageComposerEditor: "QueuedMessageComposerEditor",
}));
vi.mock("./SessionStream", () => ({ SessionStream: "SessionStream" }));
vi.mock("./SessionErrorCard", () => ({ SessionErrorCard: "SessionErrorCard" }));
vi.mock("./SessionGroupHeader", () => ({ SessionGroupHeader: "SessionGroupHeader" }));
vi.mock("./SessionTabStrip", () => ({ SessionTabStrip: "SessionTabStrip" }));
vi.mock("./ActiveTodoStrip", () => ({ ActiveTodoStrip: "ActiveTodoStrip" }));
vi.mock("./BridgeAccessNotice", () => ({ BridgeAccessNotice: "BridgeAccessNotice" }));
vi.mock("./PendingInputBar", () => ({ PendingInputBar: "PendingInputBar" }));

let view: ReactTestRenderer | undefined;
const renderSurface = () => (
  <SessionSurface sessionId="session-1" onSelectSession={() => undefined} />
);
async function mount(state = "connecting") {
  session.state = state;
  await act(async () => {
    view = TestRenderer.create(renderSurface());
  });
  return view!;
}
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  session.hosting = "cloud";
});
afterEach(async () => {
  await act(async () => view?.unmount());
  view = undefined;
  vi.unstubAllGlobals();
});

describe("SessionSurface cloud startup", () => {
  it.each(["pending", "requested", "provisioning", "booting", "connecting"])(
    "shows the notice, queue and composer during %s",
    async (state) => {
      const surface = await mount(state);
      expect(surface.root.findByType(CloudRuntimeNotice).props.connectionState).toBe(state);
      expect(surface.root.findByType(SessionInputComposer).props.queueOnly).toBe(true);
      expect(surface.root.findByType(QueuedMessagesStrip).props.sessionId).toBe("session-1");
    },
  );

  it.each(["failed", "timed_out", "deprovision_failed"])(
    "keeps the composer hidden during %s",
    async (state) => {
      const surface = await mount(state);
      expect(surface.root.findAllByType(CloudRuntimeNotice)).toHaveLength(1);
      expect(surface.root.findAllByType(SessionInputComposer)).toHaveLength(0);
    },
  );

  it("lets queued messages be edited while the bridge connects", async () => {
    const surface = await mount();
    await act(async () =>
      surface.root.findByType(QueuedMessagesStrip).props.onEditMessage("queued-1"),
    );
    expect(surface.root.findByType(QueuedMessageComposerEditor).props.id).toBe("queued-1");
    expect(surface.root.findAllByType(SessionInputComposer)).toHaveLength(0);
    await act(async () => surface.root.findByType(QueuedMessageComposerEditor).props.onClose());
    expect(surface.root.findByType(SessionInputComposer).props.queueOnly).toBe(true);
  });

  it("returns to the normal composer after connection", async () => {
    const surface = await mount();
    session.state = "connected";
    await act(async () => surface.update(renderSurface()));
    expect(surface.root.findAllByType(CloudRuntimeNotice)).toHaveLength(0);
    expect(surface.root.findByType(SessionInputComposer).props.queueOnly).toBeUndefined();
  });

  it("keeps local sessions on the normal composer", async () => {
    session.hosting = "local";
    const surface = await mount();
    expect(surface.root.findAllByType(CloudRuntimeNotice)).toHaveLength(0);
    expect(surface.root.findByType(SessionInputComposer).props.queueOnly).toBeUndefined();
  });
});
