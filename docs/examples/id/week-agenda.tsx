import { useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { usePalette, useReducedMotion, useTransition } from "../../../registry/id/internal/native";
import { WeekAgenda } from "../../../registry/id/week-agenda";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const sessions = [
  ["Letterpress basics", "Open studio"],
  ["Light and form", "Still life"],
  ["Studio portraits", "Color grading"],
  ["Type design", "Portfolio review"],
  ["Street photography", "Contact sheets"],
  ["Figure drawing", "Watercolors"],
  ["Bookbinding", "Sketch walk"],
];

function Session({
  name,
  slot,
  saved,
  toggle,
}: {
  name: string;
  slot: number;
  saved: boolean;
  toggle: () => void;
}) {
  const c = usePalette();
  const t = useTransition(saved ? 1 : 0, 300, useReducedMotion());
  return (
    <View style={[s.row, { borderColor: c.line }]}>
      <View style={[s.bar, { backgroundColor: slot ? "#9494dc" : "#40b198" }]} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={{ color: c.ink, fontSize: 15, fontWeight: "600" }}>{name}</Text>
        <Text style={{ color: c.muted, fontSize: 12 }}>
          {slot ? "2:30 PM · Studio B" : "9:00 AM · Studio A"}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${saved ? "Remove" : "Save"} ${name}`}
        onPress={toggle}
        style={s.target}
      >
        <View style={[s.button, { backgroundColor: saved ? c.tint : c.soft }]}>
          <Animated.View
            style={{
              transform: [
                { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "45deg"] }) },
              ],
            }}
          >
            <Animated.View
              style={[
                s.line,
                {
                  backgroundColor: saved ? c.accent : c.ink,
                  transform: [
                    { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) },
                    { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, 5] }) },
                    { scaleX: t.interpolate({ inputRange: [0, 1], outputRange: [1, 0.48] }) },
                  ],
                },
              ]}
            />
            <View
              style={[
                s.line,
                { backgroundColor: saved ? c.accent : c.ink, transform: [{ rotate: "90deg" }] },
              ]}
            />
          </Animated.View>
        </View>
      </Pressable>
    </View>
  );
}
export default function Example() {
  const [saved, setSaved] = useState(["Studio portraits"]);
  const c = usePalette();
  return (
    <WeekAgenda
      label="June 2026"
      defaultId="Wednesday"
      days={days.map((day, i) => ({
        id: day,
        day: day.slice(0, 2),
        date: String(i + 8),
        label: `${day}, June ${i + 8}`,
        content: (
          <View style={s.body}>
            <View style={s.heading}>
              <Text style={{ color: c.ink, fontWeight: "700", fontSize: 16 }}>Workshops</Text>
              <Text accessibilityLiveRegion="polite" style={{ color: c.muted, fontSize: 12 }}>
                {saved.length} saved
              </Text>
            </View>
            {sessions[i]?.map((name, slot) => (
              <Session
                key={name}
                name={name}
                slot={slot}
                saved={saved.includes(name)}
                toggle={() =>
                  setSaved((prev) =>
                    prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
                  )
                }
              />
            ))}
          </View>
        ),
      }))}
    />
  );
}
const s = StyleSheet.create({
  body: { paddingHorizontal: 10, paddingTop: 18 },
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    paddingVertical: 12,
    gap: 10,
    alignItems: "center",
    borderTopWidth: 1,
  },
  bar: { width: 3, height: 32, borderRadius: 2 },
  target: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  line: { position: "absolute", width: 14, height: 2, left: -7, top: -1, borderRadius: 2 },
});
