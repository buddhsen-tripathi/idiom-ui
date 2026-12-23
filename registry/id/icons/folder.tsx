"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const cover = "M3 10.25h18l-1.25 8q-.15 1.25-1.5 1.25H5q-1.5 0-1.5-1.5Z";

const tracks: Track[] = [
  transform("cover", ["none", "skewX(-11deg) scaleY(.55)"], 0, 340),
  { part: "cover", duration: 280, frames: { fillOpacity: [0, 0.21] } },
  reveal("file", 95),
];

export const FolderIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d={cover} data-follow="cover" style={{ transformOrigin: "3px 19.5px" }} />}
    holdOnHover
  >
    <path d="M3 17V6a1.5 1.5 0 0 1 1.5-1.5h5L12 7h6.5A1.5 1.5 0 0 1 20 8.5V10" />
    <path
      data-part="cover"
      style={{ transformOrigin: "3px 19.5px" }}
      fill="currentColor"
      fillOpacity="0"
      d={cover}
    />
    <path data-part="file" pathLength="1" opacity="0" d="M7 12h10" />
  </MotionIcon>
);
