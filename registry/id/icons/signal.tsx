"use client";

import { MotionIcon, type MotionIconProps, resize } from "../internal/motion-icon";

const tracks = [
  resize("low", 1, 0.4, 0),
  resize("normal", 1, 0.4, 60),
  resize("high", 1, 0.4, 120),
  resize("urgent", 1, 0.4, 180),
];

const levels = ["Low", "Normal", "High", "Urgent"] as const;

export const SignalIcon = ({
  level = "Urgent",
  ...props
}: MotionIconProps & { level?: (typeof levels)[number] }) => (
  <MotionIcon
    strokeWidth={3}
    {...props}
    tracks={tracks}
    secondary={
      <g>
        {levels.map((label, index) => (
          <rect
            key={label}
            x={2.5 + index * 5}
            y={17 - index * 4.5}
            width={4}
            height={4 + index * 4.5}
            rx={1.5}
            data-follow={label.toLowerCase()}
            style={{ transformOrigin: "12px 20px" }}
            opacity={index <= levels.indexOf(level) ? 1 : 0.2}
          />
        ))}
      </g>
    }
  >
    {levels.map((label, index) => (
      <path
        key={label}
        style={{ transformOrigin: "12px 20px" }}
        data-part={label.toLowerCase()}
        d={`M${4.5 + index * 5} 20V${17 - index * 4.5}`}
        opacity={index <= levels.indexOf(level) ? 1 : 0.2}
      />
    ))}
  </MotionIcon>
);
