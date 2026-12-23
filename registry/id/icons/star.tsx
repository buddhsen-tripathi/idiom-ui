"use client";

import { draw, MotionIcon, type MotionIconProps, sweep, tint } from "../internal/motion-icon";

const star =
  "M12 2.75 14.93 8.75 21.5 9.65 16.7 14.3 17.9 20.9 12 17.75 6.1 20.9 7.3 14.3 2.5 9.65 9.07 8.75Z";

const tracks = [sweep("outline", 0, 760), tint("outline", 130), draw("spark", 90)];

export const StarIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={star} />}>
    <path data-part="outline" pathLength="1" fill="currentColor" fillOpacity="0" d={star} />
    <path data-part="spark" pathLength="1" opacity="0" d="M9.5 12 12 9.5 14.5 12" />
  </MotionIcon>
);
