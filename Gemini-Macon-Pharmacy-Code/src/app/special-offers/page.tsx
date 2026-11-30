import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY, SPECIAL_OFFERS } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Special Offers",
  description:
    "Save in store at Macon Pharmacy on Embrace Diabetic Kits ($30 cash price) and Ananda Professional CBD Fruit Chews ($40).",
};

export default function SpecialOffersPage() {
  return (
    <InteriorShell
      title="Special Offers"
      subtitle="Current in-store discounts and featured healthcare items available at Macon Pharmacy in Westside Macon."
      breadcrumbLabel="Special Offers"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        {SPECIAL_OFFERS.map((offer) => (
          <article key={offer.id} className="offer-panel">
            <span className="section-label section-label--blue">
              {offer.category}
            </span>
            <div className="offer-header">
              <div>
                <h2 style={{ fontSize: "1.55rem" }}>{offer.title}</h2>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>
                  {offer.priceNote}
                </span>
              </div>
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

      <div className="soft-callout" style={{ marginTop: "36px" }}>
        <h3>Questions about availability or cash pricing?</h3>
        <p>
          Call us at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          before stopping by 4683 Log Cabin Drive and we will gladly set an item
          aside for pickup.
        </p>
        <div style={{ marginTop: "14px" }}>
          <Link href="/contact" className="btn btn-outline btn-sm">
            Contact the Pharmacy
          </Link>
        </div>
      </div>
    </InteriorShell>
  );
}
