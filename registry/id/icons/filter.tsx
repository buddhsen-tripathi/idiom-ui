"use client";

import { MotionIcon, type MotionIconProps, resize } from "../internal/motion-icon";

const tracks = [
  resize("row-1", 0.62, 1, 0),
  resize("row-2", 0.62, 1, 70),
  resize("row-3", 0.62, 1, 140),
];

export const FilterIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M3 6h18l-6 12H9Z" />}>
    <path data-part="row-1" style={{ transformOrigin: "12px 12px" }} d="M3 6h18" />
    <path data-part="row-2" style={{ transformOrigin: "12px 12px" }} d="M6 12h12" />
    <path data-part="row-3" style={{ transformOrigin: "12px 12px" }} d="M9 18h6" />
  </MotionIcon>
);
