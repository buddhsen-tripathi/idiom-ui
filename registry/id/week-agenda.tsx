import { forwardRef, type ReactNode, useEffect, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewProps,
} from "react-native";
import {
  move,
  type NativePalette,
  usePalette,
  useReducedMotion,
  useTransition,
} from "./internal/native";

export type AgendaDay = {
  id: string;
  day: string;
  date: string;
  label: string;
  content: ReactNode;
};
export type WeekAgendaProps = ViewProps & {
  label: string;
  days: AgendaDay[];
  selectedId?: string;
  defaultId?: string;
  onDayChange?: (day: AgendaDay) => void;
  colors?: Partial<NativePalette>;
  disabled?: boolean;
};

function Schedule({
  children,
  direction,
  reduced,
}: {
  children: ReactNode;
  direction: number;
  reduced: boolean;
}) {
  const [start] = useState(() => new Animated.Value(reduced ? 1 : 0));
  useEffect(() => {
    if (reduced) {
      start.setValue(1);
      return;
    }
    const animation = move(start, 1, 290);
    animation.start();
    return () => animation.stop();
  }, [start, reduced]);
  return (
    <Animated.View
      style={{
        opacity: start,
        transform: [
          {
            translateX: start.interpolate({ inputRange: [0, 1], outputRange: [direction * 26, 0] }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

export const WeekAgenda = forwardRef<View, WeekAgendaProps>(function WeekAgenda(
  { label, days, selectedId, defaultId, onDayChange, colors, disabled, style, ...props },
  ref,
) {
  const c = usePalette(colors);
  const reduced = useReducedMotion();
  const [chosen, setChosen] = useState(defaultId);
  const [direction, setDirection] = useState(1);
  const [width, setWidth] = useState(0);
  const index = Math.max(
    0,
    days.findIndex((day) => day.id === (selectedId ?? chosen)),
  );
  const active = days[index];
  const cursor = useTransition(index, 340, reduced);
  const step = width / Math.max(1, days.length);
  return (
    <View
      ref={ref}
      {...props}
      style={[s.panel, { backgroundColor: c.surface, borderColor: c.line }, style]}
    >
      <View style={[s.header, { backgroundColor: c.tint }]}>
        <Text style={[s.month, { color: c.accent }]}>{label}</Text>
        <Text accessibilityLiveRegion="polite" style={[s.title, { color: c.ink }]}>
          {active?.label ?? "No dates"}
        </Text>
        <View
          accessibilityRole="tablist"
          accessibilityLabel={label}
          style={s.week}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
          {days.map((day, i) => {
            const selected = index === i;
            const text = { color: c.ink };
            return (
              <Pressable
                key={day.id}
                accessibilityRole="tab"
                accessibilityLabel={Platform.OS === "web" ? undefined : day.label}
                accessibilityHint={day.label}
                accessibilityState={{ selected }}
                disabled={disabled}
                onPress={() => {
                  if (selected) return;
                  setDirection(i > index ? 1 : -1);
                  if (selectedId === undefined) setChosen(day.id);
                  onDayChange?.(day);
                }}
                style={s.date}
              >
                <Text style={[s.day, text]}>{day.day}</Text>
                <Text style={[s.number, text]}>{day.date}</Text>
              </Pressable>
            );
          })}
          {active && width > 0 && (
            <Animated.View
              aria-hidden
              pointerEvents="none"
              style={[
                s.marker,
                {
                  backgroundColor: c.primary,
                  width: step,
                  transform: [{ translateX: Animated.multiply(cursor, step) }],
                },
              ]}
            >
              <Animated.View
                style={{
                  width,
                  flexDirection: "row",
                  flex: 1,
                  transform: [{ translateX: Animated.multiply(cursor, -step) }],
                }}
              >
                {days.map((day) => (
                  <View key={day.id} style={s.date}>
                    <Text style={[s.day, { color: c.onPrimary }]}>{day.day}</Text>
                    <Text style={[s.number, { color: c.onPrimary }]}>{day.date}</Text>
                  </View>
                ))}
              </Animated.View>
            </Animated.View>
          )}
        </View>
      </View>
      {active && (
        <Schedule key={active.id} reduced={reduced} direction={direction}>
          {active.content}
        </Schedule>
      )}
    </View>
  );
});
const s = StyleSheet.create({
  panel: {
    width: "100%",
    maxWidth: 388,
    alignSelf: "center",
    borderRadius: 26,
    borderWidth: 1,
    padding: 8,
    overflow: "hidden",
  },
  header: { borderRadius: 19, paddingHorizontal: 6, paddingTop: 18, paddingBottom: 10 },
  month: {
    marginHorizontal: 10,
    textTransform: "uppercase",
    letterSpacing: 1.6,
    fontWeight: "700",
    fontSize: 11,
  },
  title: {
    marginHorizontal: 10,
    marginTop: 5,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  week: { flexDirection: "row", marginTop: 16 },
  marker: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    overflow: "hidden",
    borderRadius: 16,
  },
  date: { alignItems: "center", justifyContent: "center", flex: 1, minHeight: 62, gap: 5 },
  day: { fontSize: 11, fontWeight: "500" },
  number: { fontSize: 16, fontWeight: "700", fontVariant: ["tabular-nums"] },
});
