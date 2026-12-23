"use client";

import { MotionIcon, type MotionIconProps, move } from "../internal/motion-icon";

const tracks = [move("arrow", 2, -2)];

export const ExternalIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<path data-follow="arrow" d="M18 6H7l11 11Z" />}
  >
    <path data-part="arrow" d="M6 18 18 6H7m11 0v11" />
  </MotionIcon>
);
