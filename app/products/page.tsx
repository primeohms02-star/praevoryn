import Image from "next/image";
import type { Metadata } from "next";

import SiteNavigation from "../components/SiteNavigation";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore ASCEND for personal growth and Vybkick Music Connect to meet people who share your taste in music.",
  alternates: { canonical: "/products" },
  openGraph: {
    url: "https://www.praevoryn.com/products",
    title: "Products | Praevoryn",
    description:
      "Explore ASCEND for personal growth and Vybkick Music Connect to meet people who share your taste in music.",
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://ascendai.space/#software",
  name: "ASCEND",
  url: "https://ascendai.space",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description:
    "ASCEND is an operating system for human potential that helps people find direction, discover relevant opportunities and make measurable progress.",
  creator: {
    "@type": "Organization",
    "@id": "https://www.praevoryn.com/#organization",
    name: "Praevoryn",
    url: "https://www.praevoryn.com",
  },
};

const vybkickSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": "https://www.vybkick.com/#app",
  name: "Vybkick Music Connect",
  alternateName: "Vybkick",
  url: "https://www.vybkick.com/",
  applicationCategory: "SocialNetworkingApplication",
  operatingSystem: "Web",
  description: "Vybkick matches listeners through their favourite artists so they can swap songs and chat.",
  creator: productSchema.creator,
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

export default function ProductsPage() {
  return (
    <main className="inner-page">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productSchema, vybkickSchema]).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <SiteNavigation activePage="products" />

      <header className="inner-hero shell">
        <p className="eyebrow">
          <span />
          The Praevoryn portfolio
        </p>

        <h1>
          Intelligent systems
          <br />
          <em>built for progress.</em>
        </h1>

        <p>
          Praevoryn develops focused technology platforms designed around
          meaningful human ambitions, enduring needs and measurable progress.
        </p>
      </header>

      <section className="portfolio-section shell">
        <div className="portfolio-heading">
          <p className="section-label section-label-light">
            01 — Active products
          </p>

          <p>
            Each Praevoryn product operates with its own identity and mission,
            supported by a shared commitment to human-centred intelligence.
          </p>
        </div>

        <article className="portfolio-product">
          <div className="portfolio-product-top">
            <span>01</span>
            <span>FLAGSHIP PLATFORM</span>
            <span>ACTIVE / 2026</span>
          </div>

          <div className="portfolio-product-body">
            <div className="portfolio-product-identity">
              <Image
                alt="ASCEND logo"
                height={90}
                src="/ascend-logo.png"
                width={90}
              />

              <h2>ASCEND</h2>
            </div>

            <div className="portfolio-product-copy">
              <p className="portfolio-product-kicker">
                AN OPERATING SYSTEM FOR HUMAN POTENTIAL
              </p>

              <p>
                ASCEND is Praevoryn&apos;s flagship product. It helps people
                understand where they are, choose a direction, discover
                relevant opportunities and turn their goals into measurable
                progress.
              </p>

              <a
                href="https://ascendai.space"
                rel="noreferrer"
                target="_blank"
              >
                Visit ASCEND
                <ArrowIcon />
              </a>
            </div>
          </div>
        </article>

        <article className="portfolio-product" id="vybkick">
          <div className="portfolio-product-top"><span>02</span><span>MUSIC CONNECT</span><span>ACTIVE / 2026</span></div>
          <div className="portfolio-product-body">
            <div className="portfolio-product-identity" style={{ gap: "clamp(16px, 2vw, 28px)" }}>
              <span style={{ display: "block", width: "clamp(48px, 7vw, 82px)", flexShrink: 0 }}>
                <Image src="/vybkick-music.jpg" alt="Vybkick logo" width={90} height={90} style={{ display: "block", width: "100%", height: "auto", borderRadius: "22%" }} />
              </span>
              <h2>VYBKICK</h2>
            </div>
            <div className="portfolio-product-copy">
              <p className="portfolio-product-kicker">MEET FRIENDS THROUGH MUSIC</p>
              <p>
                Pick your three favourite artists on Vybkick Music Connect.
                Meet someone in your country or abroad who shares your taste,
                swap a song and chat about what you’ve got on repeat.
              </p>
              <a href="https://www.vybkick.com/">Visit Vybkick <ArrowIcon /></a>
            </div>
          </div>
        </article>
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
