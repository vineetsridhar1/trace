import { StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Redirect, Stack } from "expo-router";
import { useAuthStore, type AuthState } from "@trace/client-core";
import { HomeSidebar, HOME_SIDEBAR_WIDTH } from "@/components/home/HomeSidebar";
import { NoOrgWelcome } from "@/components/onboarding/NoOrgWelcome";
import { AppConnectivityBanner } from "@/components/navigation/AppConnectivityBanner";
import { DisplayFoldObserver } from "@/components/navigation/DisplayFoldObserver";
import { useHydrate } from "@/hooks/useHydrate";
import { useMyBridges } from "@/hooks/useMyBridges";
import { ReadablePaneWidthContext } from "@/hooks/useReadableContentInset";
import { getFoldLayout, isRegularMobileWidth } from "@/lib/mobile-layout";
import { useDisplayFold } from "@/stores/display-fold";
import "@/lib/bridge-access-events";
import "@/lib/bridge-access-notifications";
import { useRegisterPushToken } from "@/lib/notifications";

export default function AuthedLayout() {
  const user = useAuthStore((s: AuthState) => s.user);
  const activeOrgId = useAuthStore((s: AuthState) => s.activeOrgId);
  const hasOrg = useAuthStore((s: AuthState) => s.orgMemberships.length > 0);
  const { width, height } = useWindowDimensions();
  const { left, right } = useSafeAreaInsets();
  const fold = useDisplayFold((state) => state.fold);
  const foldLayout = getFoldLayout(fold, width, height);
  const regular = !!foldLayout || isRegularMobileWidth(width);
  const stacked = foldLayout?.vertical === false;
  const sidebarSize =
    (stacked ? foldLayout.trailingSize : foldLayout?.leadingSize) ?? HOME_SIDEBAR_WIDTH;
  const paneWidth = regular
    ? (stacked ? width - left : width - sidebarSize - (foldLayout?.foldSize ?? 0)) - right
    : undefined;
  useHydrate(activeOrgId);
  useMyBridges(activeOrgId);
  useRegisterPushToken();

  if (!user) return <Redirect href="/(auth)/sign-in" />;
  if (!hasOrg) return <NoOrgWelcome />;

  return (
    <View style={styles.fill}>
      <DisplayFoldObserver />
      <View style={[styles.row, stacked && styles.column]}>
        {regular ? <HomeSidebar size={sidebarSize} stacked={stacked} /> : null}
        {foldLayout ? (
          <View
            pointerEvents="none"
            style={stacked ? { height: foldLayout.foldSize } : { width: foldLayout.foldSize }}
          />
        ) : null}
        {/* Keep the navigator mounted when the window crosses the breakpoint. */}
        <SafeAreaProvider style={styles.detail}>
          <ReadablePaneWidthContext.Provider value={paneWidth}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="sessions" options={{ headerShown: false }} />
            </Stack>
          </ReadablePaneWidthContext.Provider>
          {foldLayout && <AppConnectivityBanner />}
        </SafeAreaProvider>
      </View>
      {!foldLayout && <AppConnectivityBanner />}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flex: 1, flexDirection: "row" },
  // The system keyboard can occupy the entire lower half in tabletop posture.
  column: { flexDirection: "column-reverse" },
  detail: { flex: 1, minWidth: 0 },
});
