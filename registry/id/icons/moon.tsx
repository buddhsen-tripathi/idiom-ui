"use client";

import { draw, MotionIcon, type MotionIconProps, sweep } from "../internal/motion-icon";

const crescent =
  "M10.5 2.8C5.9 3.6 2.8 7.4 2.8 12A9.2 9.2 0 0 0 12 21.2C16.6 21.2 20.4 18.1 21.2 13.5 14.9 15.6 8.4 9.1 10.5 2.8Z";

const tracks = [sweep("crescent", 0, 820), draw("twinkle", 20, 750)];

export const MoonIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={crescent} />}>
    <path data-part="crescent" pathLength="1" d={crescent} />
    <path
      data-part="twinkle"
      pathLength="1"
      opacity="0"
      d="M16.5 2.75Q17 6 20.25 6.5 17 7 16.5 10.25 16 7 12.75 6.5 16 6 16.5 2.75Z"
    />
  </MotionIcon>
);
