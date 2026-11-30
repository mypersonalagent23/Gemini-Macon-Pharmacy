import type { Metadata } from "next";
import { UnpublishedNotice } from "@/components/UnpublishedNotice";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility information for Macon Pharmacy.",
};

export default function AccessibilityPage() {
  return (
    <UnpublishedNotice title="Accessibility" breadcrumbLabel="Accessibility" />
  );
}
