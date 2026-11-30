import type { Metadata } from "next";
import Link from "next/link";
import { ActionButtons } from "@/components/ActionButtons";
import { InteriorShell } from "@/components/InteriorShell";
import { PHARMACY } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Common questions about refills, transfers, insurance, cash payment, delivery, stock, and talking with the pharmacist at Macon Pharmacy.",
};

export default function FaqsPage() {
  return (
    <InteriorShell
      title="Common pharmacy questions."
      subtitle="Quick answers to common pharmacy questions. For help with your own prescription, please contact our team."
      breadcrumbLabel="FAQs"
    >
      <div className="faq-list">
        <details className="faq-item" open>
          <summary>How do I refill a prescription?</summary>
          <div className="faq-answer">
            <p>
              Visit our <Link href="/refill">Refill a Prescription</Link> page
              or <a href={PHARMACY.phoneHref}>call the pharmacy</a>. Have your
              prescription number available if possible.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Can I transfer from another pharmacy?</summary>
          <div className="faq-answer">
            <p>
              <Link href="/transfer">Contact us</Link> with your current
              pharmacy&apos;s information. Our team will review your
              prescriptions and explain which transfers can be completed.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Do you accept my insurance?</summary>
          <div className="faq-answer">
            <p>
              We accept most insurance plans. Contact us with your plan
              information so we can check your specific coverage.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Can I pay cash?</summary>
          <div className="faq-answer">
            <p>Yes. Ask our team about cash pricing for your prescription.</p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Do you offer delivery?</summary>
          <div className="faq-answer">
            <p>
              Yes. We offer free pickup and delivery.{" "}
              <a href={PHARMACY.phoneHref}>Call</a> to confirm service
              availability at your address and arrange your order.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Do you have my medication in stock?</summary>
          <div className="faq-answer">
            <p>
              <a href={PHARMACY.phoneHref}>Call</a> to check current
              availability. If a medication is unavailable, ask whether a
              special order is possible and when it might arrive.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>When will my prescription be ready?</summary>
          <div className="faq-answer">
            <p>
              Timing depends on your prescription and any information needed to
              fill it. Please wait for confirmation before coming to pick up.
            </p>
          </div>
        </details>

        <details className="faq-item">
          <summary>Can I ask the pharmacist about my medications?</summary>
          <div className="faq-answer">
            <p>
              Yes. <a href={PHARMACY.phoneHref}>Call</a> or visit the pharmacy
              to ask about medication instructions, possible side effects, or
              an over-the-counter product.
            </p>
          </div>
        </details>
      </div>

      <ActionButtons
        actions={[{ label: "Contact Our Team", href: "/contact-us" }]}
      />
    </InteriorShell>
  );
}
