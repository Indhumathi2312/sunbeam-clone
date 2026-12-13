"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, productMenuItems, siteConfig } from "@/data/site";
import { ActionButton, SecondaryButton } from "./ActionButton";

const productIcons: Record<string, string> = {
  crm: "/svg/icon-crm.svg",
  invoicing: "/svg/icon-invoicing.svg",
  scheduling: "/svg/icon-scheduling.svg",
  proposals: "/svg/icon-proposals.svg",
  tasks: "/svg/icon-tasks.svg",
};

export function Navbar() {
  const pathname = usePathname();
  const [productOpen, setProductOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 w-full bg-[#fafafa]/80 backdrop-blur-[30px]">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-5 px-5">
        {/* Brand */}
        <div className="flex min-w-0 items-center gap-5 min-[1200px]:min-w-[240px]">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="font-display text-[26px] font-extrabold leading-none tracking-[-0.03em] text-[#1a1a1a] no-underline"
          >
            {siteConfig.brandName}
          </Link>
        </div>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden flex-1 items-center justify-center gap-5 min-[1200px]:flex"
        >
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
            onBlur={(e) => {
              if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.relatedTarget as Node | null)
              ) {
                setProductOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setProductOpen((prev) => !prev)}
              aria-expanded={productOpen}
              aria-controls="product-dropdown"
              className={`flex cursor-pointer items-center gap-1.5 py-1.5 font-sans-jost text-[16px] font-medium leading-[1.4em] transition-colors hover:text-[#535353] ${
                pathname.startsWith("/product")
                  ? "text-[#1a1a1a] underline decoration-[#1a1a1a]/40 underline-offset-4"
                  : "text-[#1a1a1a]"
              }`}
            >
              <span>Product</span>
            </button>

            {productOpen && (
              <div
                id="product-dropdown"
                className="sunbeam-dropdown-bridge absolute top-full left-1/2 z-50 w-[230px] -translate-x-1/2 pt-2"
              >
                <div className="flex flex-col gap-1 rounded-2xl border border-[#e9e6e1] bg-[#fafafa]/95 p-2 shadow-[0_14px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl">
                  {productMenuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setProductOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#1a1a1a] no-underline transition-colors hover:bg-[#eeebe7] ${
                          isActive ? "bg-[#eeebe7]" : ""
                        }`}
                      >
                        <img
                          src={productIcons[item.icon]}
                          alt=""
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0"
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap font-sans-jost text-[16px] font-medium leading-[1.4em] no-underline transition-colors hover:text-[#535353] ${
                  isActive
                    ? "text-[#1a1a1a] underline decoration-[#1a1a1a]/40 underline-offset-4"
                    : "text-[#1a1a1a]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center justify-end gap-4 min-[1200px]:flex">
          <SecondaryButton
            label={siteConfig.loginCta.label}
            href={siteConfig.loginCta.href}
          />
          <ActionButton
            label={siteConfig.primaryCta.label}
            href={siteConfig.primaryCta.href}
          />
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl min-[1200px]:hidden"
        >
          <span
            className={`absolute h-[2px] w-5 rounded-full bg-[#1c1917] transition-all duration-200 ${
              mobileOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-[2px] w-5 rounded-full bg-[#1c1917] transition-all duration-200 ${
              mobileOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="max-h-[calc(100dvh-80px)] overflow-y-auto border-b border-[#e9e6e1] bg-[#fafafa] px-5 pb-10 pt-2 min-[1200px]:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 items-center border-b border-[#f0eeeb] font-sans-jost text-[16px] font-medium text-[#1a1a1a] no-underline"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3">
              <p className="mb-2 font-sans-jost text-[14px] font-medium text-[#535353]">
                Products
              </p>
              <div className="flex flex-col gap-1">
                {productMenuItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 text-[15px] font-medium text-[#1a1a1a] no-underline hover:bg-[#eeebe7]"
                  >
                    <img
                      src={productIcons[item.icon]}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <SecondaryButton
                label={siteConfig.loginCta.label}
                href={siteConfig.loginCta.href}
              />
              <ActionButton
                label={siteConfig.primaryCta.label}
                href={siteConfig.primaryCta.href}
              />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
