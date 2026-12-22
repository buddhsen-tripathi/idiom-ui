import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { usePalette } from "../../../registry/id/internal/native";
import { RunBadge } from "../../../registry/id/run-badge";

export default function Example() {
  const c = usePalette();
  const [earned, setEarned] = useState(false);
  return (
    <View style={{ gap: 14, width: "100%", alignItems: "center" }}>
      <RunBadge
        earned={earned}
        title="Your first 5K"
        distance="5 KM"
        time="26:10"
        pace="5:14 / km"
      />
      <Pressable
        accessibilityRole="button"
        onPress={() => setEarned(!earned)}
        style={({ pressed }) => ({
          paddingHorizontal: 28,
          paddingVertical: 14,
          borderRadius: 30,
          backgroundColor: c.primary,
          opacity: pressed ? 0.8 : 1,
        })}
      >
        <Text style={{ color: c.onPrimary, fontSize: 15, fontWeight: "600" }}>
          {earned ? "Reset run" : "Finish run"}
        </Text>
      </Pressable>
    </View>
  );
}
