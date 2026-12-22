import { forwardRef, type ReactNode, useEffect, useRef, useState } from "react";
import {
  Animated,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewProps,
} from "react-native";
import { move, type NativePalette, usePalette, useReducedMotion } from "./internal/native";

export type Postcard = { id: string; title: string; caption: string; artwork: ReactNode };
export type PostcardDeckProps = ViewProps & {
  cards: Postcard[];
  defaultId?: string;
  onSelectCard?: (card: Postcard) => void;
  colors?: Partial<NativePalette>;
  disabled?: boolean;
};

export const PostcardDeck = forwardRef<View, PostcardDeckProps>(function PostcardDeck(
  { cards, defaultId, onSelectCard, colors, disabled, style, ...props },
  ref,
) {
  const c = usePalette(colors);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(defaultId);
  const index = Math.max(
    0,
    cards.findIndex((card) => card.id === selected),
  );
  const current = cards[index];
  const drag = useRef(new Animated.Value(0)).current;
  const [turn, setTurn] = useState<{
    from: Postcard;
    position: number;
    direction: number;
    offset: number;
  }>();
  const progress = useRef(new Animated.Value(0)).current;
  const locked = disabled || cards.length < 2;

  useEffect(() => {
    if (!turn) return;
    if (reduced) {
      setTurn(undefined);
      return;
    }
    const animation = move(progress, 1, 480);
    animation.start(({ finished }) => {
      if (finished) setTurn(undefined);
    });
    return () => animation.stop();
  }, [turn, reduced, progress]);

  function select(next: number, direction: number, offset = 0) {
    const card = cards[(next + cards.length) % cards.length];
    if (locked || !current || !card || current.id === card.id) return;
    progress.stopAnimation();
    progress.setValue(0);
    if (!reduced) setTurn({ from: current, position: index, direction, offset });
    drag.setValue(0);
    setSelected(card.id);
    onSelectCard?.(card);
  }
  function reset() {
    move(drag, 0, reduced ? 0 : 190).start();
  }
  const pan = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) =>
      !locked && Math.abs(g.dx) > 7 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
    onPanResponderMove: (_, g) => {
      if (!reduced) drag.setValue(Math.max(-1, Math.min(1, g.dx / 120)));
    },
    onPanResponderRelease: (_, g) => {
      if (Math.abs(g.dx) < 38 || locked) return reset();
      const direction = g.dx < 0 ? 1 : -1;
      select(index + direction, direction, Math.max(-1, Math.min(1, g.dx / 120)));
    },
    onPanResponderTerminate: reset,
  });
  function face(card: Postcard, position: number) {
    return (
      <View style={[s.paper, { backgroundColor: c.surface, borderColor: c.line }]}>
        <View style={s.picture}>{card.artwork}</View>
        <View style={[s.label, { backgroundColor: c.surface }]}>
          <View style={s.copy}>
            <Text numberOfLines={1} style={[s.title, { color: c.ink }]}>
              {card.title}
            </Text>
            <Text numberOfLines={1} style={[s.caption, { color: c.muted }]}>
              {card.caption}
            </Text>
          </View>
          <Text style={[s.count, { color: c.muted }]}>
            {String(position + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
          </Text>
        </View>
      </View>
    );
  }
  return (
    <View {...props} ref={ref} style={[s.deck, style]}>
      {current ? (
        <>
          <View style={s.stack} {...pan.panHandlers}>
            {cards.length > 2 && (
              <View
                style={[
                  s.sheet,
                  {
                    backgroundColor: c.soft,
                    borderColor: c.line,
                    transform: [{ rotate: "-7deg" }],
                  },
                ]}
              />
            )}
            {cards.length > 1 && (
              <View
                style={[
                  s.sheet,
                  {
                    backgroundColor: c.surface,
                    borderColor: c.line,
                    transform: [{ rotate: "5deg" }],
                  },
                ]}
              />
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                Platform.OS === "web"
                  ? undefined
                  : `${current.title}, ${current.caption}, ${index + 1} of ${cards.length}`
              }
              accessibilityHint="Show next postcard"
              disabled={locked}
              onPress={() => select(index + 1, 1)}
              style={s.full}
            >
              <Animated.View
                style={[
                  s.full,
                  {
                    transform: [
                      {
                        translateX: drag.interpolate({
                          inputRange: [-1, 1],
                          outputRange: [-32, 32],
                        }),
                      },
                      {
                        rotate: drag.interpolate({
                          inputRange: [-1, 1],
                          outputRange: ["-6deg", "6deg"],
                        }),
                      },
                      {
                        scale: turn
                          ? progress.interpolate({ inputRange: [0, 1], outputRange: [0.93, 1] })
                          : 1,
                      },
                    ],
                  },
                ]}
              >
                {face(current, index)}
              </Animated.View>
            </Pressable>
            {turn && (
              <Animated.View
                pointerEvents="none"
                aria-hidden
                style={[
                  s.full,
                  {
                    opacity: progress.interpolate({
                      inputRange: [0, 0.78, 1],
                      outputRange: [1, 1, 0],
                    }),
                    transform: [
                      { perspective: 880 },
                      {
                        translateX: progress.interpolate({
                          inputRange: [0, 1],
                          outputRange: [32 * turn.offset, -110 * turn.direction],
                        }),
                      },
                      {
                        rotateY: progress.interpolate({
                          inputRange: [0, 1],
                          outputRange: ["0deg", `${-92 * turn.direction}deg`],
                        }),
                      },
                      {
                        rotate: progress.interpolate({
                          inputRange: [0, 1],
                          outputRange: [`${6 * turn.offset}deg`, `${-9 * turn.direction}deg`],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {face(turn.from, turn.position)}
              </Animated.View>
            )}
          </View>
          <View style={s.rail} accessibilityRole="tablist" accessibilityLabel="Postcards">
            {cards.map((card, i) => (
              <Pressable
                accessibilityRole="tab"
                accessibilityLabel={`View ${card.title}`}
                accessibilityState={{ selected: i === index }}
                key={card.id}
                disabled={disabled}
                onPress={() => select(i, i > index ? 1 : -1)}
                style={s.target}
              >
                <View style={[s.thumb, { borderColor: i === index ? c.ink : "transparent" }]}>
                  <View style={s.thumbnail} aria-hidden>
                    {card.artwork}
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </>
      ) : (
        <Text style={{ color: c.muted }}>No postcards</Text>
      )}
    </View>
  );
});
const s = StyleSheet.create({
  deck: {
    width: "100%",
    maxWidth: 380,
    alignSelf: "center",
    alignItems: "center",
    paddingVertical: 20,
    gap: 24,
  },
  stack: { width: "78%", maxWidth: 260, aspectRatio: 0.86 },
  sheet: { ...StyleSheet.absoluteFill, borderWidth: 1, borderRadius: 18 },
  full: { ...StyleSheet.absoluteFill },
  paper: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    padding: 9,
    boxShadow: "0 8px 18px rgba(0,0,0,0.11)",
  },
  picture: { flex: 1, borderRadius: 11, overflow: "hidden" },
  label: { flexDirection: "row", gap: 6, alignItems: "center", padding: 6, paddingTop: 12 },
  copy: { flex: 1, gap: 2 },
  title: { fontSize: 17, fontWeight: "700", letterSpacing: -0.5 },
  caption: { fontSize: 12 },
  count: { fontSize: 11, fontVariant: ["tabular-nums"] },
  rail: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 4 },
  target: { width: 48, height: 56, justifyContent: "center", alignItems: "center" },
  thumb: { width: 46, height: 54, borderRadius: 12, padding: 3, borderWidth: 2 },
  thumbnail: { flex: 1, borderRadius: 7, overflow: "hidden" },
});
