"use client";
import { type ComponentPropsWithoutRef, forwardRef, useState } from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { CheckIcon } from "./icons/check";
import { EditIcon } from "./icons/edit";
import "./theme.css";
import "./signature-card.css";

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
    <div ref={ref} className={cn("id-panel", className)} {...props}>
      <div className="id-row justify-between">
        <div>
          <strong className="id-title">{label}</strong>
          {detail && <div className="id-note mt-0.5">{detail}</div>}
        </div>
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
                  <CheckIcon size={16} />
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="id-mail" data-sealed={signed}>
        <div className="id-envelope" />
        <div className="id-letter">
          <div className="id-ink">
            <div className="id-rule" />
            <div className="id-rule w-2/3" />
            <div className="mx-auto mt-[1cqw] w-3/4 border-b border-current/20">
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
                  className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[700ms] motion-safe:ease-in-out"
                  d="M5 32Q26 1 32 5C40 9 5 39 19 33S47 6 39 22S37 37 47 25Q51 19 51 24C50 34 63 18 59 23Q51 40 72 22C102 -6 82 3 70 22S76 31 82 26Q89 18 87 26T96 24C99 19 93 30 103 26L126 16Q116 29 40 39"
                />
              </svg>
            </div>
          </div>
          <div className="id-crease">
            <div className="id-letterhead">
              <div className="flex items-center justify-between">
                <span className="font-serif text-[4cqw] font-semibold tracking-tight">
                  Agreement
                </span>
                <svg
                  viewBox="0 0 32 32"
                  className="size-[5cqw] text-(--id-series)"
                  stroke="currentColor"
                  fill="none"
                >
                  <title>Seal</title>
                  {Array.from({ length: 8 }, (_, i) => i * 22.5).map((angle) => (
                    <ellipse
                      key={angle}
                      cx="16"
                      cy="16"
                      rx="6"
                      ry="15"
                      transform={`rotate(${angle} 16 16)`}
                    />
                  ))}
                </svg>
              </div>
              {[100, 87, 96, 64].map((width) => (
                <div className="id-rule" key={width} style={{ width: `${width}%` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="id-pocket" />
        <div className="id-flap" />
        <div className="id-seal">
          <CheckIcon size={16} />
        </div>
      </div>
      <div className="id-row justify-between">
        <span className="id-note tabular-nums" role="status">
          {count} of {total} signed
        </span>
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
            {signed ? <CheckIcon size={16} /> : <EditIcon size={16} />}
            {signed ? "Signed" : pending ? "Signing…" : failed ? "Retry" : "Sign"}
          </Button>
          {signed && children}
        </div>
      </div>
      {failed && !signed && <p role="alert">Could not save the signature. Try again.</p>}
    </div>
  );
});
