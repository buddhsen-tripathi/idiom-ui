import { forwardRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View, type ViewProps } from "react-native";
import { type NativePalette, usePalette, useReducedMotion, useTransition } from "./internal/native";

export type RunBadgeProps = ViewProps & {
  title: string;
  distance: string;
  time: string;
  pace: string;
  earned: boolean;
  onFlip?: (showingStats: boolean) => void;
  colors?: Partial<NativePalette>;
  disabled?: boolean;
};

const rays = Array.from({ length: 24 }, (_, i) => i * 15);
export const RunBadge = forwardRef<View, RunBadgeProps>(function RunBadge(
  { title, distance, time, pace, earned, onFlip, colors, disabled, style, ...props },
  ref,
) {
  const c = usePalette(colors);
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  if (!earned && flipped) setFlipped(false);
  const show = earned && flipped;
  const unlock = useTransition(earned ? 1 : 0, 860, reduced);
  const flip = useTransition(show ? 1 : 0, 560, reduced);
  const turn = Animated.add(Animated.multiply(unlock, 360), Animated.multiply(flip, 180));
  const medal = earned ? "#ffc766" : "#b7bcc4";
  const lettering = earned ? "#522602" : "#131417";
  const fade = unlock.interpolate({ inputRange: [0, 0.2, 0.65, 1], outputRange: [0, 1, 0.65, 0] });
  return (
    <View
      {...props}
      ref={ref}
      style={[s.card, { backgroundColor: c.surface, borderColor: c.line }, style]}
    >
      <Text style={[s.status, { color: c.accent }]}>
        {earned ? "Milestone unlocked" : "Next milestone"}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={earned ? undefined : `${distance} medal locked`}
        accessibilityHint={earned ? (show ? "Show medal" : "Show run stats") : undefined}
        disabled={disabled || !earned}
        onPress={() => {
          setFlipped(!flipped);
          onFlip?.(!flipped);
        }}
        style={s.stage}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            s.flash,
            {
              borderColor: medal,
              opacity: fade,
              transform: [
                { scale: unlock.interpolate({ inputRange: [0, 1], outputRange: [0.62, 1.12] }) },
              ],
            },
          ]}
        />
        {rays
          .filter((_, i) => i % 2 === 0)
          .map((angle) => (
            <Animated.View
              key={angle}
              pointerEvents="none"
              style={[
                s.spark,
                {
                  opacity: fade,
                  transform: [
                    { rotate: `${angle}deg` },
                    {
                      translateY: unlock.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-62, -110],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        {[0, 180].map((offset) => (
          <Animated.View
            key={offset}
            aria-hidden={show !== (offset === 180)}
            style={[
              s.coin,
              {
                backgroundColor: medal,
                boxShadow: earned
                  ? "0 5px 0 #975327, 0 13px 20px rgba(122,77,16,.22)"
                  : "0 5px 0 #747985, 0 13px 20px rgba(57,65,87,.14)",
                borderColor: earned ? "#ffdf91" : "#bdbdc1",
                transform: [
                  { perspective: 720 },
                  {
                    translateY: unlock.interpolate({
                      inputRange: [0, 0.45, 1],
                      outputRange: [10, -5, 0],
                    }),
                  },
                  {
                    scale: unlock.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0.86, 1.04, 1],
                    }),
                  },
                  {
                    rotateY: turn.interpolate({
                      inputRange: [0, 540],
                      outputRange: [`${offset}deg`, `${540 + offset}deg`],
                    }),
                  },
                ],
              },
            ]}
          >
            {rays.map((angle) => (
              <View
                key={angle}
                style={[
                  s.tick,
                  {
                    backgroundColor: lettering,
                    transform: [{ rotate: `${angle}deg` }, { translateY: -69 }],
                  },
                ]}
              />
            ))}
            <View style={s.glint} />
            <View style={[s.face, { borderColor: lettering }]}>
              {offset === 0 ? (
                <>
                  <View style={s.peaks}>
                    <View style={[s.mountain, { borderColor: lettering }]} />
                    <View
                      style={[
                        s.mountain,
                        {
                          borderColor: lettering,
                          marginLeft: -4,
                          marginTop: 10,
                          width: 18,
                          height: 18,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    adjustsFontSizeToFit
                    numberOfLines={1}
                    style={[s.distance, { color: lettering }]}
                  >
                    {distance}
                  </Text>
                </>
              ) : earned ? (
                <>
                  <Text style={[s.time, { color: lettering }]}>{time}</Text>
                  <Text style={[s.pace, { color: lettering }]}>{pace}</Text>
                </>
              ) : null}
            </View>
          </Animated.View>
        ))}
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={[s.title, { color: c.ink }]}>
        {title}
      </Text>
      <Text style={[s.hint, { color: c.muted }]}>
        {!earned
          ? "Complete the run to earn this medal"
          : show
            ? "Tap to see your medal"
            : "Tap the medal for your stats"}
      </Text>
    </View>
  );
});
const s = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 354,
    alignSelf: "center",
    alignItems: "center",
    overflow: "hidden",
    gap: 6,
    borderWidth: 1,
    borderRadius: 28,
    paddingVertical: 24,
    paddingHorizontal: 10,
  },
  status: { fontSize: 11, textTransform: "uppercase", fontWeight: "700", letterSpacing: 1.5 },
  stage: { width: 226, height: 226, alignItems: "center", justifyContent: "center" },
  coin: {
    width: 166,
    height: 166,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 83,
    borderWidth: 5,
    position: "absolute",
    overflow: "hidden",
    backfaceVisibility: "hidden",
  },
  face: {
    position: "absolute",
    width: 126,
    height: 126,
    borderRadius: 63,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  glint: {
    position: "absolute",
    width: 48,
    height: 245,
    backgroundColor: "rgba(255,255,255,.17)",
    transform: [{ translateX: -35 }, { rotate: "35deg" }],
  },
  tick: { position: "absolute", height: 6, width: 2, borderRadius: 1, opacity: 0.55 },
  flash: { position: "absolute", width: 188, height: 188, borderWidth: 1.5, borderRadius: 94 },
  spark: {
    position: "absolute",
    width: 4,
    height: 10,
    borderRadius: 2,
    backgroundColor: "#e99824",
  },
  peaks: {
    overflow: "hidden",
    height: 26,
    paddingTop: 8,
    paddingHorizontal: 7,
    flexDirection: "row",
  },
  mountain: {
    width: 28,
    height: 28,
    borderLeftWidth: 5,
    borderTopWidth: 5,
    transform: [{ rotate: "45deg" }],
  },
  distance: { fontSize: 28, maxWidth: 104, fontWeight: "900", letterSpacing: -1.5, marginTop: 3 },
  time: { fontSize: 23, fontWeight: "800", letterSpacing: -0.6 },
  pace: { fontSize: 13, fontWeight: "600", marginTop: 4 },
  title: { fontWeight: "700", fontSize: 23, letterSpacing: -0.7, textAlign: "center" },
  hint: { fontSize: 13, textAlign: "center" },
});
