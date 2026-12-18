const paths = {
  bell: "M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7Zm5 10q2 3 4 0",
  home: "M3 10 12 3l9 7v10H3ZM9 20v-6h6v6",
  recent: "M4 11a8 8 0 1 1 2 7M4 5v6h6m2-4v5l3 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  pulse: "M2 12h5l3-8 4 16 3-8h5",
  panel: "M3 4h18v16H3zM14 4v16",
  grip: "M9 6h.1M15 6h.1M9 12h.1M15 12h.1M9 18h.1M15 18h.1",
  people: "M15 20v-2q0-4-6-4t-6 4v2M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm4-3q5 3 0 6m1 4q4 1 4 5",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",
  check: "m5 12 4 4L19 6",
  close: "M6 6l12 12M6 18 18 6",
  edit: "m4 16 12-12 4 4-12 12H4Zm10-10 4 4",
  copy: "M9 9h11v12H9zM5 16H3V3h12v2",
  eye: "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  hide: "m3 3 18 18M6 7Q4 8 2 12q5 8 13 6m-5-12q7-2 12 6l-3 4",
  key: "M21 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12l-9 9m2-2 3 3m0-6 3 3",
  branch:
    "M6 3v12m3 3a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm12-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM18 9q0 9-9 9",
  filter: "M3 6h18M6 12h12M9 18h6",
  calendar: "M3 5h18v16H3ZM8 3v4m8-4v4M3 10h18",
  plus: "M12 5v14M5 12h14",
  variable: "M5 4Q2 12 5 20m14-16q3 8 0 16M9 9l6 6m0-6-6 6",
  next: "m9 6 6 6-6 6",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      data-check={name === "check" ? true : undefined}
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
