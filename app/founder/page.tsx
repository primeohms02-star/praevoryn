import Image from "next/image";
import type { Metadata } from "next";

import SiteNavigation from "../components/SiteNavigation";

const portfolioUrl = "https://chukwudumebi-orakwue.vercel.app/";
const founderUrl = "https://www.praevoryn.com/founder";
const ascendFounderUrl = "https://ascendai.space/founder";
const founderLinkedInUrl =
  "https://www.linkedin.com/in/chukwudumebi-orakwue-198230419";

export const metadata: Metadata = {
  title: "Chukwudumebi Orakwue, Founder and CEO",
  description:
    "Meet Chukwudumebi Orakwue, technology founder, Founder and CEO of Praevoryn, and Founder and CEO of ASCEND.",
  authors: [{ name: "Chukwudumebi Orakwue", url: founderUrl }],
  alternates: { canonical: "/founder" },
  openGraph: {
    type: "profile",
    url: founderUrl,
    title: "Chukwudumebi Orakwue | Founder and CEO of Praevoryn",
    description:
      "The founder of Praevoryn and ASCEND is building human-centred technology for clarity, opportunity and progress.",
    images: [
      {
        url: "/chukwudumebi-orakwue.webp",
        alt: "Chukwudumebi Orakwue, founder and CEO of Praevoryn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chukwudumebi Orakwue | Founder and CEO of Praevoryn",
    description: "Founder of Praevoryn and ASCEND.",
    images: ["/chukwudumebi-orakwue.webp"],
  },
};

const founderSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${founderUrl}#profile-page`,
      url: founderUrl,
      name: "Chukwudumebi Orakwue — Founder and CEO",
      description:
        "Official founder profile for Chukwudumebi Orakwue, Founder and CEO of Praevoryn and ASCEND.",
      isPartOf: { "@id": "https://www.praevoryn.com/#website" },
      mainEntity: { "@id": `${founderUrl}#person` },
    },
    {
      "@type": "Person",
      "@id": `${founderUrl}#person`,
      name: "Chukwudumebi Orakwue",
      givenName: "Chukwudumebi",
      familyName: "Orakwue",
      url: founderUrl,
      image: {
        "@type": "ImageObject",
        url: "https://www.praevoryn.com/chukwudumebi-orakwue.webp",
        width: 1172,
        height: 1342,
        caption: "Chukwudumebi Orakwue",
      },
      jobTitle: "Founder and Chief Executive Officer",
      description:
        "Chukwudumebi Orakwue is a technology founder, the Founder and CEO of Praevoryn, and the Founder and CEO of ASCEND.",
      worksFor: [
        {
          "@type": "Organization",
          "@id": "https://www.praevoryn.com/#organization",
          name: "Praevoryn",
        },
        {
          "@type": "Organization",
          "@id": "https://ascendai.space/#organization",
          name: "ASCEND",
        },
      ],
      knowsAbout: [
        "Human-centred technology",
        "Human potential",
        "Product strategy",
        "Strategic decision support",
        "Opportunity discovery",
        "Personal development",
      ],
      sameAs: [portfolioUrl, founderLinkedInUrl, ascendFounderUrl],
      mainEntityOfPage: { "@id": `${founderUrl}#profile-page` },
    },
  ],
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M5 12h13M14 7l5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function FounderPage() {
  return (
    <main className="inner-page founder-page">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(founderSchema).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <SiteNavigation activePage="founder" />

      <section className="founder-hero shell">
        <div className="founder-portrait">
          <Image
            alt="Chukwudumebi Orakwue, Founder and CEO of Praevoryn"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 46vw"
            src="/chukwudumebi-orakwue.webp"
          />

          <div className="founder-image-label">
            <span>FOUNDER / 01</span>
            <span>PRAEVORYN</span>
          </div>
        </div>

        <div className="founder-introduction">
          <p className="eyebrow">
            <span />
            Founder and CEO — Praevoryn &amp; ASCEND
          </p>

          <h1>
            Chukwudumebi
            <br />
            <em>Orakwue.</em>
          </h1>

          <p className="founder-lead">
            Building technology that gives people the clarity, direction and
            opportunity to move forward.
          </p>

          <div style={{display:"flex",flexWrap:"wrap",columnGap:24}}>
          <a className="founder-secondary-link" href={portfolioUrl} rel="noreferrer" target="_blank">
            View personal portfolio
            <ArrowIcon />
          </a>

          <a
            className="founder-secondary-link"
            href={ascendFounderUrl}
            rel="noreferrer"
            target="_blank"
          >
            View ASCEND founder profile
            <ArrowIcon />
          </a>

          </div>

          <a
            className="founder-linkedin"
            href={founderLinkedInUrl}
            rel="noreferrer"
            target="_blank"
          >
            Connect on LinkedIn
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="founder-story shell">
        <p className="section-label section-label-light">
          01 — The conviction
        </p>

        <div className="founder-story-grid">
          <h2>
            Direction can change
            <br />
            the course of a life.
          </h2>

          <div>
            <p>
              Praevoryn began with a personal conviction shaped by experience.
              While moving through university, Chukwudumebi saw how easily
              capable people could make costly decisions when they lacked
              guidance, clarity and access to the right opportunities.
            </p>

            <p>
              That experience became the foundation for ASCEND, which
              Chukwudumebi founded as Praevoryn&apos;s flagship platform. The
              system helps people understand where they are, decide where they
              are going and build structured progress toward that future.
            </p>

            <p>
              Praevoryn carries that belief further. It exists to build
              intelligent systems that strengthen human agency and create
              meaningful progress across different areas of life.
            </p>
          </div>
        </div>
      </section>

      <section className="founder-belief shell">
        <p>THE FOUNDER&apos;S BELIEF</p>

        <blockquote>
          “The most powerful technology does not replace human potential. It
          helps people recognise it, direct it and build upon it.”
        </blockquote>
      </section>

      <footer className="inner-footer shell">
        <p>© 2026 Praevoryn</p>

        <div>
          <a
            href="https://x.com/praevoryn"
            rel="noreferrer"
            target="_blank"
          >
            X
          </a>

          <a
            href="https://www.instagram.com/praevoryn"
            rel="noreferrer"
            target="_blank"
          >
            Instagram
          </a>

              <a
                href="https://www.linkedin.com/company/praevoryn/"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
        </div>
      </footer>
    </main>
  );
}
