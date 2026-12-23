"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("rail", ["none", "translate(-3px, 0px)"], 0, 300),
  { part: "items", duration: 250, frames: { opacity: [1, 0] } },
  transform("rail-fill", ["none", "scaleX(.5714)"], 0, 300),
  reveal("content", 90),
  reveal("row", 135),
];

export const SidebarIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-part="rail-fill"
        style={{ transformOrigin: "3px 12px" }}
        d="M10 4.5v15H5q-2 0-2-2v-11q0-2 2-2Z"
      />
    }
    holdOnHover
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="rail" d="M10 4.5v15" />
    <g data-part="items">
      <circle fill="currentColor" stroke="none" cx="6.5" cy="9" r="0.9" />
      <circle fill="currentColor" stroke="none" cx="6.5" cy="13" r="0.9" />
    </g>
    <path data-part="content" pathLength="1" opacity="0" d="M11 9h6" />
    <path data-part="row" pathLength="1" opacity="0" d="M11 13h4" />
  </MotionIcon>
);
