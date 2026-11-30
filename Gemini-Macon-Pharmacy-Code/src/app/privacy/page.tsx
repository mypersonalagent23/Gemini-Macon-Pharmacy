import type { Metadata } from "next";
import { UnpublishedNotice } from "@/components/UnpublishedNotice";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Macon Pharmacy.",
};

export default function PrivacyPage() {
  return (
    <UnpublishedNotice title="Privacy Policy" breadcrumbLabel="Privacy Policy" />
  );
}
