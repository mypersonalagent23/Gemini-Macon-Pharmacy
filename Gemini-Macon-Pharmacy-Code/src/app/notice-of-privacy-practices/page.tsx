import type { Metadata } from "next";
import { UnpublishedNotice } from "@/components/UnpublishedNotice";

export const metadata: Metadata = {
  title: "Notice of Privacy Practices",
  description: "Notice of Privacy Practices for Macon Pharmacy.",
};

export default function NoticeOfPrivacyPracticesPage() {
  return (
    <UnpublishedNotice
      title="Notice of Privacy Practices"
      breadcrumbLabel="Notice of Privacy Practices"
    />
  );
}
