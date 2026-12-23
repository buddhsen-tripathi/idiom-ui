"use client";

import {
  draw,
  MotionIcon,
  type MotionIconProps,
  type Track,
  tint,
  transform,
} from "../internal/motion-icon";

const tracks: Track[] = [
  transform("sand", ["none", "scale(.1)", "scale(.1)", "none"], 0, 890),
  tint("sand", 0, 420),
  draw("fall", 0),
  tint("pile", 225, 565),
  { part: "pile", frames: { opacity: [0, 1, 0] }, duration: 565, delay: 225 },
];

export const HourglassIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M7 3h10v4l-5 5-5-5Z" />}>
    <path d="M5 3h14M5 21h14M7 3v4l10 10v4m0-18v4L7 17v4" />
    <path
      data-part="sand"
      style={{ transformOrigin: "12px 11px" }}
      fill="currentColor"
      fillOpacity="0"
      d="M8 7h8l-4 4Z"
    />
    <path data-part="fall" pathLength="1" opacity="0" d="M12 12v5" />
    <path data-part="pile" opacity="0" fill="currentColor" fillOpacity="0" d="M8 20l4-3 4 3Z" />
  </MotionIcon>
);
