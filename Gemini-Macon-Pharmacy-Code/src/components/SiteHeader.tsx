"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PHARMACY, PRIMARY_NAV } from "@/lib/pharmacy";
import { MaconLogo } from "./MaconLogo";
import { OpenStatusBadge } from "./OpenStatusBadge";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-group">
            <OpenStatusBadge />
            <span>{PHARMACY.fullAddress}</span>
          </div>
          <div className="utility-group">
            <span>
              Call:{" "}
              <a href={PHARMACY.phoneHref} className="mono">
                {PHARMACY.phoneDisplay}
              </a>
            </span>
            <span>
              Fax: <span className="mono">{PHARMACY.faxDisplay}</span>
            </span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            href="/"
            className="brand-link"
            aria-label="Macon Pharmacy Home"
            onClick={() => setMobileOpen(false)}
          >
            <MaconLogo variant="header" />
          </Link>

          <nav className="primary-nav" aria-label="Main Navigation">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-cta">
            <a href={PHARMACY.phoneHref} className="btn btn-primary btn-sm">
              Call {PHARMACY.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`mobile-drawer${mobileOpen ? " is-open" : ""}`}
        >
          <ul className="mobile-nav-list">
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive ? "is-active" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mobile-drawer-actions">
            <a href={PHARMACY.phoneHref} className="btn btn-primary">
              Call {PHARMACY.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="btn btn-outline"
              onClick={() => setMobileOpen(false)}
            >
              Request Transfer or Callback
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
