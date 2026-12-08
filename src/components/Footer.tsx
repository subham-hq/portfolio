import Link from "next/link";
import { links, person } from "@/content/site";

const elsewhere = [
  { href: links.github, label: "GitHub" },
  { href: links.linkedin, label: "LinkedIn" },
  { href: links.x, label: "X" },
] as const;

const linkClass = "transition-colors hover:text-fg";

export function Footer() {
  return (
    <footer className="no-print mt-24 sm:mt-32">
      <div className="page">
        <div className="flex flex-col gap-4 border-t border-rule py-8 text-sm text-faint sm:flex-row sm:justify-between sm:gap-8">
          <div className="space-y-1">
            <p>
              {person.name} · {person.location}, {person.country}
            </p>
            <p>
              © {new Date().getFullYear()}
              {" · "}
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
              {" · "}
              <Link href="/terms" className={linkClass}>
                Terms
              </Link>
              {" · "}
              <a
                href={links.source}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                Source
              </a>
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            <li>
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
            {elsewhere.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="me noreferrer noopener"
                  className={linkClass}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
