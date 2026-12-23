"use client";

import { MotionIcon, type MotionIconProps, reveal, type Track } from "../internal/motion-icon";

const tracks: Track[] = [reveal("ring", 0, 340)];

export const CloseIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path d="M5.5 5.5H9l3 3 3-3h3.5V9l-3 3 3 3v3.5H15l-3-3-3 3H5.5V15l3-3-3-3Z" />}
    holdOnHover
  >
    <path data-part="slash" pathLength="1" d="M18.5 5.5l-13 13" />
    <path data-part="cross" pathLength="1" d="M5.5 5.5l13 13" />
    <path
      data-part="ring"
      pathLength="1"
      opacity="0"
      d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19Z"
    />
  </MotionIcon>
);
