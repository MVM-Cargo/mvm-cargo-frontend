import type { HTMLAttributes } from "react";

export const GLASSMORPHISM_CLASS =
  "backdrop-blur-md bg-white/75 border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] rounded-2xl";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

export default function GlassCard({ className = "", children, ...props }: GlassCardProps) {
  return (
    <div className={`${GLASSMORPHISM_CLASS} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
