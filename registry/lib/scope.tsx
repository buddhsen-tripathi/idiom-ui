"use client";
import { type CSSProperties, createContext, useContext } from "react";

// Base UI portals render outside the wrapper. Carry only the local theme across that boundary.
type ScopeProps = {
  "data-theme"?: "dark" | "light";
  "data-idiom"?: string;
  style?: CSSProperties;
};
export const ScopeContext = createContext<ScopeProps>({});
export const useScope = () => useContext(ScopeContext);
