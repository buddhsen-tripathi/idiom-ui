"use client";

import { MotionIcon, type MotionIconProps, reveal } from "../internal/motion-icon";

const tracks = [reveal("top", 0, 190), reveal("middle", 45, 190), reveal("bottom", 90, 190)];

export const GripIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    holdOnHover
    secondary={
      <>
        <rect x="7" y="4" width="10" height="4" rx="2" />
        <rect x="7" y="10" width="10" height="4" rx="2" />
        <rect x="7" y="16" width="10" height="4" rx="2" />
      </>
    }
  >
    <g>
      <path data-part="top" d="M9 6h6" opacity="0" pathLength="1" />
      <circle fill="currentColor" stroke="none" cx="9" cy="6" r="1.25" />
      <circle fill="currentColor" stroke="none" cx="15" cy="6" r="1.25" />
    </g>
    <g>
      <path data-part="middle" d="M9 12h6" opacity="0" pathLength="1" />
      <circle fill="currentColor" stroke="none" cx="9" cy="12" r="1.25" />
      <circle fill="currentColor" stroke="none" cx="15" cy="12" r="1.25" />
    </g>
    <g>
      <path data-part="bottom" d="M9 18h6" opacity="0" pathLength="1" />
      <circle fill="currentColor" stroke="none" cx="9" cy="18" r="1.25" />
      <circle fill="currentColor" stroke="none" cx="15" cy="18" r="1.25" />
    </g>
  </MotionIcon>
);
