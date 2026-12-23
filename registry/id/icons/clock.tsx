"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  { part: "minute", frames: { transform: ["rotate(0deg)", "rotate(360deg)"] }, duration: 870 },
  {
    part: "hour",
    frames: { transform: ["rotate(0deg)", "rotate(22deg)", "rotate(0deg)"] },
    duration: 870,
  },
];

export const ClockIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<circle cx="12" cy="12" r="9" />}>
    <circle cx="12" cy="12" r="9" />
    <path data-part="minute" style={{ transformOrigin: "12px 12px" }} d="M12 12V6.5" />
    <path data-part="hour" style={{ transformOrigin: "12px 12px" }} d="m12 12 3.4 2" />
  </MotionIcon>
);
