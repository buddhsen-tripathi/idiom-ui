"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [
  reveal("line", 20),
  reveal("next", 85),
  { part: "front", duration: 280, frames: { fillOpacity: [0, 0.15] } },
];

export const CopyIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="8.5" y="8.5" width="12.5" height="12.5" rx="2" />}
    holdOnHover
  >
    <path
      data-part="back"
      pathLength="1"
      d="M6 15.5H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v1"
    />
    <rect
      data-part="front"
      fill="currentColor"
      fillOpacity="0"
      x="8.5"
      y="8.5"
      width="12.5"
      height="12.5"
      rx="2"
    />
    <path data-part="line" pathLength="1" opacity="0" d="M12 13h5.5" />
    <path data-part="next" pathLength="1" opacity="0" d="M12 16.5h3.5" />
  </MotionIcon>
);
