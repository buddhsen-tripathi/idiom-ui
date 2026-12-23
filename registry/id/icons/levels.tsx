"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "a",
    frames: {
      transform: ["scaleY(1)", "scaleY(1.9)", "scaleY(0.56)", "scaleY(1.52)", "scaleY(1)"],
    },
  },
  {
    part: "b",
    frames: {
      transform: ["scaleY(1)", "scaleY(0.35)", "scaleY(0.56)", "scaleY(0.28)", "scaleY(1)"],
    },
    delay: 70,
  },
  {
    part: "c",
    frames: {
      transform: ["scaleY(1)", "scaleY(1.55)", "scaleY(0.56)", "scaleY(1.24)", "scaleY(1)"],
    },
    delay: 140,
  },
  {
    part: "d",
    frames: {
      transform: ["scaleY(1)", "scaleY(2.6)", "scaleY(0.56)", "scaleY(2.08)", "scaleY(1)"],
    },
    delay: 210,
  },
];

export const LevelsIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={
      <>
        <rect
          data-follow="a"
          style={{ transformOrigin: "6px 12px" }}
          x="4.5"
          y="9"
          width="3"
          height="6"
          rx="1.5"
        />
        <rect
          data-follow="b"
          style={{ transformOrigin: "10px 12px" }}
          x="8.5"
          y="4"
          width="3"
          height="16"
          rx="1.5"
        />
        <rect
          data-follow="c"
          style={{ transformOrigin: "14px 12px" }}
          x="12.5"
          y="7"
          width="3"
          height="10"
          rx="1.5"
        />
        <rect
          data-follow="d"
          style={{ transformOrigin: "18px 12px" }}
          x="16.5"
          y="10"
          width="3"
          height="4"
          rx="1.5"
        />
      </>
    }
  >
    <g style={{ transformOrigin: "12px 12px" }}>
      <path data-part="a" style={{ transformOrigin: "6px 12px" }} d="M6 9v6" />
      <path data-part="b" style={{ transformOrigin: "10px 12px" }} d="M10 4v16" />
      <path data-part="c" style={{ transformOrigin: "14px 12px" }} d="M14 7v10" />
      <path data-part="d" style={{ transformOrigin: "18px 12px" }} d="M18 10v4" />
    </g>
  </MotionIcon>
);
