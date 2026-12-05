import { useCallback } from "react";
import { StackActions, useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/components/design-system";
import { tryOpenSessionPlayer } from "@/lib/sessionPlayer";
import { useTheme } from "@/theme";
import { HomeSessionList } from "./HomeSessionList";

export const HOME_SIDEBAR_WIDTH = 340;

export function HomeSidebar({ size, stacked }: { size: number; stacked: boolean }) {
  const theme = useTheme();
  const navigation = useNavigation();
  const { key: routeKey } = useRoute();
  const openSession = useCallback(
    (sessionId: string) => {
      const stack = navigation.getState()?.routes.find((route) => route.key === routeKey)?.state;
      const stackKey = stack?.key;
      const currentRoute = stack?.routes[stack.index ?? 0];
      if (!stackKey || currentRoute?.name !== "sessions" || !currentRoute.key) {
        tryOpenSessionPlayer(sessionId);
        return;
      }

      // Replace the sessions navigator so its previous workspace routes leave the back stack.
      tryOpenSessionPlayer(sessionId, (groupId, nextSessionId) => {
        navigation.dispatch({
          ...StackActions.replace("sessions", {
            screen: "[groupId]/[sessionId]",
            params: { groupId, sessionId: nextSessionId },
          }),
          source: currentRoute.key,
          target: stackKey,
        });
      });
    },
    [navigation, routeKey],
  );

  return (
    <SafeAreaView
      edges={stacked ? ["bottom", "left", "right"] : ["top", "bottom", "left"]}
      style={[
        stacked ? [styles.stacked, { height: size }] : [styles.sidebar, { width: size }],
        { backgroundColor: theme.colors.background, borderColor: theme.colors.borderMuted },
      ]}
    >
      <Text
        accessibilityRole="header"
        variant="title1"
        style={{
          paddingHorizontal: theme.spacing.lg,
          paddingTop: theme.spacing.xl,
          paddingBottom: theme.spacing.md,
        }}
      >
        Home
      </Text>
      <HomeSessionList onOpenSession={openSession} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sidebar: { borderRightWidth: StyleSheet.hairlineWidth },
  stacked: { borderTopWidth: StyleSheet.hairlineWidth },
});
