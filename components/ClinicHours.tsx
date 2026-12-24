import { regularHours, tuesdayHours } from "@/lib/clinicHours";

export default function ClinicHours({ compact = false }: { compact?: boolean }) {
  return (
    <span className="block">
      <span className="block">א׳–ב׳, ד׳–ה׳ <bdi dir="ltr">{regularHours}</bdi></span>
      <span className="block">יום שלישי <bdi dir="ltr">{tuesdayHours}</bdi></span>
      {!compact && <span className="block">שישי ושבת סגור</span>}
    </span>
  );
}
