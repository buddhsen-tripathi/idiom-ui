"use client";

import { MotionIcon, type MotionIconProps, type Track, transform } from "../internal/motion-icon";

const tracks: Track[] = [
  transform("upper-fill", ["none", "scaleX(.4167)", "scaleX(.4167)", "none"], 0, 790),
  transform("lower-fill", ["none", "scaleX(2.1667)", "scaleX(2.1667)", "none"], 90, 790),
  {
    part: "high",
    frames: {
      transform: ["translateX(0px)", "translateX(-7px)", "translateX(-7px)", "translateX(0px)"],
    },
    duration: 790,
  },
  {
    part: "low",
    frames: {
      transform: ["translateX(0px)", "translateX(7px)", "translateX(7px)", "translateX(0px)"],
    },
    delay: 90,
    duration: 790,
  },
];

export const SlidersIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect
          data-part="upper-fill"
          style={{ transformOrigin: "3px 7px" }}
          x="3"
          y="5"
          width="12"
          height="4"
          rx="2"
        />
        <rect
          data-part="lower-fill"
          style={{ transformOrigin: "3px 17px" }}
          x="3"
          y="15"
          width="6"
          height="4"
          rx="2"
        />
      </>
    }
  >
    <path d="M3 7h18M3 17h18" />
    <circle data-part="high" cx="15" cy="7" r="3" fill="currentColor" stroke="none" />
    <circle data-part="low" cx="9" cy="17" r="3" fill="currentColor" stroke="none" />
  </MotionIcon>
);
