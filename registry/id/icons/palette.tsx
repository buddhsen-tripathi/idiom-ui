"use client";

import { MotionIcon, type MotionIconProps, transform } from "../internal/motion-icon";

const palette =
  "M12 3a9 9 0 1 0 0 18c3 0 2-2.7 2-3.5 0-1.6 1.2-2.5 3-2.5h1a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z";

const tracks = [
  transform("paint-1", ["none", "scale(.1)", "scale(1.3)", "none"], 0, 470),
  transform("paint-2", ["none", "scale(.1)", "scale(1.3)", "none"], 82, 470),
  transform("paint-3", ["none", "scale(.1)", "scale(1.3)", "none"], 164, 470),
  transform("paint-4", ["none", "scale(.1)", "scale(1.3)", "none"], 246, 470),
];

export const PaletteIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={palette} />}>
    <path d={palette} />
    <circle
      data-part="paint-1"
      style={{ transformOrigin: "7px 12px" }}
      fill="currentColor"
      stroke="none"
      cx="7"
      cy="12"
      r="1.25"
    />
    <circle
      data-part="paint-2"
      style={{ transformOrigin: "9px 8px" }}
      fill="currentColor"
      stroke="none"
      cx="9"
      cy="8"
      r="1.25"
    />
    <circle
      data-part="paint-3"
      style={{ transformOrigin: "13px 7.25px" }}
      fill="currentColor"
      stroke="none"
      cx="13"
      cy="7.25"
      r="1.25"
    />
    <circle
      data-part="paint-4"
      style={{ transformOrigin: "16.5px 10.25px" }}
      fill="currentColor"
      stroke="none"
      cx="16.5"
      cy="10.25"
      r="1.25"
    />
  </MotionIcon>
);
