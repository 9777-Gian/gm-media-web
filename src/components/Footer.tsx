import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-alt">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/brand/gm-mark-final.png"
                alt="GM Media logo"
                width={55}
                height={25}
                className="h-6 w-auto"
              />
              <span className="text-xl font-bold tracking-tight text-foreground">
                GM <span className="text-accent">Media</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Your Growth is Our Business. Lead-gen websites and social media
              management for businesses that want real results.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-accent">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>{CONTACT_INFO.location}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Follow</h3>
            <ul className="mt-4 space-y-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted md:flex-row">
          <p>&copy; {new Date().getFullYear()} GM Media. All rights reserved.</p>
          <p>Built in Puerto Rico.</p>
        </div>
      </div>
    </footer>
  );
}
