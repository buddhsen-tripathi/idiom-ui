"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("command", 10, 280),
  transform("caret", ["none", "translate(1.5px, 0px)"], 0, 300),
];

export const TerminalIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="5" width="18" height="14" rx="1.75" />}
    holdOnHover
  >
    <rect x="3" y="5" width="18" height="14" rx="1.75" />
    <path data-part="prompt" pathLength="1" d="M7 9l3 3-3 3" />
    <path data-part="caret" d="M13 15h4" />
    <path data-part="command" pathLength="1" opacity="0" d="M11.75 10h5" />
  </MotionIcon>
);
