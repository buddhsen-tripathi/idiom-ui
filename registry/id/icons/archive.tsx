"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("lid", ["rotate(0deg)", "rotate(11deg)"], 0, 330),
  reveal("paper", 70),
];

export const ArchiveIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="4.75" y="8.5" width="14.5" height="11.5" rx="1.4" />}
    holdOnHover
  >
    <path d="M4.75 8.5v10A1.5 1.5 0 0 0 6.25 20h11.5a1.5 1.5 0 0 0 1.5-1.5v-10" />
    <rect
      data-part="lid"
      style={{ transformOrigin: "19px 8.5px" }}
      x="3"
      y="4"
      width="18"
      height="4.5"
      rx="1"
    />
    <path data-part="handle" pathLength="1" d="M10 13h4" />
    <path data-part="paper" pathLength="1" opacity="0" d="M8 8.5h8" />
  </MotionIcon>
);
