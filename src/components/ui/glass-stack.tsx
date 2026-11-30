import Image from "next/image";
import type { ReactNode } from "react";

/**
 * The Orvo-style glass stack: frosted blue cards over a blurred photo.
 * One big card (title, subtitle, thumbnail, two meta fields), then label/number rows.
 * Used for the advisor result and the enquiry summary.
 */
export function GlassPanel({
  photo = "/photos/process-chart.jpg",
  className = "",
  children,
}: {
  photo?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-media relative flex items-center justify-center overflow-hidden p-6 ${className}`}
    >
      <Image
        src={photo}
        alt=""
        fill
        sizes="(min-width: 1024px) 600px, 100vw"
        className="scale-105 object-cover blur-[2px]"
      />
      <div className="relative flex w-full max-w-[340px] flex-col gap-1.5 text-white">
        {children}
      </div>
    </div>
  );
}

const glass = "bg-glass border border-white/15 backdrop-blur-xl";

export function GlassCard({
  title,
  subtitle,
  thumb,
  meta = [],
  children,
}: {
  title: string;
  subtitle?: string;
  thumb?: string;
  meta?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <div className={`${glass} rounded-[22px] px-5 py-[18px]`}>
      <div className="flex justify-between gap-4">
        <div>
          <p className="text-base font-medium">{title}</p>
          {subtitle && <p className="mt-1 text-[13px] text-white/75">{subtitle}</p>}
        </div>
        {thumb && (
          <Image
            src={thumb}
            alt=""
            width={84}
            height={84}
            className="h-[84px] w-[84px] rounded-2xl object-cover"
          />
        )}
      </div>
      {meta.length > 0 && (
        <div className="mt-6 flex gap-9">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="text-xs text-white/70">{m.label}</p>
              <p className="mt-0.5 text-sm">{m.value}</p>
            </div>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

export function GlassRow({ label, note, value }: { label: string; note?: string; value: string }) {
  return (
    <div className={`${glass} flex items-center justify-between rounded-[18px] px-5 py-3.5`}>
      <div>
        <p className="text-[13px]">{label}</p>
        {note && <p className="mt-0.5 text-xs text-white/70">{note}</p>}
      </div>
      <p className="text-2xl tracking-tight">{value}</p>
    </div>
  );
}
