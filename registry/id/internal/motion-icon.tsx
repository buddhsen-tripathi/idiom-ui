"use client";

import {
  type ComponentPropsWithRef,
  type ReactElement,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

export type MotionIconProps = ComponentPropsWithRef<"svg"> & {
  size?: number | string;
  variant?: "outline" | "duotone";
  /** Duotone follows the stroke color unless a second color is supplied. */
  secondaryColor?: string;
  secondaryOpacity?: number;
  /** "auto" plays on hover, keyboard focus and activation. */
  motion?: "auto" | "hover" | "click" | "off";
};

export type Track = {
  part: string;
  frames: PropertyIndexedKeyframes;
  duration?: number;
  delay?: number;
};

/** Retract a stroke, then write it from its starting point. */
export function trace(part: string, delay = 0, duration = 620): Track {
  return {
    part,
    delay,
    duration,
    frames: {
      strokeDasharray: ["1 1", "1 1", "1 1"],
      strokeDashoffset: [0, 1, 0],
      opacity: [1, 0, 1],
      offset: [0, 0.32, 1],
    },
  };
}

/** Pass a gap along a contour without losing its silhouette. */
export function sweep(part: string, delay = 0, duration = 660): Track {
  return {
    part,
    delay,
    duration,
    frames: {
      strokeDasharray: ["1 0", ".73 .27", ".73 .27", "1 0"],
      strokeDashoffset: [0, -0.25, -0.88, -1],
    },
  };
}

/** Draw a temporary detail, then erase it behind the tip. */
export function draw(part: string, delay = 0, duration = 640): Track {
  return {
    part,
    delay,
    duration,
    frames: {
      strokeDasharray: ["1 1", "1 1", "1 1", "1 1"],
      strokeDashoffset: [1, 0, 0, -1],
      opacity: [0, 1, 1, 0],
      offset: [0, 0.36, 0.66, 1],
    },
  };
}

/** Reveal a detail for as long as the control is hovered or focused. */
export function reveal(part: string, delay = 0, duration = 300): Track {
  return {
    part,
    delay,
    duration,
    frames: {
      strokeDasharray: ["1 1", "1 1"],
      strokeDashoffset: [1, 0],
      opacity: [0, 1],
    },
  };
}

export function tint(part: string, delay = 0, duration = 520): Track {
  return { part, delay, duration, frames: { fillOpacity: [0, 0.26, 0.26, 0] } };
}

export function transform(part: string, transform: string[], delay = 0, duration = 640): Track {
  return { part, delay, duration, frames: { transform } };
}

export function move(part: string, x: number, y: number, delay = 0): Track {
  return {
    part,
    delay,
    duration: 480,
    frames: { transform: ["none", `translate(${x}px, ${y}px)`, "none"] },
  };
}

export function resize(part: string, x: number, y = x, delay = 0): Track {
  return {
    part,
    delay,
    duration: 540,
    frames: { transform: ["none", `scale(${x}, ${y})`, "none"] },
  };
}

export function MotionIcon({
  tracks,
  holdOnHover = false,
  secondary,
  variant = "outline",
  secondaryColor = "currentColor",
  secondaryOpacity = 0.2,
  children,
  ref,
  size = 24,
  strokeWidth = 1.5,
  motion = "auto",
  ...props
}: MotionIconProps & { tracks: Track[]; holdOnHover?: boolean; secondary: ReactElement }) {
  const svg = useRef<SVGSVGElement>(null);
  useImperativeHandle(ref, () => svg.current as SVGSVGElement, []);

  useEffect(() => {
    if (motion === "off" || !svg.current?.animate) return;
    const node = svg.current;
    const control =
      node.closest(
        "button, a[href], summary, [role=button], [role=link], [role=menuitem], [role=option], [role=tab]",
      ) ?? node;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];
    let hovering = false;
    let focused = false;
    let held = false;
    function stop() {
      for (const animation of animations) {
        animation.onfinish = null;
        animation.cancel();
      }
      animations = [];
      held = false;
      reduced.removeEventListener("change", stop);
    }
    function release(event: Event) {
      if (event.type === "pointerleave") hovering = false;
      if (event.type === "blur") focused = false;
      if (!held || hovering || focused) return;
      for (const animation of animations) {
        // reverse() defers the rate change, so a same-frame refocus can miss it.
        animation.playbackRate = -1;
      }
    }
    function play(event: Event) {
      if (reduced.matches || control.matches(":disabled, [aria-disabled=true]")) return;
      if (event.type === "click" && motion === "hover") return;
      if (event.type !== "click" && motion === "click") return;
      if (event.type === "pointerenter" && (event as PointerEvent).pointerType === "touch") return;
      if (event.type === "focus" && !control.matches(":focus-visible")) return;
      if (holdOnHover) {
        if (event.type === "pointerenter") hovering = true;
        if (event.type === "focus") focused = true;
        if (held && (hovering || focused)) {
          const replay =
            event.type === "click" && animations.every((a) => a.playState === "finished");
          for (const animation of animations) {
            if (animation.playbackRate < 0) {
              animation.onfinish = null;
              animation.playbackRate = 1;
            } else if (replay) {
              // Replay from the held pose without jumping to the first frame.
              animation.onfinish = () => {
                animation.onfinish = null;
                if (hovering || focused) animation.playbackRate = 1;
              };
              animation.playbackRate = -1;
            }
          }
          return;
        }
      } else if (event.type !== "click" && animations.some((a) => a.playState === "running")) {
        return;
      }
      stop();
      held = holdOnHover && event.type !== "click";
      reduced.addEventListener("change", stop, { once: true });
      for (const { part, frames, duration = 620, delay = 0 } of tracks) {
        // A moving silhouette and its fill share the same transform.
        const selector =
          variant === "duotone" && "transform" in frames
            ? `[data-part="${part}"], [data-follow="${part}"]`
            : `[data-part="${part}"]`;
        for (const element of node.querySelectorAll(selector))
          animations.push(
            element.animate(frames, {
              duration,
              delay,
              fill: held ? "forwards" : "none",
              iterations: holdOnHover && !held ? 2 : 1,
              direction: holdOnHover && !held ? "alternate" : "normal",
              easing: "cubic-bezier(.32,0,.22,1)",
            }),
          );
      }
    }
    control.addEventListener("pointerenter", play);
    control.addEventListener("focus", play);
    control.addEventListener("click", play);
    if (holdOnHover) {
      control.addEventListener("pointerleave", release);
      control.addEventListener("blur", release);
    }
    return () => {
      stop();
      control.removeEventListener("pointerleave", release);
      control.removeEventListener("blur", release);
      control.removeEventListener("pointerenter", play);
      control.removeEventListener("focus", play);
      control.removeEventListener("click", play);
    };
  }, [motion, tracks, holdOnHover, variant]);

  return (
    <svg
      ref={svg}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={props["aria-label"]}
      aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
      role={props["aria-label"] || props["aria-labelledby"] ? "img" : undefined}
      {...props}
    >
      {variant === "duotone" && (
        <g
          data-tone="secondary"
          color={secondaryColor}
          fill="currentColor"
          opacity={secondaryOpacity}
          stroke="none"
        >
          {secondary}
        </g>
      )}
      {children}
    </svg>
  );
}
