"use client";

import { MotionIcon, type MotionIconProps, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "satellite",
    duration: 960,
    frames: {
      transform: Array.from({ length: 33 }, (_, index) => {
        const angle = (index * Math.PI) / 16;
        const x = 10.5 * (1 - Math.cos(angle));
        const y = 6.25 * Math.sin(angle);
        return `translate(${x}px, ${y}px)`;
      }),
    },
  },
];

export const OrbitIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<ellipse cx="12" cy="12" rx="10.5" ry="6.25" transform="rotate(-35 12 12)" />}
  >
    <circle cx="12" cy="12" r="2.75" fill="currentColor" stroke="none" />
    <g transform="rotate(-35 12 12)">
      <ellipse cx="12" cy="12" rx="10.5" ry="6.25" />
      <circle data-part="satellite" cx="1.5" cy="12" r="1.75" fill="currentColor" stroke="none" />
    </g>
  </MotionIcon>
);
