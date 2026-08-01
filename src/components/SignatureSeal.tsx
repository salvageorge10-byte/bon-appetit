import { cn } from "@/lib/utils";

export function SignatureSeal({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 40"
      className={cn("h-6 w-40", animated && "animate-signature", className)}
      aria-hidden="true"
    >
      <line
        className="signature-line signature-line-left"
        x1="0"
        y1="20"
        x2="88"
        y2="20"
        stroke="var(--gold)"
        strokeWidth="1"
        pathLength={1}
      />
      <line
        className="signature-line signature-line-right"
        x1="112"
        y1="20"
        x2="200"
        y2="20"
        stroke="var(--gold)"
        strokeWidth="1"
        pathLength={1}
      />
      <rect
        className="signature-diamond"
        x="95.5"
        y="15.5"
        width="9"
        height="9"
        stroke="var(--gold)"
        strokeWidth="1"
        fill="none"
        transform="rotate(45 100 20)"
      />
      <circle className="signature-diamond" cx="100" cy="20" r="1.4" fill="var(--gold)" />
    </svg>
  );
}
