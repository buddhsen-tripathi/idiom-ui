"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform("divider", ["none", "translate(4px, 0px)"], 0, 300),
  transform("pane", ["none", "scaleX(.43)"], 0, 300),
  { part: "pane", duration: 280, frames: { fillOpacity: [0, 0.21] } },
];

export const PanelIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="pane"
        style={{ transformOrigin: "21px 12px" }}
        d="M14 4.5h5q2 0 2 2v11q0 2-2 2h-5Z"
      />
    }
    holdOnHover
  >
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path data-part="divider" d="M14 4.5v15" />
    <path
      data-part="pane"
      style={{ transformOrigin: "21px 12px" }}
      fill="currentColor"
      fillOpacity="0"
      stroke="none"
      d="M14 4.5h5q2 0 2 2v11q0 2-2 2h-5Z"
    />
  </MotionIcon>
);
