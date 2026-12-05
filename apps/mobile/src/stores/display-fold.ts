import { create } from "zustand";
import type { DisplayFold } from "@/lib/mobile-layout";

export const useDisplayFold = create<{ fold: DisplayFold | null }>(() => ({ fold: null }));
