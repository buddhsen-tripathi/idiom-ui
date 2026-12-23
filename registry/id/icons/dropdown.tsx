"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("option", 60),
  transform("first", ["none", "translate(1.5px, 0px)"], 0, 300),
  transform("second", ["none", "translate(1.5px, 0px)"], 40, 300),
];

export const DropdownIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="3.5" width="18" height="6" rx="1.25" />}
    holdOnHover
  >
    <rect x="3" y="3.5" width="18" height="6" rx="1.25" />
    <path data-part="first" pathLength="1" d="M4 14.5h16" />
    <path data-part="second" pathLength="1" d="M4 19.5h10" />
    <path data-part="option" pathLength="1" opacity="0" d="M2.5 14h.1" />
  </MotionIcon>
);
