import type { Metadata } from "next";
import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";

export const metadata: Metadata = {
  title: "Pharmacy Updates",
  description:
    "Holiday hours, service announcements, and practical updates from Macon Pharmacy.",
};

export default function NewsUpdatesPage() {
  return (
    <InteriorShell
      title="The latest from Macon Pharmacy."
      subtitle="Find holiday hours, service announcements, community news, and practical updates from our pharmacy."
      breadcrumbLabel="Pharmacy Updates"
    >
      <FillerMarker />
    </InteriorShell>
  );
}
