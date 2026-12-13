import { STATUSES, type ApplicationStatus } from "@/lib/application-schema";

const tones: Record<ApplicationStatus, string> = {
  new: "bg-paper text-cocoa border-sand",
  reviewing: "bg-linen text-umber border-sand",
  shortlisted: "bg-brass/15 text-walnut border-brass/40",
  invited: "bg-cocoa text-ivory border-cocoa",
  waitlisted: "bg-sand/50 text-umber border-stone/50",
  declined: "bg-transparent text-taupe border-sand line-through decoration-taupe/40",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const label = STATUSES.find((s) => s.value === status)?.label ?? status;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${tones[status]}`}
    >
      {label}
    </span>
  );
}

export function Stars({ value }: { value: number | null }) {
  if (!value) return <span className="text-xs text-stone">Unrated</span>;
  return (
    <span className="font-serif text-base tracking-[0.15em] text-brass" aria-label={`${value} of 5`}>
      {"★".repeat(value)}
      <span className="text-sand">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
  }).format(new Date(iso));
