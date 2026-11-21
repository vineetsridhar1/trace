import { StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Redirect, Stack } from "expo-router";
import { useAuthStore, type AuthState } from "@trace/client-core";
import { HomeSidebar, HOME_SIDEBAR_WIDTH } from "@/components/home/HomeSidebar";
import { NoOrgWelcome } from "@/components/onboarding/NoOrgWelcome";
import { AppConnectivityBanner } from "@/components/navigation/AppConnectivityBanner";
import { useHydrate } from "@/hooks/useHydrate";
import { useMyBridges } from "@/hooks/useMyBridges";
import { ReadablePaneWidthContext } from "@/hooks/useReadableContentInset";
import { isRegularMobileWidth } from "@/lib/mobile-layout";
import "@/lib/bridge-access-events";
import "@/lib/bridge-access-notifications";
import { useRegisterPushToken } from "@/lib/notifications";

export default function AuthedLayout() {
  const user = useAuthStore((s: AuthState) => s.user);
  const activeOrgId = useAuthStore((s: AuthState) => s.activeOrgId);
  const hasOrg = useAuthStore((s: AuthState) => s.orgMemberships.length > 0);
  const { width } = useWindowDimensions();
  const { right } = useSafeAreaInsets();
  const regular = isRegularMobileWidth(width);
  const paneWidth = regular ? width - HOME_SIDEBAR_WIDTH - right : undefined;
  useHydrate(activeOrgId);
  useMyBridges(activeOrgId);
  useRegisterPushToken();

  if (!user) return <Redirect href="/(auth)/sign-in" />;
  if (!hasOrg) return <NoOrgWelcome />;

  return (
    <View style={styles.fill}>
      <View style={styles.row}>
        {regular ? <HomeSidebar /> : null}
        {/* Keep the navigator mounted when the window crosses the breakpoint. */}
        <SafeAreaProvider style={styles.detail}>
          <ReadablePaneWidthContext.Provider value={paneWidth}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="sessions" options={{ headerShown: false }} />
            </Stack>
          </ReadablePaneWidthContext.Provider>
        </SafeAreaProvider>
      </View>
      <AppConnectivityBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  row: { flex: 1, flexDirection: "row" },
  detail: { flex: 1, minWidth: 0 },
});
