"use client";

import { MotionIcon, type MotionIconProps, type Track, trace } from "../internal/motion-icon";

const tracks: Track[] = [
  {
    part: "point-1",
    frames: { transform: ["none", "translate(2px,-2px)", "none"] },
    duration: 510,
    delay: 0,
  },
  {
    part: "point-2",
    frames: { transform: ["none", "translate(1px,3px)", "none"] },
    duration: 510,
    delay: 40,
  },
  {
    part: "point-3",
    frames: { transform: ["none", "translate(0px,-4px)", "none"] },
    duration: 510,
    delay: 80,
  },
  {
    part: "point-4",
    frames: { transform: ["none", "translate(0px,2px)", "none"] },
    duration: 510,
    delay: 120,
  },
  {
    part: "point-5",
    frames: { transform: ["none", "translate(0px,-4px)", "none"] },
    duration: 510,
    delay: 160,
  },
  {
    part: "point-6",
    frames: { transform: ["none", "translate(0px,-5px)", "none"] },
    duration: 510,
    delay: 200,
  },
  {
    part: "point-7",
    frames: { transform: ["none", "translate(0px,-6px)", "none"] },
    duration: 510,
    delay: 240,
  },
  trace("signal", 135),
];

export const ParticlesIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M12 8l4 5 5-9v15H12Z" />}>
    <circle data-part="point-1" fill="currentColor" stroke="none" cx="3" cy="17" r="0.9" />
    <circle data-part="point-2" fill="currentColor" stroke="none" cx="5" cy="13" r="0.9" />
    <circle data-part="point-3" fill="currentColor" stroke="none" cx="8" cy="16" r="0.9" />
    <circle data-part="point-4" fill="currentColor" stroke="none" cx="8" cy="9" r="0.9" />
    <circle data-part="point-5" fill="currentColor" stroke="none" cx="11" cy="13" r="0.9" />
    <circle data-part="point-6" fill="currentColor" stroke="none" cx="14" cy="17" r="0.9" />
    <circle data-part="point-7" fill="currentColor" stroke="none" cx="17" cy="19" r="0.9" />
    <path data-part="signal" pathLength="1" d="M12 8l4 5 5-9" />
  </MotionIcon>
);
