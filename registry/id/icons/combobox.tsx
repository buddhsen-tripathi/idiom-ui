"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("caret", ["none", "translate(0px, 1px)"], 0, 300),
  reveal("line", 60),
  transform("option", ["none", "translate(0px, -1.8px)"], 0, 300),
];

export const ComboboxIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 6h8.5Q22 6 22 7.5v9q0 1.5-1.5 1.5H12Z" />}
    holdOnHover
  >
    <rect x="2" y="6" width="20" height="12" rx="1.5" />
    <path data-part="option" pathLength="1" d="M6 12h4" />
    <path data-part="caret" style={{ transformOrigin: "16px 12px" }} d="M14 11l2 2 2-2" />
    <path data-part="line" pathLength="1" opacity="0" d="M6 14h3" />
  </MotionIcon>
);
