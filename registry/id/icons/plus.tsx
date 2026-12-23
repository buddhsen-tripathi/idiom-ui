"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("horizontal", ["none", "scaleX(.75)"], 0, 290),
  transform("vertical", ["none", "scaleY(.75)"], 0, 290),
  reveal("frame", 50),
];

export const PlusIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6Z" />}
    holdOnHover
  >
    <path
      data-part="horizontal"
      style={{ transformOrigin: "12px 12px" }}
      pathLength="1"
      d="M4 12h16"
    />
    <path
      data-part="vertical"
      style={{ transformOrigin: "12px 12px" }}
      pathLength="1"
      d="M12 4v16"
    />
    <path
      data-part="frame"
      pathLength="1"
      opacity="0"
      d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19Z"
    />
  </MotionIcon>
);
