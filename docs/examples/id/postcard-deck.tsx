import { StyleSheet, View } from "react-native";
import { PostcardDeck } from "../../../registry/id/postcard-deck";

const scenes = [
  {
    title: "Lake Como",
    caption: "Italy · May 18",
    sky: "#fbdab1",
    sun: "#fb714c",
    far: "#bf7780",
    near: "#53435e",
    water: "#e69d79",
    ink: "#292f45",
  },
  {
    title: "Lofoten",
    caption: "Norway · Jun 05",
    sky: "#aacde5",
    sun: "#fff8d7",
    far: "#7188a9",
    near: "#305474",
    water: "#7eafc1",
    ink: "#102e44",
  },
  {
    title: "Yakushima",
    caption: "Japan · Jun 14",
    sky: "#dceac7",
    sun: "#ff9661",
    far: "#80ac93",
    near: "#407870",
    water: "#8fbeb1",
    ink: "#164546",
  },
  {
    title: "Lake Tekapo",
    caption: "New Zealand · Jul 03",
    sky: "#373363",
    sun: "#fff2cb",
    far: "#75639c",
    near: "#49376f",
    water: "#806cb1",
    ink: "#241e46",
  },
];

function Landscape({ index }: { index: number }) {
  const scene = scenes[index];
  if (!scene) return null;
  return (
    <View style={{ flex: 1, backgroundColor: scene.sky, overflow: "hidden" }}>
      <View style={[s.sun, { backgroundColor: scene.sun, left: index % 2 ? "24%" : "54%" }]} />
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={[
            s.ridge,
            {
              left: `${i * 42 - 25}%`,
              top: `${(index + i) % 2 ? 46 : 36}%`,
              backgroundColor: scene.far,
            },
          ]}
        />
      ))}
      <View
        style={[
          s.ridge,
          { left: index % 2 ? "57%" : "-24%", top: "43%", backgroundColor: scene.near },
        ]}
      />
      <View
        style={[
          s.ridge,
          { left: index % 2 ? "-37%" : "72%", top: "54%", backgroundColor: scene.near },
        ]}
      />
      <View style={[s.lake, { backgroundColor: scene.water }]}>
        {[16, 15, 14, 13, 12, 11, 10, 9, 8, 7].map((length, i) => (
          <View
            key={length}
            style={{
              position: "absolute",
              top: `${i * 9}%`,
              height: "3%",
              left: `${(index % 2 ? 27 : 57) + ((i * 7) % 14)}%`,
              width: `${length}%`,
              backgroundColor: scene.sun,
              opacity: 0.75 - i * 0.06,
            }}
          />
        ))}
      </View>
      <View
        style={[
          s.ridge,
          {
            backgroundColor: scene.ink,
            top: "90%",
            left: index % 2 ? "54%" : "-14%",
            transform: [{ rotate: index % 2 ? "-17deg" : "17deg" }],
          },
        ]}
      />
      {[42, 28, 36, 25, 14, 22].map((height, i) => (
        <View
          key={height}
          style={[
            s.pine,
            {
              height: `${height}%`,
              left: `${index % 2 ? 95 - i * 5 : i * 5}%`,
              backgroundColor: scene.ink,
            },
          ]}
        />
      ))}
      <View style={[s.boat, { backgroundColor: scene.ink, left: index % 2 ? "44%" : "51%" }]}>
        <View style={s.sail} />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  sun: { position: "absolute", top: "14%", width: "27%", aspectRatio: 1, borderRadius: 200 },
  ridge: { width: "72%", aspectRatio: 1, position: "absolute", transform: [{ rotate: "45deg" }] },
  lake: { position: "absolute", top: "64%", bottom: 0, width: "100%" },
  pine: {
    position: "absolute",
    bottom: "-2%",
    width: "7%",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  boat: {
    position: "absolute",
    width: "9%",
    height: "1.6%",
    bottom: "24%",
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  sail: {
    position: "absolute",
    width: "60%",
    aspectRatio: 0.62,
    bottom: "155%",
    left: "16%",
    backgroundColor: "#fff9ea",
    borderTopLeftRadius: 80,
  },
});

export default function Example() {
  return (
    <PostcardDeck
      cards={scenes.map(({ title, caption }, index) => ({
        id: title,
        title,
        caption,
        artwork: <Landscape index={index} />,
      }))}
    />
  );
}
