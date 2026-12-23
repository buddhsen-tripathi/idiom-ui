"use client";

import { draw, MotionIcon, type MotionIconProps, tint, transform } from "../internal/motion-icon";

const tracks = [
  tint("button", 50, 480),
  transform(
    "pointer",
    ["none", "translate(-1.7px,-1.7px)", "translate(-1.7px,-1.7px)", "none"],
    0,
    640,
  ),
  draw("click", 140),
];

export const ButtonIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="3" y="5.75" width="18" height="10.5" rx="2" />}
  >
    <path
      data-part="button"
      fill="currentColor"
      fillOpacity="0"
      d="M9 16.25H5a2 2 0 0 1-2-2v-6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V12"
    />
    <path data-part="pointer" d="M12 11l3.5 10 1.75-4 4-1.75Z" />
    <path data-part="click" pathLength="1" opacity="0" d="M8 10 6.25 8.5" />
  </MotionIcon>
);
