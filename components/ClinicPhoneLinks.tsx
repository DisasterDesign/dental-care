import { clinicPhone } from "@/lib/clinicPhones";

export default function ClinicPhoneLinks() {
  return (
    <a href={clinicPhone.href} className="block text-[#6B7280] hover:underline">
      לקביעת ייעוץ ותורים <bdi dir="ltr">{clinicPhone.number}</bdi>
    </a>
  );
}
