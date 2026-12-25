"use client";
import { useEffect, useRef } from "react";

type Find = () => HTMLElement | null | undefined;

/**
 * Give focus somewhere to go when an action removes or disables the focused control.
 * Focus the person has already moved elsewhere is left alone.
 */
export function useFocusFallback() {
  const next = useRef<Find | null>(null);
  useEffect(() => {
    const find = next.current;
    next.current = null;
    const active = document.activeElement;
    // Browsers keep a newly disabled control active until the next frame.
    if (find && (active === document.body || active?.matches(":disabled"))) find()?.focus();
  });
  return (find: Find) => {
    next.current = find;
  };
}
