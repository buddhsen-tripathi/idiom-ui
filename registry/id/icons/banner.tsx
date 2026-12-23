"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("alert", 0), trace("message", 110)];

export const BannerIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M9 6v12H3.5A1.5 1.5 0 0 1 2 16.5v-9A1.5 1.5 0 0 1 3.5 6Z" />}
  >
    <rect x="2" y="6" width="20" height="12" rx="1.5" />
    <path d="M6.25 14.5h.01" />
    <path data-part="alert" pathLength="1" d="M6.25 9.5v2" />
    <path data-part="message" pathLength="1" d="M10.5 12h7.5" />
  </MotionIcon>
);
