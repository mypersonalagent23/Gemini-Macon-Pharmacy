import Link from "next/link";
import type { ReactNode } from "react";
import { PHARMACY } from "@/lib/pharmacy";

interface InteriorShellProps {
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
  parentCrumb?: { href: string; label: string };
  children: ReactNode;
}

export function InteriorShell({
  title,
  subtitle,
  breadcrumbLabel,
  parentCrumb,
  children,
}: InteriorShellProps) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {parentCrumb ? (
              <>
                <Link href={parentCrumb.href}>{parentCrumb.label}</Link>
                <span aria-hidden="true">/</span>
              </>
            ) : null}
            <span>{breadcrumbLabel}</span>
          </nav>
          <h1>{title}</h1>
          {subtitle ? <p>{subtitle}</p> : null}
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
              Fax: <span className="mono">{PHARMACY.faxDisplay}</span>
            </p>
            <div className="rail-actions">
              <a href={PHARMACY.phoneHref} className="btn btn-primary btn-sm">
                Call the Pharmacy
              </a>
              <Link href="/refill" className="btn btn-blue btn-sm">
                Refill a Prescription
              </Link>
              <Link href="/transfer" className="btn btn-blue btn-sm">
                Transfer to Us
              </Link>
            </div>
          </div>

          <div className="rail-section">
            <div className="rail-heading">Pharmacy Hours</div>
            <p style={{ fontSize: "15px", color: "var(--ink)" }}>
              <strong>{PHARMACY.hoursWeekday}</strong>
              <br />
              <span className="mono">{PHARMACY.hoursWeekdayTime}</span>
            </p>
            <p style={{ fontSize: "14.5px" }}>
              {PHARMACY.hoursWeekend}: {PHARMACY.hoursWeekendTime}
            </p>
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
              Get Directions &rarr;
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
