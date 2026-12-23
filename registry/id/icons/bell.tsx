"use client";

import { draw, MotionIcon, type MotionIconProps, transform } from "../internal/motion-icon";

const dome =
  "M5.7 10.15a6.3 6.3 0 1 1 12.6 0c0 4.35 2.2 5.2 2.2 6.55 0 .7-.5 1.05-1.25 1.05H4.75c-.75 0-1.25-.35-1.25-1.05 0-1.35 2.2-2.2 2.2-6.55Z";

const tracks = [
  transform("dome", ["none", "rotate(-9deg)", "rotate(8deg)", "rotate(-4deg)", "none"], 0, 740),
  transform("clapper", ["none", "rotate(9deg)", "rotate(-7deg)", "none"], 55, 580),
  draw("left-ring", 70),
  draw("right-ring", 135),
];

export const BellIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d={dome} data-follow="dome" style={{ transformOrigin: "12px 4px" }} />}
  >
    <path data-part="dome" style={{ transformOrigin: "12px 4px" }} d={dome} />
    <path data-part="clapper" style={{ transformOrigin: "12px 4px" }} d="M10 20.25q2 2 4 0" />
    <path data-part="left-ring" pathLength="1" opacity="0" d="M2 10a10 10 0 0 1 2-6" />
    <path data-part="right-ring" pathLength="1" opacity="0" d="M22 10a10 10 0 0 0-2-6" />
  </MotionIcon>
);
