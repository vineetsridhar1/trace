import { useEffect } from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { SymbolView } from "expo-symbols";
import { useAuthStore, useEntityField } from "@trace/client-core";
import { Text } from "@/components/design-system";
import { useTheme } from "@/theme";
import {
  subscribePullRequestStatus,
  usePullRequestStatusStore,
} from "@/stores/session-pull-request-status";

interface Props {
  sessionGroupId: string;
  sessionId?: string;
  expanded?: boolean;
}

export function SessionPullRequestIndicators({
  sessionGroupId,
  sessionId,
  expanded = false,
}: Props) {
  const theme = useTheme();
  const focused = useIsFocused();
  const groupPrUrl = useEntityField("sessionGroups", sessionGroupId, "prUrl");
  const sessionPrUrl = useEntityField("sessions", sessionId ?? "", "prUrl");
  const prUrl = groupPrUrl ?? sessionPrUrl;
  const userId = useAuthStore((state) => state.user?.id);
  const key = JSON.stringify([userId, sessionGroupId, prUrl]);
  const status = usePullRequestStatusStore((state) => state.statuses[key]);
  useEffect(() => {
    if (focused && prUrl && userId) {
      return subscribePullRequestStatus(sessionGroupId, prUrl, userId);
    }
  }, [focused, sessionGroupId, prUrl, userId]);
  if (!prUrl) return null;

  const review = status?.review ?? "unknown";
  const checks = status?.checks ?? "unknown";
  const reviewLabel = {
    approved: "Review approved",
    changes_requested: "Changes requested",
    pending: "Awaiting review",
    unknown: "Review unavailable",
  }[review];
  const checksLabel = {
    success: "CI passing",
    failure: "CI failing",
    pending: "CI pending",
    unknown: "CI unavailable or no checks",
  }[checks];
  const indicators = (
    <View style={styles.row}>
      <SymbolView name="arrow.triangle.pull" size={14} tintColor={theme.colors.mutedForeground} />
      <SymbolView
        name="person.crop.circle"
        size={14}
        tintColor={
          review === "approved"
            ? theme.colors.success
            : review === "changes_requested"
              ? theme.colors.destructive
              : theme.colors.mutedForeground
        }
      />
      {expanded ? <Text variant="caption2">{reviewLabel}</Text> : null}
      <SymbolView
        name={
          checks === "success"
            ? "checkmark.circle"
            : checks === "failure"
              ? "xmark.circle"
              : checks === "pending"
                ? "clock"
                : "questionmark.circle"
        }
        size={14}
        tintColor={
          checks === "success"
            ? theme.colors.success
            : checks === "failure"
              ? theme.colors.destructive
              : theme.colors.mutedForeground
        }
      />
      {expanded ? <Text variant="caption2">{checksLabel}</Text> : null}
    </View>
  );
  const label = `Pull request: ${reviewLabel}, ${checksLabel}`;
  if (!expanded)
    return (
      <View accessible accessibilityLabel={label}>
        {indicators}
      </View>
    );
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={() =>
        void Linking.openURL(prUrl).catch((error: unknown) =>
          console.warn("[openPR] failed", error),
        )
      }
      style={styles.link}
    >
      {indicators}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  link: { minHeight: 44, justifyContent: "center" },
});
