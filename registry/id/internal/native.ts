import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, useColorScheme } from "react-native";

const light = {
  surface: "#ffffff",
  ink: "#252421",
  muted: "#646058",
  soft: "#f6f5f2",
  line: "#e4e2dd",
  accent: "#ab410d",
  tint: "#fff1e7",
  primary: "#252421",
  onPrimary: "#ffffff",
};
const dark: NativePalette = {
  surface: "#201f1e",
  ink: "#ededed",
  muted: "#aaa69e",
  soft: "#302f2c",
  line: "#41403c",
  accent: "#ffa275",
  tint: "#42250f",
  primary: "#ededed",
  onPrimary: "#201f1e",
};
export type NativePalette = typeof light;
export const NativeColors = createContext<Partial<NativePalette>>({});
export function usePalette(colors?: Partial<NativePalette>) {
  const scheme = useColorScheme();
  const overrides = useContext(NativeColors);
  return { ...(scheme === "dark" ? dark : light), ...overrides, ...colors };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let pending = true;
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (value) => {
      pending = false;
      setReduced(value);
    });
    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (pending) setReduced(value);
    });
    return () => {
      pending = false;
      subscription.remove();
    };
  }, []);
  return reduced;
}

export function move(value: Animated.Value, toValue: number, duration: number) {
  return Animated.timing(value, {
    toValue,
    duration,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: Platform.OS !== "web",
  });
}

export function useTransition(target: number, duration: number, reduced: boolean) {
  const value = useRef(new Animated.Value(target)).current;
  useEffect(() => {
    if (reduced) {
      value.setValue(target);
      return;
    }
    const animation = move(value, target, duration);
    animation.start();
    return () => animation.stop();
  }, [value, target, duration, reduced]);
  return value;
}
