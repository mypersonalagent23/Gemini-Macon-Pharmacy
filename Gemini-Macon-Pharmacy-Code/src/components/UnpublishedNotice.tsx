import { FillerMarker } from "@/components/FillerMarker";
import { InteriorShell } from "@/components/InteriorShell";

interface UnpublishedNoticeProps {
  title: string;
  breadcrumbLabel: string;
}

export function UnpublishedNotice({
  title,
  breadcrumbLabel,
}: UnpublishedNoticeProps) {
  return (
    <InteriorShell title={title} breadcrumbLabel={breadcrumbLabel}>
      <FillerMarker />
    </InteriorShell>
  );
}
