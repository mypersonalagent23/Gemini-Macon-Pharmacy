import Link from "next/link";
import { ActionButtons } from "@/components/ActionButtons";
import { FillerMarker } from "@/components/FillerMarker";
import { PharmacistPhoto } from "@/components/PharmacistPhoto";
import { BENEFITS, PHARMACY, SERVICES } from "@/lib/pharmacy";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="section-label">Macon, Georgia</span>
            <h1 className="hero-title">Your neighborhood pharmacy in Macon.</h1>
            <p className="lead">
              Personal service, practical guidance, and convenient prescription
              care. At Macon Pharmacy, we&apos;re here to help you understand
              your medications and make managing them easier.
            </p>

            <ActionButtons
              actions={[
                { label: "Refill a Prescription", href: "/refill" },
                { label: "Transfer to Us", href: "/transfer" },
              ]}
            />

            <div className="hero-meta">
              <div>
                <strong>Location</strong>
                <span>{PHARMACY.fullAddress}</span>
              </div>
              <div>
                <strong>Hours</strong>
                <span>
                  {PHARMACY.hoursShort}
                  <br />
                  {PHARMACY.hoursWeekendLine}
                </span>
              </div>
              <div>
                <strong>Phone</strong>
                <a href={PHARMACY.phoneHref} className="mono">
                  {PHARMACY.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="photo-frame" aria-label="Storefront photo">
            <FillerMarker />
          </div>
        </div>
      </section>

      <section aria-label="Pharmacy benefits" className="band--white">
        <div className="container">
          <div className="quick-strip">
            {BENEFITS.map((benefit) => (
              <Link key={benefit.title} href={benefit.href} className="quick-item">
                <span className="quick-title">{benefit.title}</span>
                <span className="quick-desc">{benefit.copy}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-label">Pharmacy Services</span>
              <h2>Care that fits your everyday needs.</h2>
              <p>
                From prescription refills and transfers to medication guidance
                and delivery, explore the services available at Macon Pharmacy.
              </p>
            </div>
            <Link href="/services" className="btn btn-outline">
              Explore Our Services
            </Link>
          </div>

          <div className="ruled-grid">
            {SERVICES.map((service) => (
              <article key={service.id} className="ruled-item">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <Link href={`/services#${service.id}`} className="text-link">
                  Learn more &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--tint band-divider">
        <div className="container feature-split">
          <PharmacistPhoto />
          <div>
            <span className="section-label">Meet your pharmacist</span>
            <h2>Meet {PHARMACY.pharmacistName}.</h2>
            <p className="lead" style={{ marginTop: "14px" }}>
              Have a question about a prescription or an over-the-counter
              medicine? {PHARMACY.pharmacistName} is here to help you understand
              your options and feel more informed about your care.
            </p>
            <div className="hero-actions" style={{ marginTop: "24px" }}>
              <Link href="/about-us" className="btn btn-blue">
                Meet Our Pharmacist
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--white band-divider">
        <div className="container">
          <span className="section-label">New Patients</span>
          <h2>Thinking about switching pharmacies?</h2>
          <p className="lead" style={{ marginTop: "14px" }}>
            Start with a conversation. Our team can help you understand the
            transfer process, check your prescription needs, and explain what
            comes next.
          </p>
          <div className="hero-actions">
            <Link href="/transfer" className="btn btn-primary">
              Transfer to Macon Pharmacy
            </Link>
          </div>
        </div>
      </section>

      <section className="band band--tint band-divider">
        <div className="container trust-split">
          <div className="trust-block">
            <span className="section-label section-label--blue">Reviews</span>
            <h3>Hear from our community.</h3>
            <p>
              See what patients have shared about their experiences with Macon
              Pharmacy.
            </p>
            <FillerMarker />
          </div>

          <div className="trust-block trust-block--crimson">
            <span className="section-label">Visit</span>
            <h3>Visit us on Log Cabin Drive.</h3>
            <p>
              Stop by Macon Pharmacy or give us a call. Our team is here to
              help with your prescription and everyday pharmacy questions.
            </p>
            <p>
              {PHARMACY.fullAddress}
              <br />
              {PHARMACY.hoursShort}
              <br />
              {PHARMACY.hoursWeekendLine}
            </p>
            <ActionButtons
              size="sm"
              actions={[
                { label: "Visit & Contact", href: "/contact-us" },
                { label: "Call the Pharmacy", href: PHARMACY.phoneHref },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
