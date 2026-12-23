"use client";

import {
  MotionIcon,
  type MotionIconProps,
  sweep,
  type Track,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("ring", ["rotate(0deg)", "rotate(360deg)"], 0, 810),
  sweep("ring", 0, 810),
  { part: "first", frames: { opacity: [1, 0, 0, 1] }, duration: 350, delay: 25 },
  { part: "second", frames: { opacity: [1, 0, 0, 1] }, duration: 355, delay: 120 },
];

export const LoaderIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="ring"
        style={{ transformOrigin: "12px 12px" }}
        d="M12 3a9 9 0 1 1-9 9H7a5 5 0 1 0 5-5Z"
      />
    }
  >
    <path
      data-part="ring"
      style={{ transformOrigin: "12px 12px" }}
      pathLength="1"
      d="M12 3a9 9 0 1 1-9 9"
    />
    <circle data-part="first" fill="currentColor" stroke="none" cx="4" cy="8" r="1.05" />
    <circle data-part="second" fill="currentColor" stroke="none" cx="7.3" cy="4.5" r="1.05" />
  </MotionIcon>
);
