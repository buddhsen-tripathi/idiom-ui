"use client";

import { draw, MotionIcon, type MotionIconProps, tint } from "../internal/motion-icon";

const heart =
  "M12 20.75C9.25 18.5 2.5 14.5 2.5 9.2 2.5 3.6 9 1.9 12 6.75 15 1.9 21.5 3.6 21.5 9.2 21.5 14.5 14.75 18.5 12 20.75Z";

const tracks = [tint("outline", 0, 740), draw("beat", 0, 800)];

export const HeartIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={heart} />}>
    <path data-part="outline" fill="currentColor" fillOpacity="0" d={heart} />
    <path
      data-part="beat"
      pathLength="1"
      opacity="0"
      d="M5.75 11.75h3.5L11 9l2 5.5 1.7-2.75h3.55"
    />
  </MotionIcon>
);
