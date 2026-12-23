"use client";

import {
  MotionIcon,
  type MotionIconProps,
  type Track,
  tint,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("page", ["none", "scaleX(.2) skewY(-15deg)", "scaleX(-1)"], 0, 790),
  { part: "page", frames: { opacity: [0, 1, 1, 0] }, duration: 790, delay: 0 },
  tint("page", 0, 790),
];

export const BookIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M12 20.25Q16 17.75 21.5 19V4.75Q16 3.5 12 6Z" />}
  >
    <path d="M12 6Q8 3.5 2.5 4.75V19q5.5-1.25 9.5 1.25V6ZM12 20.25Q16 17.75 21.5 19V4.75Q16 3.5 12 6" />
    <path
      data-part="page"
      opacity="0"
      style={{ transformOrigin: "12px 12px" }}
      fill="currentColor"
      fillOpacity="0"
      d="M12 20.25Q16 17.75 21.5 19V4.75Q16 3.5 12 6Z"
    />
  </MotionIcon>
);
