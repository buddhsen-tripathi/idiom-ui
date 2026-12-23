"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "arrow",
    frames: {
      transform: ["translateY(0px)", "translateY(-1.6px)", "translateY(3px)", "translateY(0px)"],
    },
  },
  {
    part: "tray",
    frames: { transform: ["translateY(0px)", "translateY(1.2px)", "translateY(0px)"] },
    delay: 230,
    duration: 360,
  },
];

export const DownloadIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="tray"
        d="M3.5 15.5V18a2.5 2.5 0 0 0 2.5 2.5h12a2.5 2.5 0 0 0 2.5-2.5v-2.5Z"
      />
    }
  >
    <path data-part="arrow" d="M12 3v12m-5-5 5 5 5-5" />
    <path data-part="tray" d="M3.5 15.5V18a2.5 2.5 0 0 0 2.5 2.5h12a2.5 2.5 0 0 0 2.5-2.5v-2.5" />
  </MotionIcon>
);
