"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const paper = "M5 3.5h14V21l-3.5-2-3.5 2-3.5-2L5 21Z";

const tracks = [trace("line", 0), trace("amount", 110)];

export const ReceiptIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={paper} />}>
    <path d={paper} />
    <path data-part="line" pathLength="1" d="M8.5 8.5h7" />
    <path data-part="amount" pathLength="1" d="M8.5 13h4" />
  </MotionIcon>
);
