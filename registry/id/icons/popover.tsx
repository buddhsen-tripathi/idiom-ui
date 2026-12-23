"use client";

import {
  MotionIcon,
  type MotionIconProps,
  reveal,
  type Track,
  transform,
} from "../internal/motion-icon";

const bubble =
  "M4.5 4.5h15A1.5 1.5 0 0 1 21 6v8.5a1.5 1.5 0 0 1-1.5 1.5h-4.5l-3 4-3-4H4.5A1.5 1.5 0 0 1 3 14.5V6a1.5 1.5 0 0 1 1.5-1.5Z";

const tracks: Track[] = [
  reveal("reply", 85),
  transform("message", ["none", "translate(0px, -1px)"], 0, 300),
];

export const PopoverIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d={bubble} />} holdOnHover>
    <path d={bubble} />
    <path data-part="message" pathLength="1" d="M8 10h8" />
    <path data-part="reply" pathLength="1" opacity="0" d="M8 13h5" />
  </MotionIcon>
);
