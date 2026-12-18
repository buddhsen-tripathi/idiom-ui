"use client";
import { useId } from "react";
import { WorkspaceSidebar } from "../../../registry/id/workspace-sidebar";

const icons = {
  library: "M3 6h18v15H3zM6 3h12M3 17l5-5 4 4 3-3 6 6M16 10h.01",
  shared:
    "M15 20v-2a6 6 0 0 0-12 0v2M12.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM16 4a3.5 3.5 0 0 1 0 6.5M17 14a6 6 0 0 1 4 6",
  archive: "M3 4h18v5H3zM5 9v11h14V9M10 13h4",
  photos: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  heart: "M12 21 4 13C-2 6 6 0 12 7c6-7 14-1 8 6z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  folder: "M3 5h6l2 2h10v12H3z",
};

function glyph(name: keyof typeof icons, size = 16) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

const landscapes = {
  dawn: ["#e97451", "#ffcf86", "#df7250", "#ad4743", "#572d43", "#2b2035"],
  mist: ["#599cb2", "#ffe5b8", "#7aa7a1", "#4c8383", "#26505b", "#112e37"],
  dusk: ["#273974", "#e8adbc", "#92729a", "#564675", "#393468", "#1e2049"],
};

type Scene = keyof typeof landscapes;
function Cover({ scene, small = false }: { scene: Scene; small?: boolean }) {
  const sky = useId();
  const [top, bottom, far, mid, near, ink] = landscapes[scene];
  const sun = { dawn: 153, mist: 76, dusk: 123 }[scene];
  return (
    <svg
      aria-hidden="true"
      className={
        small
          ? "size-[18px] rounded-[5px]"
          : "h-24 w-full rounded-(--id-radius) motion-safe:[&_stop]:transition-[stop-color] motion-safe:[&_path]:transition-[fill,stroke] motion-safe:[&_circle]:transition-[cx,cy,r] motion-safe:[&_*]:duration-700 motion-safe:[&_*]:ease-in-out"
      }
      viewBox="0 0 240 104"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor={top} />
          <stop offset=".65" stopColor={bottom} />
        </linearGradient>
      </defs>
      <path fill={`url(#${sky})`} d="M0 0H240V104H0z" />
      <circle
        cx={sun}
        cy={scene === "dusk" ? 20 : 37}
        r={scene === "dusk" ? 9 : 17}
        fill="#fff8cd"
      />
      <path
        fill="#fff"
        opacity=".28"
        d="M0 25h26l4-3h23l6 2h37l-17 1H50l-7 2H0zm124 7h34l9-3h30l4 2h39v2H125Z"
      />
      <g>
        <path fill={far} d="M0 49 39 31l27 19 17-5 17 6 15-7 18 6 37-9 26 9 44-21v75H0Z" />
        <path fill={mid} d="M0 35 25 45l27-11 25 15 10 1 23 11 17-5 16 5 40-14 12 2 45-12v67H0Z" />
        <path fill={near} d="M0 40 37 54l16 2 23 8 32 5 40-4 24-6 10 1 58-20v64H0Z" />
        <path fill={bottom} opacity=".86" d="M83 68h87l-42 6 59 8-116 9h-22l108-9-47-8 26-4Z" />
        <path fill={ink} d="M0 62q40 9 81 29l52-4q66-7 107-24v41H0z" />
        {Array.from({ length: 38 }, (_, i) => {
          const x = i % 2 ? 240 - i * 1.9 : i * 1.9;
          const h = 12 + ((i * 19) % 23);
          return (
            <path
              key={x}
              transform={`translate(${x} ${75 + i * 0.53}) scale(${h / 28})`}
              fill={ink}
              d="M0-28 4-16 2-17 6-9 3-10 8 0H-8l5-10-3 1 4-8-2 1Z"
            />
          );
        })}
        <path
          d="M77 19q3 0 4 2 1-2 4-2m5-5q2 0 3 1 1-1 3-1m-5 10q2 0 3 1 1-1 3-1"
          stroke={ink}
          strokeWidth="1.2"
          fill="none"
        />
      </g>
    </svg>
  );
}

function album(label: string, count: number, scene: Scene, icon?: keyof typeof icons) {
  return {
    id: label,
    label,
    count,
    icon: icon ? glyph(icon) : <Cover scene={scene} small />,
    preview: (
      <figure className="relative isolate overflow-hidden rounded-(--id-radius)">
        <Cover scene={scene} />
        <figcaption
          key={label}
          className="id-change absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pt-6 pb-2.5 text-xs font-semibold text-white"
        >
          {label}
        </figcaption>
      </figure>
    ),
  };
}

const sections = [
  {
    id: "library",
    label: "My library",
    icon: glyph("library", 19),
    items: [
      album("All photos", 186, "mist", "photos"),
      album("Favorites", 29, "dawn", "heart"),
      album("Recents", 12, "dusk", "clock"),
    ],
    group: {
      label: "Albums",
      items: [
        album("Golden hour", 36, "dawn"),
        album("Highlands", 42, "mist"),
        album("Blue hour", 18, "dusk"),
      ],
    },
  },
  {
    id: "shared",
    label: "Shared",
    icon: glyph("shared", 19),
    items: [album("Shared with me", 64, "dusk", "shared"), album("My links", 24, "mist", "folder")],
    group: {
      label: "Contributors",
      items: [album("Ada Park", 22, "mist"), album("Tom Reyes", 42, "dawn")],
    },
  },
  {
    id: "archive",
    label: "Archive",
    icon: glyph("archive", 19),
    items: [album("All archived", 92, "dawn", "archive")],
    group: {
      label: "By year",
      items: [album("2025", 31, "mist"), album("2024", 35, "dusk"), album("2023", 26, "dawn")],
    },
  },
];

export default function Example() {
  return (
    <div className="mx-auto w-full max-w-[310px]">
      <WorkspaceSidebar
        label="Photo workspace"
        sections={sections}
        defaultValue="Golden hour"
        mark={
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect width="30" height="30" rx="9" fill="var(--id-series)" />
            <g fill="white">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <rect
                  key={angle}
                  x="13.5"
                  y="4.5"
                  width="3"
                  height="8"
                  rx="1.5"
                  transform={`rotate(${angle} 15 15) skewX(8)`}
                />
              ))}
            </g>
          </svg>
        }
      />
    </div>
  );
}
