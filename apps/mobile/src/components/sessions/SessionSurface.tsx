import { useCallback, useContext, useEffect, useState } from "react";
import {
  Keyboard,
  Platform,
  StyleSheet,
  View,
  type KeyboardEvent,
  type LayoutChangeEvent,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { BottomTabBarHeightContext } from "react-native-bottom-tabs";
import { KeyboardStickyView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEntityField } from "@trace/client-core";
import { TraceLoader, Text } from "@/components/design-system";
import { ActiveTodoStrip } from "@/components/sessions/ActiveTodoStrip";
import { BridgeAccessNotice } from "@/components/sessions/BridgeAccessNotice";
import {
  CloudRuntimeNotice,
  CLOUD_RUNTIME_BOOTING_STATES,
  getCloudRuntimeLifecycleState,
} from "@/components/sessions/CloudRuntimeNotice";
import { PendingInputBar } from "@/components/sessions/PendingInputBar";
import {
  QueuedMessageComposerEditor,
  QueuedMessagesStrip,
} from "@/components/sessions/QueuedMessagesStrip";
import { SessionErrorCard } from "@/components/sessions/SessionErrorCard";
import { SessionGroupHeader } from "@/components/sessions/SessionGroupHeader";
import { SessionInputComposer } from "@/components/sessions/SessionInputComposer";
import { SessionStream } from "@/components/sessions/SessionStream";
import { SessionTabStrip } from "@/components/sessions/SessionTabStrip";
import { getSessionSurfaceComposerBottomPadding } from "@/components/sessions/session-surface-layout";
import { isBridgeInteractionAllowed, useBridgeRuntimeAccess } from "@/hooks/useBridgeRuntimeAccess";
import { useEnsureSessionGroupDetail } from "@/hooks/useSessionGroupDetail";
import { useSessionDetail } from "@/hooks/useSessionDetail";
import { useSessionPendingInput } from "@/hooks/useSessionPendingInput";
import { useFoldLayout } from "@/hooks/useFoldLayout";
import { useReadableContentInset } from "@/hooks/useReadableContentInset";
import { useTheme } from "@/theme";
import { useMobileUIStore } from "@/stores/ui";

interface SessionSurfaceProps {
  sessionId: string;
  /** Called when the user taps a sibling session in the tab strip. */
  onSelectSession: (sessionId: string) => void;
  /**
   * When true, the SessionGroupHeader and SessionTabStrip are not rendered.
   * The Session Player pulls those into its drag handle so the whole top
   * region responds to pull-down-to-dismiss and the message stream flows
   * behind the glass header.
   */
  hideHeader?: boolean;
  /**
   * Top padding to apply to the message stream's content so the first
   * message starts below an external overlay (e.g. the Session Player's
   * drag-handle + header region) while still allowing content to scroll
   * behind it.
   */
  topInset?: number;
  /** Start stream fetch/subscription work. Disabled while the sheet is closed. */
  loadStreamEvents?: boolean;
  /** Apply fetched/live stream events to state. Delayed until sheet open settles. */
  commitStreamEvents?: boolean;
  /** Mount transcript rows only after outer sheet transitions settle. */
  renderStreamEvents?: boolean;
}

const COMPOSER_KEYBOARD_GAP = 10;
const STREAM_COMPOSER_CLEARANCE = 12;

/**
 * The complete session surface: group header + sibling tab strip + event
 * stream. Rendered both inside the Session Player (§10.8) and by the
 * deep-link stack route, so both paths land on the same composition.
 */
export function SessionSurface({
  sessionId,
  onSelectSession,
  hideHeader = false,
  topInset,
  loadStreamEvents = true,
  commitStreamEvents = true,
  renderStreamEvents = true,
}: SessionSurfaceProps) {
  const theme = useTheme();
  const groupId = useEntityField("sessions", sessionId, "sessionGroupId") as
    | string
    | null
    | undefined;
  const { loading, error } = useEnsureSessionGroupDetail(groupId ?? undefined);
  // Loads per-session details such as queued messages that the group query
  // doesn't surface.
  useSessionDetail(sessionId);
  const groupName = useEntityField("sessionGroups", groupId ?? "", "name") as
    | string
    | null
    | undefined;
  const hosting = useEntityField("sessions", sessionId, "hosting") as string | null | undefined;
  const agentStatus = useEntityField("sessions", sessionId, "agentStatus") as
    | string
    | null
    | undefined;
  const sessionConnection = useEntityField("sessions", sessionId, "connection") as
    | { runtimeInstanceId?: string | null; state?: string | null }
    | null
    | undefined;
  const groupConnection = useEntityField("sessionGroups", groupId ?? "", "connection") as
    | { runtimeInstanceId?: string | null; state?: string | null }
    | null
    | undefined;
  const pendingInput = useSessionPendingInput(sessionId, {
    enabled: renderStreamEvents,
  });
  const runtimeInstanceId =
    sessionConnection?.runtimeInstanceId ?? groupConnection?.runtimeInstanceId ?? null;
  const { access: bridgeAccess, refresh: refreshBridgeAccess } = useBridgeRuntimeAccess(
    runtimeInstanceId,
    groupId ?? null,
  );
  const runtimeLifecycleState = getCloudRuntimeLifecycleState({
    hosting,
    connection: sessionConnection ?? groupConnection,
  });
  const queueWhileStarting =
    runtimeLifecycleState !== null && CLOUD_RUNTIME_BOOTING_STATES.has(runtimeLifecycleState);
  const bridgeLocked =
    agentStatus !== "not_started" &&
    !runtimeLifecycleState &&
    !isBridgeInteractionAllowed(bridgeAccess);
  const insets = useSafeAreaInsets();
  const contentInset = useReadableContentInset();
  const tabBarHeight = useContext(BottomTabBarHeightContext) ?? 0;
  const [composerHeight, setComposerHeight] = useState(0);
  const [editingQueuedMessageId, setEditingQueuedMessageId] = useState<string | null>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [keyboardInset, setKeyboardInset] = useState(0);
  const aboveKeyboardPane = useFoldLayout()?.vertical === false;
  const keyboardCoversPane = keyboardVisible && !aboveKeyboardPane;
  const restingBottomOffset = Math.max(0, tabBarHeight - insets.bottom);
  const handleComposerLayout = useCallback((e: LayoutChangeEvent) => {
    setComposerHeight(e.nativeEvent.layout.height);
  }, []);

  useEffect(() => {
    setEditingQueuedMessageId(null);
  }, [sessionId]);

  useEffect(() => {
    const getKeyboardInset = (e: KeyboardEvent) =>
      Math.max(0, e.endCoordinates.height - insets.bottom);
    const handleShow = (e: KeyboardEvent) => {
      setKeyboardVisible(true);
      setKeyboardInset(getKeyboardInset(e));
    };
    const handleHide = () => {
      setKeyboardVisible(false);
      setKeyboardInset(0);
    };
    const handleChangeFrame = (e: KeyboardEvent) => {
      const nextInset = getKeyboardInset(e);
      setKeyboardVisible(nextInset > 0);
      setKeyboardInset(nextInset);
    };
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const show = Keyboard.addListener(showEvent, handleShow);
    const hide = Keyboard.addListener(hideEvent, handleHide);
    const changeFrame =
      Platform.OS === "ios"
        ? Keyboard.addListener("keyboardWillChangeFrame", handleChangeFrame)
        : null;
    return () => {
      show.remove();
      hide.remove();
      changeFrame?.remove();
    };
  }, [insets.bottom]);
  const streamBottomInset =
    composerHeight +
    (keyboardCoversPane
      ? keyboardInset + COMPOSER_KEYBOARD_GAP + STREAM_COMPOSER_CLEARANCE
      : restingBottomOffset);
  const floatingBottomOffset =
    composerHeight + (keyboardCoversPane ? keyboardInset + COMPOSER_KEYBOARD_GAP : 0);

  useFocusEffect(
    useCallback(() => {
      if (!groupId) return;

      useMobileUIStore.getState().setActiveSessionId(sessionId);
      return () => {
        const current = useMobileUIStore.getState();
        if (current.activeSessionId === sessionId) {
          current.setActiveSessionId(null);
        }
      };
    }, [groupId, sessionId]),
  );

  if (!groupId || (loading && !groupName)) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <TraceLoader size="small" color="mutedForeground" />
      </View>
    );
  }

  if (!groupName) {
    return <SessionSurfaceEmpty message={error ?? "Couldn't load this workspace."} />;
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      {hideHeader ? null : (
        <View style={styles.headerLayer}>
          <SessionGroupHeader groupId={groupId} sessionId={sessionId} />
        </View>
      )}
      {hideHeader ? null : (
        <SessionTabStrip groupId={groupId} activeSessionId={sessionId} onSelect={onSelectSession} />
      )}
      {hideHeader ? null : <ActiveTodoStrip sessionId={sessionId} />}
      <View style={styles.streamWrapper}>
        <SessionStream
          key={sessionId}
          sessionId={sessionId}
          topInset={topInset}
          bottomInset={streamBottomInset}
          floatingBottomOffset={floatingBottomOffset}
          loadEvents={loadStreamEvents}
          commitEvents={commitStreamEvents}
          renderEvents={renderStreamEvents}
        />
      </View>
      <KeyboardStickyView
        enabled={!aboveKeyboardPane}
        offset={{ opened: -COMPOSER_KEYBOARD_GAP }}
        pointerEvents="box-none"
        style={styles.overlayHost}
      >
        <View
          onLayout={handleComposerLayout}
          style={[
            styles.composerStack,
            {
              paddingHorizontal: contentInset,
              paddingBottom: getSessionSurfaceComposerBottomPadding({
                keyboardVisible,
                tabBarHeight,
                bottomInset: insets.bottom,
                spacingMd: theme.spacing.md,
                bridgeLocked: bridgeLocked || (!!runtimeLifecycleState && !queueWhileStarting),
              }),
            },
          ]}
        >
          {runtimeLifecycleState ? (
            <>
              <SessionErrorCard sessionId={sessionId} />
              <View style={[styles.accessNoticeWrap, { paddingHorizontal: theme.spacing.md }]}>
                <CloudRuntimeNotice connectionState={runtimeLifecycleState} />
              </View>
              {queueWhileStarting ? (
                <>
                  <QueuedMessagesStrip
                    sessionId={sessionId}
                    editingId={editingQueuedMessageId}
                    onEditMessage={setEditingQueuedMessageId}
                  />
                  {editingQueuedMessageId ? (
                    <QueuedMessageComposerEditor
                      id={editingQueuedMessageId}
                      sessionId={sessionId}
                      onClose={() => setEditingQueuedMessageId(null)}
                    />
                  ) : (
                    <SessionInputComposer
                      sessionId={sessionId}
                      keyboardVisible={keyboardVisible}
                      bottomSafeAreaInset={keyboardVisible ? 0 : undefined}
                      queueOnly
                    />
                  )}
                </>
              ) : null}
            </>
          ) : bridgeLocked ? (
            <>
              <SessionErrorCard sessionId={sessionId} />
              <View style={[styles.accessNoticeWrap, { paddingHorizontal: theme.spacing.md }]}>
                <BridgeAccessNotice
                  access={bridgeAccess}
                  sessionGroupId={groupId}
                  onRequested={refreshBridgeAccess}
                />
              </View>
            </>
          ) : pendingInput ? (
            <>
              <PendingInputBar sessionId={sessionId} keyboardVisible={keyboardVisible} />
              <SessionErrorCard sessionId={sessionId} />
              <SessionInputComposer
                sessionId={sessionId}
                keyboardVisible={keyboardVisible}
                bottomSafeAreaInset={keyboardVisible ? 0 : undefined}
              />
            </>
          ) : (
            <>
              <SessionErrorCard sessionId={sessionId} />
              <QueuedMessagesStrip
                sessionId={sessionId}
                editingId={editingQueuedMessageId}
                onEditMessage={setEditingQueuedMessageId}
              />
              {editingQueuedMessageId ? (
                <QueuedMessageComposerEditor
                  id={editingQueuedMessageId}
                  onClose={() => setEditingQueuedMessageId(null)}
                />
              ) : (
                <SessionInputComposer
                  sessionId={sessionId}
                  keyboardVisible={keyboardVisible}
                  bottomSafeAreaInset={keyboardVisible ? 0 : undefined}
                />
              )}
            </>
          )}
        </View>
      </KeyboardStickyView>
    </View>
  );
}

interface SessionSurfaceEmptyProps {
  message?: string;
}

export function SessionSurfaceEmpty({ message = "No session selected" }: SessionSurfaceEmptyProps) {
  const theme = useTheme();
  return (
    <View style={[styles.empty, { backgroundColor: theme.colors.background }]}>
      <Text variant="body" color="mutedForeground">
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  root: {
    flex: 1,
  },
  headerLayer: {
    zIndex: 10,
  },
  streamWrapper: {
    flex: 1,
  },
  overlayHost: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
  },
  composerStack: {
    backgroundColor: "transparent",
  },
  accessNoticeWrap: {
    paddingTop: 8,
  },
});
