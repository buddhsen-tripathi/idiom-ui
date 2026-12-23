"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "lid",
    frames: { transform: ["scaleY(1)", "scaleY(0.04)", "scaleY(1)"] },
    duration: 320,
  },
  {
    part: "pupil",
    frames: { transform: ["translateX(0px)", "translateX(2px)", "translateX(0px)"] },
    delay: 180,
    duration: 530,
  },
];

export const EyeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <g data-follow="lid" style={{ transformOrigin: "12px 12px" }}>
        <circle data-follow="pupil" cx="12" cy="12" r="3.25" />
      </g>
    }
  >
    <g data-part="lid" style={{ transformOrigin: "12px 12px" }}>
      <path d="M2 12Q12-3 22 12 12 27 2 12Z" />
      <circle data-part="pupil" cx="12" cy="12" r="3.25" />
    </g>
  </MotionIcon>
);
