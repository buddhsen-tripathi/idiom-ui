"use client";

import { MotionIcon, type MotionIconProps, move } from "../internal/motion-icon";

const tracks = [move("cursor", 2, 0)];

export const InputIcon = (props: MotionIconProps) => (
  <MotionIcon
    {...props}
    tracks={tracks}
    secondary={<rect x="2" y="6" width="20" height="12" rx="2" />}
  >
    <path d="M8 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4M16 6h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4" />
    <path data-part="cursor" d="M12 3v18M10 3h4m-4 18h4" />
  </MotionIcon>
);
