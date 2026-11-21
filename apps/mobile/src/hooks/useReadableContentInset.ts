import { useWindowDimensions } from "react-native";
import { readableContentInset } from "@/lib/readable-width";

/**
 * Horizontal inset for scroll content so it reads as a centered column.
 * Tracks window size, so it follows fold, rotation, and Split View changes.
 */
export function useReadableContentInset(): number {
  const { width } = useWindowDimensions();
  return readableContentInset(width);
}
