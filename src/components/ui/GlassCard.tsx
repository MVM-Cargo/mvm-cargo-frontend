import type { HTMLAttributes } from "react";

export const GLASSMORPHISM_CLASS =
  "backdrop-blur-md bg-white/5 dark:bg-black/20 border border-white/10 shadow-2xl rounded-2xl";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

export default function GlassCard({ className = "", children, ...props }: GlassCardProps) {
  return (
    <div className={`${GLASSMORPHISM_CLASS} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}