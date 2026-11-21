import { View, useWindowDimensions } from "react-native";
import { EmptyState } from "@/components/design-system";
import { HomeSessionList } from "@/components/home/HomeSessionList";
import { getFoldLayout, isRegularMobileWidth } from "@/lib/mobile-layout";
import { useDisplayFold } from "@/stores/display-fold";
import { useTheme } from "@/theme";

export default function AuthedHome() {
  const { width, height } = useWindowDimensions();
  const fold = useDisplayFold((state) => state.fold);
  const theme = useTheme();

  if (!isRegularMobileWidth(width) && !getFoldLayout(fold, width, height))
    return <HomeSessionList />;

  return (
    <View style={{ flex: 1, justifyContent: "center", backgroundColor: theme.colors.background }}>
      <EmptyState icon="text.bubble" title="Select a session" />
    </View>
  );
}
