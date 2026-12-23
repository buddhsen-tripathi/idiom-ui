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
  reveal("rim", 80),
];

export const TrashIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M6 6l1 13.5q.1 1.5 1.5 1.5h7q1.4 0 1.5-1.5L18 6Z" />}
    holdOnHover
  >
    <path d="M6 6l1 13.5q.1 1.5 1.5 1.5h7q1.4 0 1.5-1.5L18 6" />
    <path data-part="lid" style={{ transformOrigin: "18px 6px" }} d="M3 6h18M9 6V3h6v3" />
    <path data-part="left" pathLength="1" d="M10 10v7" />
    <path data-part="right" pathLength="1" d="M14 10v7" />
    <path data-part="rim" pathLength="1" opacity="0" d="M7 6h10" />
  </MotionIcon>
);
