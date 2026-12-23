"use client";

import { MotionIcon, type MotionIconProps, transform } from "../internal/motion-icon";

const tracks = [
  transform("meridian", ["none", "scaleX(1.94)", "scaleX(0)", "none"], 0, 875),
  transform("longitude", ["none", "scaleX(-.2)", "scaleX(-1.8)", "scaleX(-1)"], 0, 875),
];

export const GlobeIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <path
        data-follow="meridian"
        style={{ transformOrigin: "12px 12px" }}
        d="M12 2.75c-5.75 5-5.75 13.5 0 18.5 5.75-5 5.75-13.5 0-18.5Z"
      />
    }
  >
    <circle cx="12" cy="12" r="9.25" />
    <path d="M2.75 12h18.5" />
    <path
      data-part="meridian"
      style={{ transformOrigin: "12px 12px" }}
      d="M12 2.75c-5.75 5-5.75 13.5 0 18.5 5.75-5 5.75-13.5 0-18.5Z"
    />
    <path
      data-part="longitude"
      style={{ transformOrigin: "12px 12px" }}
      d="M12 2.75c5.75 5 5.75 13.5 0 18.5"
    />
  </MotionIcon>
);
