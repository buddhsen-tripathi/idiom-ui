"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const cloud = "M6.75 19a5 5 0 0 1-1.2-9.85A6.9 6.9 0 0 1 19 10.75 4.2 4.2 0 0 1 18 19Z";

const tracks: Track[] = [reveal("shaft"), reveal("tip", 65)];

export const CloudIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={cloud} />} holdOnHover>
    <path data-part="outline" pathLength="1" d={cloud} />
    <path data-part="shaft" pathLength="1" opacity="0" d="M12 15V9" />
    <path data-part="tip" opacity="0" pathLength="1" d="M9 12l3-3 3 3" />
  </MotionIcon>
);
