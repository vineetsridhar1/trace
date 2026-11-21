import { useEffect } from "react";
import { requireNativeView, requireOptionalNativeModule } from "expo";
import { Platform, StyleSheet, type ViewProps } from "react-native";
import type { DisplayFold } from "@/lib/mobile-layout";
import { useDisplayFold } from "@/stores/display-fold";

interface FoldEvent {
  nativeEvent: { fold: DisplayFold | null };
}

const nativeModule =
  Platform.OS === "ios" ? requireOptionalNativeModule<{ isAvailable: boolean }>("TraceFold") : null;
const FoldView = nativeModule?.isAvailable
  ? requireNativeView<ViewProps & { onFoldChange: (event: FoldEvent) => void }>("TraceFold")
  : null;

export function DisplayFoldObserver() {
  useEffect(() => () => useDisplayFold.setState({ fold: null }), []);
  return FoldView ? (
    <FoldView
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onFoldChange={handleFoldChange}
    />
  ) : null;
}

function handleFoldChange({ nativeEvent: { fold } }: FoldEvent) {
  useDisplayFold.setState({ fold });
}
