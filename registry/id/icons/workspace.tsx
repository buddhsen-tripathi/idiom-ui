"use client";

import { MotionIcon, type MotionIconProps, trace } from "../internal/motion-icon";

const tracks = [trace("title", 0), trace("body", 120)];

export const WorkspaceIcon = (props: MotionIconProps) => (
  <MotionIcon {...props} tracks={tracks} secondary={<path d="M9 4.5v15H5q-2 0-2-2v-11q0-2 2-2Z" />}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.75" />
    <path d="M9 4.5v15" />
    <circle fill="currentColor" stroke="none" cx="6" cy="9" r="0.85" />
    <circle fill="currentColor" stroke="none" cx="6" cy="13.5" r="0.85" />
    <path data-part="title" pathLength="1" d="M12 9h6" />
    <path data-part="body" pathLength="1" d="M12 13.5h4" />
  </MotionIcon>
);
