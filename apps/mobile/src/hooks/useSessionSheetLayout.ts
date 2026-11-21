import { useWindowDimensions, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFoldLayout } from "@/hooks/useFoldLayout";

export function useSessionSheetLayout() {
  const { width, height } = useWindowDimensions();
  const { right } = useSafeAreaInsets();
  const layout = useFoldLayout();
  let hostStyle: ViewStyle | undefined;
  if (layout?.vertical) {
    hostStyle = { left: width - layout.trailingSize, right };
  } else if (layout) {
    hostStyle = { bottom: height - layout.leadingSize, overflow: "hidden" };
  }

  return {
    windowHeight: height,
    sheetHeight: layout?.vertical === false ? layout.leadingSize : height,
    hostStyle,
  };
}
