"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("inner", 0, 230), reveal("outer", 60, 280)];

export const CreditCardIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M2.5 9.5V7q0-2 2-2h15q2 0 2 2v2.5Z" />}
    holdOnHover
  >
    <rect x="2.5" y="5" width="19" height="14" rx="2" />
    <path d="M2.5 9.5h19" />
    <path data-part="number" pathLength="1" d="M6.5 14.5h4" />
    <path data-part="inner" pathLength="1" opacity="0" d="M14.5 13.5q.75 1 0 2" />
    <path data-part="outer" opacity="0" pathLength="1" d="M17 12.5q1.5 2 0 4" />
  </MotionIcon>
);
