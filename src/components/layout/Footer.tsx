import Image from "next/image";
import Link from "next/link";
import { footerDocuments, groupBlurb, offices } from "@/content/site";

export function Footer() {
  return (
    <footer className="pad-x bg-ink py-[52px] text-[13px] leading-[1.75] text-steel-light">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-full mb-1">
          <Image src="/brand/sanwei-logo-light.png" alt="Sanwei" width={165} height={132} className="h-[66px] w-auto" />
        </div>

        <div>
          <h2 className="mb-3 text-[15px] font-semibold text-on-dark">{offices.asia.name}</h2>
          <address className="not-italic">
            24F, No. 161 Song De Road
            <br />
            Xinyi District 110032, Taipei, Taiwan
            <br />
            <a href={offices.asia.phoneHref} className="transition-colors duration-[180ms] hover:text-accent-soft">
              {offices.asia.phone}
            </a>
            <br />
            <a
              href={`mailto:${offices.asia.email}`}
              className="transition-colors duration-[180ms] hover:text-accent-soft"
            >
              {offices.asia.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] font-semibold text-on-dark">{offices.uk.name}</h2>
          <address className="not-italic">
            Axminster, East Devon
            <br />
            <a href={offices.uk.phoneHref} className="transition-colors duration-[180ms] hover:text-accent-soft">
              {offices.uk.phone}
            </a>
            <br />
            <a href={`mailto:${offices.uk.email}`} className="transition-colors duration-[180ms] hover:text-accent-soft">
              {offices.uk.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] font-semibold text-on-dark">Documents</h2>
          <ul>
            {footerDocuments.map((doc) => {
              const className = "transition-colors duration-[180ms] hover:text-accent-soft";
              return (
                <li key={doc.label}>
                  {/* The PDFs open in a new tab so the reader keeps the site. */}
                  {doc.href.endsWith(".pdf") ? (
                    <a href={doc.href} target="_blank" rel="noreferrer" className={className}>
                      {doc.label}
                    </a>
                  ) : (
                    <Link href={doc.href} className={className}>
                      {doc.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-[15px] font-semibold text-on-dark">Group</h2>
          <p>
            {groupBlurb.text}{" "}
            <a
              href={groupBlurb.linkHref}
              target="_blank"
              rel="noreferrer"
              className="text-accent-soft transition-colors duration-[180ms] hover:text-white"
            >
              {groupBlurb.linkLabel}
            </a>
          </p>
        </div>
      </div>

      {/*
       * The year is read at build time rather than hard-coded, so a redeploy
       * keeps it current without anyone having to remember.
       */}
      <div className="mt-[52px] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule-dark pt-6">
        <p>&copy; Copyright {new Date().getFullYear()} - Sanwei Asia Ltd. All rights reserved.</p>
        <p>
          Crafted by{" "}
          <a
            href="https://tangobrown.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-[180ms] hover:text-accent-soft"
          >
            Tango Brown
          </a>
        </p>
      </div>
    </footer>
  );
}
