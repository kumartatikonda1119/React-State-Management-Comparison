import { useRef } from "react";

export default function RenderCount({ label }) {
  const count = useRef(0);
  count.current += 1;

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <small
      className="render-count"
      data-testid="render-count"
      aria-label={label}
    >
      {count.current}
    </small>
  );
}
