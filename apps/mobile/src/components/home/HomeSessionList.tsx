import { useCallback, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { useAuthStore, type AuthState } from "@trace/client-core";
import { EmptyState } from "@/components/design-system";
import { useTheme } from "@/theme";
import { HomeRepoFilter } from "@/components/home/HomeRepoFilter";
import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { SessionGroupRow } from "@/components/channels/SessionGroupRow";
import { useHomeSections, type HomeSectionKind } from "@/hooks/useHomeSections";
import { useReadableContentInset } from "@/hooks/useReadableContentInset";
import { refreshOrgData } from "@/hooks/useHydrate";
import { handleUnauthorized } from "@/lib/auth";
import { haptic } from "@/lib/haptics";
import { orgRefreshStatus, useRefreshStatusStore } from "@/stores/refresh-status";
import { useMobileUIStore, type MobileUIState } from "@/stores/ui";

type HomeListItem =
  | { kind: "header"; section: HomeSectionKind; count: number }
  | { kind: "row"; groupId: string };

interface HomeSessionListProps {
  onOpenSession?: (sessionId: string) => void;
}

export function HomeSessionList({ onOpenSession }: HomeSessionListProps) {
  const inSidebar = onOpenSession !== undefined;
  const theme = useTheme();
  const contentInset = useReadableContentInset();
  const activeOrgId = useAuthStore((s: AuthState) => s.activeOrgId);
  const userId = useAuthStore((s: AuthState) => s.user?.id ?? null);
  const repoFilter = useMobileUIStore((s: MobileUIState) => s.homeRepoFilter);
  const loadError = useRefreshStatusStore((s) => orgRefreshStatus(s.byOrg, activeOrgId).homeError);
  const sections = useHomeSections(userId, repoFilter);
  const [refreshing, setRefreshing] = useState(false);

  const items = useMemo<HomeListItem[]>(() => {
    const out: HomeListItem[] = [];
    for (const section of sections) {
      out.push({ kind: "header", section: section.kind, count: section.ids.length });
      for (const id of section.ids) {
        out.push({ kind: "row", groupId: id });
      }
    }
    return out;
  }, [sections]);

  const handleRefresh = useCallback(async () => {
    if (!activeOrgId) return;
    void haptic.medium();
    setRefreshing(true);
    try {
      const result = await refreshOrgData(activeOrgId);
      if (!result.authorized) {
        await handleUnauthorized();
      }
    } finally {
      setRefreshing(false);
    }
  }, [activeOrgId]);

  const ListHeader = useMemo(() => <HomeRepoFilter userId={userId} />, [userId]);

  const renderItem = useCallback(
    ({ item }: { item: HomeListItem }) =>
      item.kind === "header" ? (
        <HomeSectionHeader kind={item.section} count={item.count} />
      ) : (
        <SessionGroupRow
          groupId={item.groupId}
          hideStatusChip
          hideAvatar
          onOpenSession={onOpenSession}
        />
      ),
    [onOpenSession],
  );

  return (
    <FlashList
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemType={getItemType}
      contentInsetAdjustmentBehavior={inSidebar ? "never" : "automatic"}
      onRefresh={handleRefresh}
      refreshing={refreshing}
      ListHeaderComponent={ListHeader}
      ListEmptyComponent={
        <HomeEmpty
          hasRepoFilter={repoFilter !== null}
          error={loadError}
          onRetry={() => void handleRefresh()}
        />
      }
      contentContainerStyle={{ paddingHorizontal: inSidebar ? 0 : contentInset }}
      style={{ flex: 1, backgroundColor: theme.colors.background }}
    />
  );
}

function keyExtractor(item: HomeListItem): string {
  return item.kind === "header" ? `h:${item.section}` : `r:${item.groupId}`;
}

function getItemType(item: HomeListItem): string {
  return item.kind;
}

function HomeEmpty({
  hasRepoFilter,
  error,
  onRetry,
}: {
  hasRepoFilter: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  return (
    <View style={styles.empty}>
      <EmptyState
        icon={
          error
            ? "exclamationmark.triangle"
            : hasRepoFilter
              ? "line.3.horizontal.decrease.circle"
              : "checkmark.seal"
        }
        title={error ? "Couldn't load home" : hasRepoFilter ? "Nothing in this repo" : "All clear"}
        subtitle={
          error
            ? error
            : hasRepoFilter
              ? "No sessions for the selected repo right now."
              : "Sessions that need you will show up here."
        }
        action={error ? { label: "Retry", onPress: onRetry } : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    paddingTop: 80,
  },
});
