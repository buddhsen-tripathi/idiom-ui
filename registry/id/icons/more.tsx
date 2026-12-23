"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("frame", 0, 360)];

export const MoreIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="1.5" y="7.75" width="21" height="8.5" rx="4.25" />}
    holdOnHover
  >
    <circle
      data-part="start"
      style={{ transformOrigin: "5px 12px" }}
      fill="currentColor"
      stroke="none"
      cx="5"
      cy="12"
      r="1.65"
    />
    <circle
      data-part="middle"
      style={{ transformOrigin: "12px 12px" }}
      fill="currentColor"
      stroke="none"
      cx="12"
      cy="12"
      r="1.65"
    />
    <circle
      data-part="end"
      style={{ transformOrigin: "19px 12px" }}
      fill="currentColor"
      stroke="none"
      cx="19"
      cy="12"
      r="1.65"
    />
    <path
      data-part="frame"
      pathLength="1"
      opacity="0"
      d="M12 5.5H17a6.5 6.5 0 0 1 0 13H7a6.5 6.5 0 0 1 0-13Z"
    />
  </MotionIcon>
);
