import Link from "next/link";
import { FillerMarker } from "@/components/FillerMarker";
import { PHARMACY } from "@/lib/pharmacy";
import { MaconLogo } from "./MaconLogo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Macon Pharmacy Home">
              <MaconLogo variant="footer" />
            </Link>
            <p>Local prescription care for Macon and Middle Georgia.</p>
          </div>

          <div>
            <div className="footer-heading">Services</div>
            <ul className="footer-links">
              <li>
                <Link href="/services">All Services</Link>
              </li>
              <li>
                <Link href="/services/delivery">Free Delivery</Link>
              </li>
              <li>
                <Link href="/insurance-medicare">Insurance &amp; Medicare</Link>
              </li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Patients</div>
            <ul className="footer-links">
              <li>
                <Link href="/refill">Refill a Prescription</Link>
              </li>
              <li>
                <Link href="/transfer">Transfer to Us</Link>
              </li>
              <li>
                <Link href="/frequently-asked-questions">FAQs</Link>
              </li>
              <li>
                <Link href="/medicine-lookup">Medication Information</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Visit or Call</div>
            <p className="footer-contact-line">
              <a href={PHARMACY.phoneHref} className="mono">
                {PHARMACY.phoneDisplay}
              </a>
            </p>
            <p className="footer-contact-line">
              Fax: <span className="mono">{PHARMACY.faxDisplay}</span>
            </p>
            <p className="footer-contact-line">
              {PHARMACY.addressLine1}
              <br />
              {PHARMACY.addressLine2}
            </p>
            <p className="footer-contact-line">
              {PHARMACY.hoursShort}
              <br />
              {PHARMACY.hoursWeekendLine}
            </p>
            <div className="footer-heading" style={{ marginTop: "18px" }}>
              Social
            </div>
            <FillerMarker />
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {year} {PHARMACY.name}. All rights reserved.
          </div>
          <div className="footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/notice-of-privacy-practices">
              Notice of Privacy Practices
            </Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
