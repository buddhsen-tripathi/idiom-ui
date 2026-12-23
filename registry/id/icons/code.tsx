"use client";

import { MotionIcon, type MotionIconProps, trace, transform } from "../internal/motion-icon";

const tracks = [
  transform("left", ["none", "translate(2px,0px)", "translate(2px,0px)", "none"], 0, 640),
  trace("slash", 0),
  transform("right", ["none", "translate(-2px,0px)", "translate(-2px,0px)", "none"], 0, 640),
];

export const CodeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <path data-follow="left" d="M7 7l-5 5 5 5Z" />
        <path data-follow="right" d="M17 7l5 5-5 5Z" />
      </>
    }
  >
    <path data-part="left" d="M7 7l-5 5 5 5" />
    <path data-part="slash" pathLength="1" d="M14 4l-4 16" />
    <path data-part="right" d="M17 7l5 5-5 5" />
  </MotionIcon>
);
