"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isNavActive, PHARMACY, PRIMARY_NAV } from "@/lib/pharmacy";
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
              const active = isNavActive(pathname, item.match);
              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className={`nav-item${active ? " is-active" : ""}`}
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        className={`nav-link nav-link--menu${active ? " is-active" : ""}`}
                        aria-haspopup="true"
                        aria-current={pathname === item.href ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={`nav-link nav-link--button nav-link--menu${active ? " is-active" : ""}`}
                        aria-haspopup="true"
                      >
                        {item.label}
                      </button>
                    )}
                    <div className="nav-dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={
                            pathname === child.href ? "is-active" : undefined
                          }
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href ?? "/"}
                  className={`nav-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-cta">
            <Link
              href="/refill"
              className="btn btn-primary btn-sm"
              aria-current={pathname === "/refill" ? "page" : undefined}
            >
              Refill a Prescription
            </Link>
            <Link
              href="/transfer"
              className="btn btn-blue btn-sm"
              aria-current={pathname === "/transfer" ? "page" : undefined}
            >
              Transfer to Us
            </Link>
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
              const active = isNavActive(pathname, item.match);
              return (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={active ? "is-active" : undefined}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="mobile-nav-label">{item.label}</span>
                  )}
                  {item.children ? (
                    <ul className="mobile-nav-sub">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={
                              pathname === child.href ? "is-active" : undefined
                            }
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </header>

      <nav className="mobile-action-bar" aria-label="Call, refill, or transfer">
        <a href={PHARMACY.phoneHref}>Call</a>
        <Link href="/refill" aria-current={pathname === "/refill" ? "page" : undefined}>
          Refill
        </Link>
        <Link
          href="/transfer"
          aria-current={pathname === "/transfer" ? "page" : undefined}
        >
          Transfer
        </Link>
      </nav>
    </>
  );
}
