"use client";

import { MotionIcon, type MotionIconProps, trace, transform } from "../internal/motion-icon";

const tracks = [trace("tail", 0, 690), transform("tip", ["none", "scaleY(.1)", "none"], 125, 495)];

export const ReplyIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path data-follow="tip" style={{ transformOrigin: "3px 11px" }} d="M9 5l-6 6 6 6Z" />
    }
  >
    <path data-part="tail" pathLength="1" d="M21 19q-1.5-8-10-8H3" />
    <path data-part="tip" style={{ transformOrigin: "3px 11px" }} d="m9 5-6 6 6 6" />
  </MotionIcon>
);
