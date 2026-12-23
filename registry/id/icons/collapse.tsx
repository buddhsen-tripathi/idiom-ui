"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("rail"),
  transform("leading", ["none", "translate(1px, 0px)"], 0, 300),
  transform("trailing", ["none", "translate(1px, 0px)"], 0, 300),
];

export const CollapseIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <path data-follow="leading" d="M11 6.5 5.5 12l5.5 5.5Z" />
        <path data-follow="trailing" d="M18.5 6.5 13 12l5.5 5.5Z" />
      </>
    }
    holdOnHover
  >
    <path data-part="leading" pathLength="1" d="M11 6.5 5.5 12l5.5 5.5" />
    <path data-part="trailing" pathLength="1" d="M18.5 6.5 13 12l5.5 5.5" />
    <path data-part="rail" pathLength="1" opacity="0" d="M3.25 5v14" />
  </MotionIcon>
);
