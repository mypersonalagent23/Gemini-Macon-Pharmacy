"use client";

import { useState, type FormEvent } from "react";
import { PHARMACY } from "@/lib/pharmacy";

export function CallbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requestType, setRequestType] = useState("Prescription Transfer");
  const [bestTime, setBestTime] = useState("Morning (8:00 AM – 12:00 PM)");
  const [note, setNote] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // NOTE FOR DEPLOYMENT:
    // Connect this form to a non-PHI email notification endpoint (e.g. a Next.js
    // Route Handler using Resend or Formspree) so staff receive callback alerts.
    // Keep PHI (DOB, Rx numbers, medication names) off standard web forms.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <h3>Callback Request Noted</h3>
        <p>
          Thank you, <strong>{name || "patient"}</strong>. For immediate
          prescription assistance or same-day transfers, please also feel free
          to call us directly at{" "}
          <a href={PHARMACY.phoneHref} className="mono">
            {PHARMACY.phoneDisplay}
          </a>{" "}
          (Mon–Fri, 8:00 AM – 6:00 PM).
        </p>
        <p style={{ fontSize: "14px", color: "var(--muted)" }}>
          Request type: <strong>{requestType}</strong> &middot; Preferred window:{" "}
          <strong>{bestTime}</strong>
        </p>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          style={{ marginTop: "10px" }}
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setNote("");
          }}
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="soft-callout soft-callout--crimson" style={{ marginTop: 0 }}>
        <h3>Privacy-First Callback Request</h3>
        <p style={{ fontSize: "15px" }}>
          To protect your privacy under HIPAA,{" "}
          <strong>
            please do not enter your date of birth, prescription numbers,
            medication names, or photos of prescription bottles
          </strong>{" "}
          in this form. Share only your name and phone number—our pharmacy team
          will call you back directly to gather details securely over the phone.
        </p>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="cb-name">Your Full Name *</label>
          <input
            id="cb-name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="cb-phone">Best Callback Phone Number *</label>
          <input
            id="cb-phone"
            name="phone"
            type="tel"
            required
            placeholder="(478) 555-0199"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="cb-type">How Can We Help? *</label>
          <select
            id="cb-type"
            name="requestType"
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
          >
            <option value="Prescription Transfer">
              Transfer Prescriptions to Macon Pharmacy
            </option>
            <option value="Prescription Refill">Prescription Refill</option>
            <option value="New Prescription Question">
              New Prescription / Stock Check
            </option>
            <option value="Free Local Delivery">
              Free Local Delivery Inquiry
            </option>
            <option value="Medicare Part D Review">
              Medicare Part D Plan Review
            </option>
            <option value="General Question">General Pharmacy Question</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="cb-time">Preferred Callback Time</label>
          <select
            id="cb-time"
            name="bestTime"
            value={bestTime}
            onChange={(e) => setBestTime(e.target.value)}
          >
            <option value="Anytime (Mon–Fri, 8 AM – 6 PM)">
              Anytime (Mon–Fri, 8 AM – 6 PM)
            </option>
            <option value="Morning (8:00 AM – 12:00 PM)">
              Morning (8:00 AM – 12:00 PM)
            </option>
            <option value="Afternoon (12:00 PM – 4:00 PM)">
              Afternoon (12:00 PM – 4:00 PM)
            </option>
            <option value="Late Afternoon (4:00 PM – 6:00 PM)">
              Late Afternoon (4:00 PM – 6:00 PM)
            </option>
          </select>
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="cb-note">
            General Note (Optional — No Health Details Please)
          </label>
          <textarea
            id="cb-note"
            name="note"
            rows={3}
            placeholder="Example: Please call me about moving my family's prescriptions over from another Macon pharmacy."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <span className="form-hint">
            Need faster help? Call{" "}
            <a href={PHARMACY.phoneHref} className="mono">
              {PHARMACY.phoneDisplay}
            </a>{" "}
            directly during business hours.
          </span>
        </div>
      </div>

      <div style={{ marginTop: "22px" }}>
        <button type="submit" className="btn btn-primary">
          Request Pharmacist Callback
        </button>
      </div>
    </form>
  );
}
