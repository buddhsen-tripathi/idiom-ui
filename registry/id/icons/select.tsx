"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("choice", ["none", "translate(0px, 1.25px)"], 0, 300),
  reveal("option", 45),
];

export const SelectIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="5" width="18" height="14" rx="1.75" />}
    holdOnHover
  >
    <rect x="3" y="5" width="18" height="14" rx="1.75" />
    <path data-part="choice" style={{ transformOrigin: "12px 12px" }} d="M8 10l4 4 4-4" />
    <path data-part="option" pathLength="1" opacity="0" d="M8 8h8" />
  </MotionIcon>
);
