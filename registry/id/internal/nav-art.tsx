import type { ReactNode } from "react";

export function glyph(path: string, fill?: string) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {fill && <path d={fill} fill="currentColor" opacity=".4" stroke="none" />}
      <path d={path} />
    </svg>
  );
}

export function tile(color: string, icon: ReactNode) {
  return (
    <span
      className="grid size-5 place-items-center rounded-md text-white shadow-[inset_0_1px_2px_#fff6,inset_0_-1px_2px_#0002,0_1px_2px_#0001] [&>svg]:size-3.5"
      style={{ background: `linear-gradient(145deg, #fff3, transparent 55%, #0001), ${color}` }}
    >
      {icon}
    </span>
  );
}

export function Portrait({
  background,
  shirt,
  longHair,
}: {
  background: string;
  shirt: string;
  longHair: boolean;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40">
      <path fill={background} d="M0 0h40v40H0z" />
      <path fill="#fff" opacity=".35" d="M0 31V0h27Z" />
      {longHair && <path fill="#281d22" d="M6 33Q4 24 8 11Q11 2 20 3Q34 3 33 19L36 34Z" />}
      <path fill={shirt} d="M0 40q1-9 16-11l8-1q14 3 16 12Z" />
      <path fill="#b76a47" d="m15 20-1 10q4 7 10 1v-9" />
      <path fill="#eea77b" d="M12 17Q11 7 22 7q10 1 9 14l-1 5q-2 5-9 2l-5-4q-6-1-4-7" />
      {longHair ? (
        <g fill="#281d22">
          <path d="M10 28Q5 3 21 4Q34 4 33 19L26 10Q21 17 14 17L16 29Z" />
          <path d="M18 18q2-2 4-1m5 0q2-2 4 0" stroke="#281d22" fill="none" />
          <circle cx="21" cy="20" r="1.1" />
          <circle cx="29" cy="19" r="1.1" />
          <circle cx="14" cy="23" r="1.5" fill="#ffde9a" />
        </g>
      ) : (
        <>
          <path
            fill="#332323"
            d="M13 22Q4 13 10 9q1-5 7-4 4-4 10 0 6-1 7 6l-3 4-2-4q-3 5-11 4l-1 6-2-3q-4-1-2 4"
          />
          <path fill="#663725" d="M17 21q3 5 7 4l6-1q0 8-8 5-4-1-5-8" />
          <g stroke="#302627" strokeWidth="1.4" fill="none">
            <circle cx="21" cy="19" r="3.3" />
            <circle cx="30" cy="18" r="3.1" />
            <path d="m24 18 3-.4M18 18l-4-1" />
          </g>
        </>
      )}
      <path stroke="white" strokeLinecap="round" d="M24 25q1 1 3 0" />
    </svg>
  );
}
