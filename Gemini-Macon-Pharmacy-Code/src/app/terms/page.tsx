import type { Metadata } from "next";
import { UnpublishedNotice } from "@/components/UnpublishedNotice";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Macon Pharmacy.",
};

export default function TermsPage() {
  return <UnpublishedNotice title="Terms of Use" breadcrumbLabel="Terms of Use" />;
}
