"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("trail", 70),
  transform("tip", ["none", "translate(1px, 0px)"], 0, 300),
  transform("shaft", ["none", "scaleX(.84) translateX(5px)"], 0, 300),
];

export const ArrowIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path data-follow="tip" d="M13.5 5l7 7-7 7Z" />}
    holdOnHover
  >
    <path data-part="shaft" pathLength="1" d="M3.5 12h17" />
    <path data-part="tip" style={{ transformOrigin: "20.5px 12px" }} d="M13.5 5l7 7-7 7" />
    <path data-part="trail" pathLength="1" opacity="0" d="M2.5 12h1.5" />
  </MotionIcon>
);
