import Link from "next/link";
import { PHARMACY, SERVICES, SPECIAL_OFFERS } from "@/lib/pharmacy";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="section-label">Westside Macon &middot; Locally Owned</span>
            <h1 className="hero-title">
              Your neighborhood pharmacy in Macon—without the wait or the runaround.
            </h1>
            <p className="lead">
              Macon Pharmacy serves Macon and Middle Georgia with prompt
              prescription filling, free local pickup and delivery, competitive
              cash pricing, and direct access to a pharmacist who knows you by
              name.
            </p>

            <div className="hero-actions">
              <a href={PHARMACY.phoneHref} className="btn btn-primary">
                Call {PHARMACY.phoneDisplay}
              </a>
              <Link href="/contact" className="btn btn-blue">
                Transfer a Prescription
              </Link>
              <a
                href={PHARMACY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Directions
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <strong>Location</strong>
                <span>{PHARMACY.fullAddress}</span>
              </div>
              <div>
                <strong>Hours</strong>
                <span>
                  {PHARMACY.hoursShort} &middot; {PHARMACY.hoursWeekend}
                </span>
              </div>
              <div>
                <strong>Prescriber Fax</strong>
                <span className="mono">{PHARMACY.faxDisplay}</span>
              </div>
            </div>
          </div>

          <div className="photo-frame" aria-label="Storefront photograph placeholder">
            <span className="photo-frame-label">Storefront Photo Slot</span>
            <div className="photo-frame-title">
              4683 Log Cabin Dr., Macon, GA
            </div>
            <p className="photo-frame-note">
              Drop your storefront photo at <code>public/images/storefront.jpg</code>{" "}
              and replace this slot with a Next.js <code>&lt;Image /&gt;</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Action Strip */}
      <section aria-label="Quick Pharmacy Actions" className="band--white">
        <div className="container">
          <div className="quick-strip">
            <Link href="/contact" className="quick-item">
              <span className="quick-kicker">01 &middot; Prescriptions</span>
              <span className="quick-title">Refills &amp; Easy Transfers</span>
              <span className="quick-desc">
                Move your prescriptions to Macon Pharmacy—we handle calling your
                old pharmacy.
              </span>
            </Link>

            <Link href="/services#free-delivery" className="quick-item">
              <span className="quick-kicker">02 &middot; Convenience</span>
              <span className="quick-title">Free Pickup &amp; Delivery</span>
              <span className="quick-desc">
                Complimentary local delivery and fast in-store pickup across
                Westside Macon.
              </span>
            </Link>

            <Link href="/medicine-lookup" className="quick-item">
              <span className="quick-kicker">03 &middot; Education</span>
              <span className="quick-title">Medicine Lookup</span>
              <span className="quick-desc">
                Review trusted medication guides, side effects, and interaction
                resources.
              </span>
            </Link>

            <Link href="/special-offers" className="quick-item">
              <span className="quick-kicker">04 &middot; In-Store Savings</span>
              <span className="quick-title">Current Special Offers</span>
              <span className="quick-desc">
                Save on Embrace Diabetic Kits ($30*) and Ananda Professional CBD
                Chews ($40).
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Directory */}
      <section className="band band--white">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-label">Pharmacy Services</span>
              <h2>Practical care built around Middle Georgia families</h2>
              <p>
                Whether you have insurance or pay cash, we work to keep your
                medications affordable, in stock, and ready on time.
              </p>
            </div>
            <Link href="/services" className="btn btn-outline">
              Explore All Services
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

      {/* Meet the Pharmacist */}
      <section className="band band--tint band-divider">
        <div className="container feature-split">
          <div
            className="photo-frame photo-frame--portrait"
            aria-label="Pharmacist portrait placeholder"
          >
            <span className="photo-frame-label">Pharmacist Portrait Slot</span>
            <div className="photo-frame-title">{PHARMACY.pharmacistName}</div>
            <p className="photo-frame-note">
              Drop Vijay&apos;s headshot at{" "}
              <code>public/images/vijay-patel.jpg</code> to display here.
            </p>
          </div>

          <div>
            <span className="section-label">Meet Your Pharmacist</span>
            <h2>Personal attention from {PHARMACY.pharmacistName}</h2>
            <p className="lead" style={{ marginTop: "14px" }}>
              At a corporate chain, you rarely speak to the same pharmacist
              twice. At Macon Pharmacy, our team takes the time to make sure
              your medications are ready on time and that every question about
              side effects or pricing gets a straight answer.
            </p>
            <blockquote className="quote-callout">
              &ldquo;Stop in, smile, and let us know how we can help. Give Macon
              Pharmacy an opportunity to earn your business and help save you
              both money and time.&rdquo;
            </blockquote>
            <div className="hero-actions" style={{ marginTop: "24px" }}>
              <Link href="/about" className="btn btn-blue">
                About Macon Pharmacy
              </Link>
              <Link href="/doctors" className="btn btn-outline">
                Information for Local Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* In-Store Special Offers */}
      <section className="band band--white band-divider">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="section-label">In-Store Savings</span>
              <h2>Current Special Offers</h2>
              <p>
                Everyday discounts available at our Log Cabin Drive counter in
                Westside Macon.
              </p>
            </div>
            <Link href="/special-offers" className="btn btn-outline">
              View Offer Details
            </Link>
          </div>

          <div className="offers-split">
            {SPECIAL_OFFERS.map((offer) => (
              <article key={offer.id} className="offer-panel">
                <span className="section-label section-label--blue">
                  {offer.category}
                </span>
                <div className="offer-header">
                  <h3>{offer.title}</h3>
                  <span className="offer-price mono">{offer.price}</span>
                </div>
                <p>{offer.description}</p>
                <ul className="clean-list">
                  {offer.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="footnote">{offer.footnote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Rights & Community Reviews */}
      <section className="band band--tint band-divider">
        <div className="container trust-split">
          <div className="trust-block trust-block--crimson">
            <span className="section-label">Georgia Patient Rights</span>
            <h3>Are you being steered away from your local pharmacy?</h3>
            <p>
              Some insurance benefit managers pressure patients toward
              mail-order or affiliated chain pharmacies. Under Georgia pharmacy
              anti-steering protections, you have the right to understand your
              choices and report improper steering.
            </p>
            <Link href="/anti-steering" className="text-link">
              Read the GPA Anti-Steering Notice &rarr;
            </Link>
          </div>

          <div className="trust-block">
            <span className="section-label section-label--blue">
              Middle Georgia Community
            </span>
            <h3>What Macon neighbors say about us</h3>
            <p>
              Our pharmacy grows almost entirely through word of mouth from
              patients and local physicians. If our team has helped you or your
              family, sharing a quick Google review helps other Macon residents
              find independent pharmacy care.
            </p>
            <a
              href={PHARMACY.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Read or Leave a Google Review &rarr;
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
