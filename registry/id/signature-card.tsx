"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Icon } from "./internal/icon";
import "./theme.css";

export type SignatureCardProps = ComponentPropsWithoutRef<"div"> & {
  label: string;
  detail?: string;
  signer: string;
  signedBy?: string[];
  signed: boolean;
  onSign: () => void | Promise<void>;
  disabled?: boolean;
};

export const SignatureCard = forwardRef<HTMLDivElement, SignatureCardProps>(function SignatureCard(
  { label, detail, signer, signedBy = [], signed, onSign, disabled, className, children, ...props },
  ref,
) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const count = signedBy.length + Number(signed);
  const signers = [...signedBy, signer].map((name, index) => ({
    name,
    position: index + 1,
  }));
  const total = signers.length;

  async function sign() {
    if (pending || signed || disabled) return;
    setPending(true);
    setFailed(false);
    try {
      await onSign();
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      ref={ref}
      className={cn(
        "id-panel grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] items-center gap-4 p-3",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="@container flex h-full min-h-40 flex-col justify-between gap-3 rounded-(--id-radius) border border-(--id-line) bg-(--id-subtle) p-3 text-(--id-fg)"
      >
        <div>
          <div className="font-serif text-[clamp(11px,16cqi,14px)] font-semibold tracking-tight">
            Contract
          </div>
          <div className="mt-3 grid gap-1.5">
            {[100, 85, 94, 69].map((width) => (
              <div
                key={width}
                style={{ width: `${width}%` }}
                className="h-0.5 rounded-full bg-current opacity-10"
              />
            ))}
          </div>
        </div>
        <div className="border-b border-(--id-control) pb-1">
          <svg viewBox="0 0 132 44" fill="none" className="w-full text-(--id-link)">
            <title>Signature</title>
            <path
              pathLength="1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 1"
              strokeDashoffset={pending || signed ? 0 : 1}
              className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[950ms] motion-safe:ease-in-out"
              d="M5 32Q26 1 32 5C40 9 5 39 19 33S47 6 39 22S37 37 47 25Q51 19 51 24C50 34 63 18 59 23Q51 40 72 22C102 -6 82 3 70 22S76 31 82 26Q89 18 87 26T96 24C99 19 93 30 103 26L126 16Q116 29 40 39"
            />
          </svg>
        </div>
      </div>
      <div className="grid min-w-0 gap-3 py-1 pr-1">
        <div className="flex flex-wrap pl-1.5">
          {signers.map(({ name, position }) => (
            <span
              key={position}
              title={name}
              className={cn(
                "relative -ml-1.5 grid size-7 place-items-center rounded-full text-[11px] font-semibold ring-2 ring-(--id-surface)",
                position === total
                  ? "bg-(--id-primary) text-(--id-on-primary)"
                  : "bg-(--id-subtle) text-(--id-fg)",
              )}
            >
              <span aria-hidden="true">
                {name
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <span className="sr-only">
                {name} {position <= count ? "signed" : "pending"}
              </span>
              {position <= count && (
                <span className="absolute -right-0.5 -bottom-0.5 z-10 grid size-3.5 place-items-center rounded-full bg-(--id-success-bg) text-(--id-success) [&_svg]:size-3">
                  <Icon name="check" />
                </span>
              )}
            </span>
          ))}
        </div>
        <div>
          <strong className="id-title">{label}</strong>
          {detail && <div className="id-note mt-0.5">{detail}</div>}
        </div>
        <div role="status" className="id-row">
          <div className="flex flex-1 gap-0.5" aria-hidden="true">
            {signers.map(({ position }) => (
              <span
                key={position}
                className={cn(
                  "h-1 flex-1 rounded-full motion-safe:transition-colors",
                  position <= count
                    ? "bg-(--id-success)"
                    : pending
                      ? "bg-(--id-primary)"
                      : "bg-(--id-line)",
                )}
              />
            ))}
          </div>
          <span className="id-note tabular-nums">
            {count} of {total}
            <span className="sr-only"> signed</span>
          </span>
        </div>
        <div className="id-row min-h-8">
          <Button
            size="sm"
            className={cn(
              "gap-1.5 rounded-full px-4",
              signed &&
                "cursor-default bg-transparent px-0 text-(--id-success) shadow-none enabled:hover:bg-transparent",
            )}
            onClick={sign}
            aria-disabled={pending || signed}
            aria-busy={pending}
            disabled={disabled}
          >
            <Icon name={signed ? "check" : "edit"} />
            {signed ? "Signed" : pending ? "Signing…" : failed ? "Retry" : "Sign"}
          </Button>
          {signed && children}
        </div>
      </div>
      {failed && !signed && (
        <p role="alert" className="col-span-2">
          Could not save the signature. Try again.
        </p>
      )}
    </div>
  );
});
