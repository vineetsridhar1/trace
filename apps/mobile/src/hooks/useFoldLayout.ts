import { useWindowDimensions } from "react-native";
import { getFoldLayout } from "@/lib/mobile-layout";
import { useDisplayFold } from "@/stores/display-fold";

export function useFoldLayout() {
  const { width, height } = useWindowDimensions();
  const fold = useDisplayFold((state) => state.fold);
  return getFoldLayout(fold, width, height);
}
