import { createContext, useContext } from "react";
import { useWindowDimensions } from "react-native";
import { readableContentInset } from "@/lib/readable-width";

export const ReadablePaneWidthContext = createContext<number | undefined>(undefined);

export function useReadableContentInset(): number {
  const paneWidth = useContext(ReadablePaneWidthContext);
  const { width } = useWindowDimensions();
  return readableContentInset(paneWidth ?? width);
}
