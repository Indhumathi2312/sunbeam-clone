import Link from "next/link";

interface ActionButtonProps {
  label: string;
  href: string;
  external?: boolean;
  className?: string;
}

export function ActionButton({
  label,
  href,
  external,
  className = "",
}: ActionButtonProps) {
  const isExternal = external ?? href.startsWith("http");

  const content = (
    <>
      <span className="sunbeam-action-btn__circle" aria-hidden="true">
        <img
          src="/svg/icon-arrow-tr.svg"
          alt=""
          className="h-6 w-6 object-contain"
        />
      </span>
      <span className="sunbeam-action-btn__label">{label}</span>
      <span className="sunbeam-action-btn__bg" aria-hidden="true" />
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`sunbeam-action-btn ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`sunbeam-action-btn ${className}`}>
      {content}
    </Link>
  );
}

export function SecondaryButton({
  label,
  href,
  external,
  className = "",
}: {
  label: string;
  href: string;
  variant?: "stone" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const isExternal = external ?? href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`sunbeam-secondary-btn ${className}`}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={`sunbeam-secondary-btn ${className}`}>
      {label}
    </Link>
  );
}
