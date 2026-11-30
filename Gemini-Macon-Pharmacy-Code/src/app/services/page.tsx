import type { Metadata } from "next";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { SERVICES } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "All Services",
  description:
    "Prescription services, free pickup and delivery, medication management, over-the-counter products, diabetes supplies, insurance and Medicare support, and medical cannabis and CBD at Macon Pharmacy.",
};

export default function ServicesPage() {
  return (
    <InteriorShell
      title="Help with prescriptions—and the questions that come with them."
      subtitle="Explore the services available at Macon Pharmacy. If you're unsure where to start, call our team and we'll help you find the right next step."
      breadcrumbLabel="All Services"
    >
      {SERVICES.map((service) => (
        <section key={service.id} id={service.id} className="service-entry">
          <h2>{service.title}</h2>
          <p>{service.summary}</p>
          <ActionButtons actions={service.actions} size="sm" />
        </section>
      ))}
    </InteriorShell>
  );
}
