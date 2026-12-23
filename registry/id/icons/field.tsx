"use client";

import { draw, MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("label", 0), draw("value", 50), trace("hint", 125)];

export const FieldIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="8" width="18" height="9" rx="1.25" />}
  >
    <rect x="3" y="8" width="18" height="9" rx="1.25" />
    <path data-part="label" pathLength="1" d="M3 4h9" />
    <path data-part="value" pathLength="1" opacity="0" d="M6 12.5h6" />
    <path data-part="hint" pathLength="1" d="M3 21h13" />
  </MotionIcon>
);
