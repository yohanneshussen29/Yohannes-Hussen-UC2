import Link from "next/link";

type PageKey = "public" | "lawyer" | "admin";

const NAV_LINKS: { key: PageKey; href: string; label: string }[] = [
  { key: "public", href: "/", label: "Public Directory" },
  { key: "lawyer", href: "/lawyer", label: "Lawyer Upload" },
  { key: "admin", href: "/admin", label: "Admin View" },
];

export default function TopBar({
  eyebrow,
  title,
  active,
}: {
  eyebrow: string;
  title: string;
  active: PageKey;
}) {
  const otherLinks = NAV_LINKS.filter((link) => link.key !== active);

  return (
    <header className="bg-white rounded-xl shadow-sm border border-border-subtle px-6 py-6 sm:px-8 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-widest text-gold font-semibold mb-1">
          {eyebrow}
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">{title}</h1>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {otherLinks.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-white px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-page-bg hover:border-gold"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
