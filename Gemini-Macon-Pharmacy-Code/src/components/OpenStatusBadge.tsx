"use client";

import { useEffect, useState } from "react";

interface StatusInfo {
  isOpen: boolean;
  label: string;
}

function getMaconEasternStatus(): StatusInfo {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);
  const minutesFromMidnight = hour * 60 + minute;
  const openStart = 8 * 60; // 8:00 AM
  const openEnd = 18 * 60; // 6:00 PM

  if (isWeekday && minutesFromMidnight >= openStart && minutesFromMidnight < openEnd) {
    return { isOpen: true, label: "Open Now (Until 6:00 pm)" };
  }

  return { isOpen: false, label: "Closed Now · Opens Monday–Friday 8:00 am" };
}

export function OpenStatusBadge() {
  const [status, setStatus] = useState<StatusInfo | null>(null);

  useEffect(() => {
    setStatus(getMaconEasternStatus());
    const timer = window.setInterval(() => {
      setStatus(getMaconEasternStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <span className="status-inline">
        <span className="status-dot" aria-hidden="true" />
        <span>Monday–Friday: 8:00 am–6:00 pm</span>
      </span>
    );
  }

  return (
    <span className="status-inline">
      <span
        className={`status-dot ${status.isOpen ? "is-open" : "is-closed"}`}
        aria-hidden="true"
      />
      <span>{status.label}</span>
    </span>
  );
}
