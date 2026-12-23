import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Logo } from "./logo";
import { Placeholder } from "./placeholder";

const row = "flex min-h-12 items-center";
const links = "[&_a]:inline-flex [&_a]:min-h-12 [&_a]:min-w-12 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-plantain";

export function SiteFooter({ privacyLink }: { privacyLink?: ReactNode }) {
  return (
    <footer className={`on-dark bg-charcoal px-4 py-12 text-cream sm:px-8 lg:px-12 lg:py-16 ${links}`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_auto_auto] lg:gap-20">
        <div>
          <Logo on="charcoal" className="h-12 lg:h-16" />
          <p className="mt-6 max-w-[36ch] leading-normal">
            A Nigerian food delivery platform for customers, vendors and riders.
          </p>
        </div>
        <nav aria-label="Social links">
          <h2 className="card-title text-lg">Follow</h2>
          <ul className="mt-2">
            {site.socials.map(({ label, href }) => (
              <li key={label} className={row}>
                {href ? (
                  <a href={href} rel="noopener noreferrer" target="_blank">
                    {label}
                  </a>
                ) : (
                  <Placeholder>{`Add ${label} link`}</Placeholder>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="card-title text-lg">Contact</h2>
          <div className="mt-2">
            <div className={row}>
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              ) : (
                <Placeholder>Add contact email</Placeholder>
              )}
            </div>
            {privacyLink && <div className={row}>{privacyLink}</div>}
          </div>
        </div>
      </div>
      <p className="mt-10 border-t border-cream/25 pt-6 text-sm">
        © 2026 {site.legalName ?? <Placeholder>Add registered business name</Placeholder>}. All rights reserved.
      </p>
    </footer>
  );
}
