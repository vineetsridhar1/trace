import { Stack, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore, type AuthState } from "@trace/client-core";
import { TopBarPill } from "@/components/navigation/TopBarPill";
import { useTheme } from "@/theme";

export default function ChannelsLayout() {
  const user = useAuthStore((s: AuthState) => s.user);
  const router = useRouter();
  const { left, right } = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: theme.colors.background,
          paddingLeft: left,
          paddingRight: right,
        },
        headerTintColor: "white",
        headerTitleStyle: { color: "white" },
        headerLargeTitleStyle: { color: "white" },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Channels",
          headerLargeTitle: true,
          headerRight: () => (
            <TopBarPill
              actions={[
                {
                  id: "browse-channels",
                  symbol: "magnifyingglass",
                  accessibilityLabel: "Browse channels",
                  onPress: () => router.push("/sheets/browse-channels"),
                },
              ]}
              avatar={
                user
                  ? {
                      name: user.name ?? user.email ?? "?",
                      uri: user.avatarUrl,
                      accessibilityLabel: "Account",
                      onPress: () => router.push("/sheets/account"),
                    }
                  : undefined
              }
            />
          ),
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Channel",
          headerBackTitle: "Channels",
        }}
      />
      <Stack.Screen
        name="[id]/merged-archived"
        options={{
          title: "Merged & Archived",
          headerBackTitle: "Back",
        }}
      />
    </Stack>
  );
}
