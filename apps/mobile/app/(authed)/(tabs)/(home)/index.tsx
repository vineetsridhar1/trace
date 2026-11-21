import { View, useWindowDimensions } from "react-native";
import { EmptyState } from "@/components/design-system";
import { HomeSessionList } from "@/components/home/HomeSessionList";
import { isRegularMobileWidth } from "@/lib/mobile-layout";
import { useTheme } from "@/theme";

export default function AuthedHome() {
  const { width } = useWindowDimensions();
  const theme = useTheme();

  if (!isRegularMobileWidth(width)) return <HomeSessionList />;

  return (
    <View style={{ flex: 1, justifyContent: "center", backgroundColor: theme.colors.background }}>
      <EmptyState icon="text.bubble" title="Select a session" />
    </View>
  );
}
