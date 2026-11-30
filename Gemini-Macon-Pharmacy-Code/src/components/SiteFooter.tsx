import Link from "next/link";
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
            <p>
              Locally owned and operated in Westside Macon, serving Middle
              Georgia with personal pharmacy care, free pickup &amp; delivery,
              and honest savings.
            </p>
          </div>

          <div>
            <div className="footer-heading">Pharmacy</div>
            <ul className="footer-links">
              <li>
                <Link href="/services">Our Services</Link>
              </li>
              <li>
                <Link href="/special-offers">Special Offers</Link>
              </li>
              <li>
                <Link href="/about">About Vijay Patel &amp; Team</Link>
              </li>
              <li>
                <Link href="/faqs">Frequently Asked Questions</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Patients &amp; Providers</div>
            <ul className="footer-links">
              <li>
                <Link href="/contact">Refills, Transfers &amp; Contact</Link>
              </li>
              <li>
                <Link href="/doctors">For Local Doctors &amp; Clinics</Link>
              </li>
              <li>
                <Link href="/medicine-lookup">Medicine Lookup</Link>
              </li>
              <li>
                <Link href="/anti-steering">GPA Anti-Steering Notice</Link>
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
              {PHARMACY.hoursWeekend}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {year} {PHARMACY.name}. All rights reserved.
          </div>
          <div className="footer-legal">
            <Link href="/privacy">Privacy &amp; HIPAA Policy</Link>
            <Link href="/ada">ADA Compliance</Link>
            <Link href="/anti-steering">GPA Steering Notice</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
