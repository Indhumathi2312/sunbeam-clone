import { siteConfig } from "@/data/site";

export function FloatingBadge() {
  return (
    <a
      href={siteConfig.floatingBadge.href}
      target="_blank"
      rel="noopener noreferrer"
      className="sunbeam-floating-badge"
    >
      <span>{siteConfig.floatingBadge.label}</span>
      <span className="sunbeam-floating-badge__arrows" aria-hidden="true">
        <img
          src="/svg/arrow-diag.svg"
          alt=""
          className="sunbeam-floating-badge__arrow-1"
        />
        <img
          src="/svg/arrow-diag.svg"
          alt=""
          className="sunbeam-floating-badge__arrow-2"
        />
      </span>
    </a>
  );
}
