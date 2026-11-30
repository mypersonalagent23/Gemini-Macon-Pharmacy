import Link from "next/link";
import type { ReactNode } from "react";
import { PHARMACY } from "@/lib/pharmacy";

interface InteriorShellProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  children: ReactNode;
}

export function InteriorShell({
  title,
  subtitle,
  breadcrumbLabel,
  children,
}: InteriorShellProps) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>

      <div className="container interior-layout">
        <div className="interior-main">{children}</div>

        <aside className="interior-rail" aria-label="Pharmacy Information">
          <div className="rail-section">
            <div className="rail-heading">Direct Pharmacy Line</div>
            <a href={PHARMACY.phoneHref} className="rail-phone mono">
              {PHARMACY.phoneDisplay}
            </a>
            <p style={{ fontSize: "14.5px" }}>
              Prescriber Fax:{" "}
              <span className="mono">{PHARMACY.faxDisplay}</span>
            </p>
            <div className="rail-actions">
              <a href={PHARMACY.phoneHref} className="btn btn-primary btn-sm">
                Call Pharmacy Now
              </a>
              <Link href="/contact" className="btn btn-outline btn-sm">
                Request Transfer / Callback
              </Link>
            </div>
          </div>

          <div className="rail-section">
            <div className="rail-heading">Pharmacy Hours</div>
            <p style={{ fontSize: "15px", color: "var(--ink)" }}>
              <strong>Monday – Friday</strong>
              <br />
              <span className="mono">8:00 AM – 6:00 PM</span>
            </p>
            <p style={{ fontSize: "14.5px" }}>Saturday &amp; Sunday: Closed</p>
          </div>

          <div className="rail-section">
            <div className="rail-heading">Location</div>
            <p style={{ fontSize: "15px", color: "var(--ink)" }}>
              {PHARMACY.addressLine1}
              <br />
              {PHARMACY.addressLine2}
            </p>
            <a
              href={PHARMACY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Get Directions in Google Maps &rarr;
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
