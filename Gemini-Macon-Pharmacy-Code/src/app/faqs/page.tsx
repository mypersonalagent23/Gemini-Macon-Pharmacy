import type { Metadata } from "next";
import Link from "next/link";
import { InteriorShell } from "@/components/InteriorShell";
import { FAQS, PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about insurance, cash pricing, prescription transfers, stock availability, and free delivery at Macon Pharmacy.",
};

export default function FaqsPage() {
  return (
    <InteriorShell
      title="Frequently Asked Questions"
      subtitle="Clear answers to the questions Macon patients ask us most often."
      breadcrumbLabel="FAQs"
    >
      <div className="faq-list">
        {FAQS.map((faq, index) => (
          <details
            key={faq.question}
            className="faq-item"
            open={index === 0}
          >
            <summary>{faq.question}</summary>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>

      <div className="soft-callout" style={{ marginTop: "36px" }}>
        <h3>Still have a question?</h3>
        <p>
          Call us during pharmacy hours at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          or send a quick callback request and our staff will follow up.
        </p>
        <div style={{ marginTop: "14px" }}>
          <Link href="/contact" className="btn btn-primary btn-sm">
            Go to Contact Page
          </Link>
        </div>
      </div>
    </InteriorShell>
  );
}
