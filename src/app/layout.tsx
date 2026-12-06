import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ScrollAnimator from "@/components/ScrollAnimator";
import Script from "next/script";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Foreland Marine | Independent Superyacht Consultancy",
    template: "%s | Foreland Marine",
  },
  description:
    "Foreland Marine is an independent superyacht consultancy for refit, new build owner's representation and yacht management, acting for owners only.",
  metadataBase: new URL("https://www.forelandmarine.com"),
  alternates: {
    canonical: "https://www.forelandmarine.com",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Foreland Marine",
    title: "Foreland Marine | Independent Superyacht Refit & New Build Consultancy",
    description:
      "Independent superyacht consultancy for refit project management, new build owner's representation and yacht management. YORR registered, UK-based, acting for owners only.",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "Foreland Marine Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Foreland Marine | Independent Superyacht Refit & New Build Consultancy",
    description:
      "Independent superyacht consultancy for refit project management, new build owner's representation and yacht management. YORR registered, UK-based.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunitoSans.variable}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="https://www.forelandmarine.com/llms.txt"
          title="llms.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Foreland Marine",
                alternateName: "Foreland Marine Consultancy Ltd",
                url: "https://www.forelandmarine.com",
                inLanguage: "en-GB",
                publisher: { "@id": "https://www.forelandmarine.com/#organization" },
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": "https://www.forelandmarine.com/#organization",
                name: "Foreland Marine",
                legalName: "Foreland Marine Consultancy Ltd",
                alternateName: ["Foreland Marine Consultancy", "Foreland Marine Consultancy Ltd"],
                disambiguatingDescription:
                  "London superyacht consultancy, company number 15785851. Not connected with Foreland Shipping Ltd.",
                identifier: {
                  "@type": "PropertyValue",
                  propertyID: "Companies House company number",
                  value: "15785851",
                },
                url: "https://www.forelandmarine.com",
                logo: "https://www.forelandmarine.com/logos/foreland-marine-white.svg",
                image: "https://www.forelandmarine.com/images/og-default.png",
                email: "info@forelandmarine.com",
                description:
                  "Independent yacht consultancy providing project management, owner's representation, technical consultancy and yacht management for sailing and motor yachts worldwide.",
                sameAs: [
                  "https://instagram.com/forelandmarine",
                  "https://www.linkedin.com/company/forelandmarine/",
                  "https://find-and-update.company-information.service.gov.uk/company/15785851",
                ],
                publishingPrinciples: "https://www.forelandmarine.com/about",
                subOrganization: {
                  "@type": "Organization",
                  "@id": "https://firstownersreference.com#publisher",
                  name: "The First Owner's Reference",
                  url: "https://firstownersreference.com",
                },
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "7 Bell Yard",
                  addressLocality: "London",
                  postalCode: "WC2A 2JR",
                  addressCountry: "GB",
                },
                areaServed: [
                  { "@type": "Place", name: "Worldwide" },
                  { "@type": "City", name: "London" },
                  { "@type": "City", name: "Antibes" },
                  { "@type": "City", name: "Palma de Mallorca" },
                  { "@type": "City", name: "Fort Lauderdale" },
                  { "@type": "City", name: "Antigua" },
                ],
                memberOf: [
                  { "@type": "Organization", name: "British Marine", url: "https://britishmarine.co.uk" },
                  { "@type": "Organization", name: "Superyacht UK", url: "https://superyachtuk.com" },
                  { "@type": "Organization", name: "Yacht Owner's Representative Register", alternateName: "YORR", url: "https://superyachtalliance.org/register/register-table/" },
                  { "@type": "Organization", name: "Superyacht Builders Association", alternateName: "SYBAss", url: "https://www.sybass.org" },
                  { "@type": "Organization", name: "Superyacht Alliance", url: "https://superyachtalliance.org" },
                ],
                founder: [
                  { "@id": "https://www.forelandmarine.com/#jack-macnally" },
                  { "@id": "https://www.forelandmarine.com/#daniel-marks" },
                ],
                serviceType: [
                  "Yacht Management",
                  "New Build Owner's Representation",
                  "Yacht Refit Project Management",
                  "Marine Technical Consultancy",
                  "ISM Compliance",
                  "Performance Sailing Yacht Engineering",
                ],
                knowsAbout: [
                  "Superyacht Management",
                  "J Class Yachts",
                  "Yacht Refit",
                  "New Build Supervision",
                  "ISM Code Compliance",
                  "Performance Sailing",
                  "Naval Architecture",
                ],
                hasCredential: [
                  "SYBAss Accredited",
                  "Yacht Owner's Representative Register",
                  "British Marine Member",
                  "Superyacht UK Member",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": "https://www.forelandmarine.com/#jack-macnally",
                name: "Jack MacNally",
                jobTitle: "Director",
                worksFor: { "@id": "https://www.forelandmarine.com/#organization" },
                url: "https://www.forelandmarine.com/about",
                sameAs: [
                  "https://www.linkedin.com/in/jmacnally/",
                  "https://firstownersreference.com#jack-macnally",
                  "https://firstownersreference.com/contributors",
                ],
                knowsAbout: [
                  "Superyacht Management",
                  "Yacht Refit",
                  "New Build Owner's Representation",
                  "Performance Sailing Yacht Engineering",
                  "J Class Yachts",
                ],
                subjectOf: [
                  {
                    "@type": "Article",
                    headline: "The unsecured owner",
                    about: "Shipyard insolvency and the security position of yacht buyers",
                    pagination: "6-13",
                    datePublished: "2026-09-17",
                    inLanguage: "en-GB",
                    author: { "@id": "https://www.forelandmarine.com/#jack-macnally" },
                    url: "https://issuu.com/the-superyacht-group/docs/the_superyacht_report_owners_focus_issue_230",
                    isPartOf: {
                      "@type": "PublicationIssue",
                      issueNumber: "Issue 230, Owners Focus",
                      isPartOf: {
                        "@type": "Periodical",
                        name: "The Superyacht Report",
                        publisher: {
                          "@type": "Organization",
                          name: "The Superyacht Group",
                          url: "https://www.superyachtnews.com",
                        },
                      },
                    },
                  },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": "https://www.forelandmarine.com/#daniel-marks",
                name: "Daniel Marks",
                jobTitle: "Director",
                worksFor: { "@id": "https://www.forelandmarine.com/#organization" },
                url: "https://www.forelandmarine.com/about",
                sameAs: [
                  "https://www.linkedin.com/in/daniel-marks-0a0a4b6b/",
                  "https://firstownersreference.com#daniel-marks",
                  "https://firstownersreference.com/contributors",
                ],
                knowsAbout: [
                  "Superyacht Management",
                  "Yacht Refit",
                  "New Build Owner's Representation",
                  "J Class Yachts",
                ],
              },
            ]),
          }}
        />
      </head>
      <body className="bg-bg1 text-white antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        <ScrollAnimator />
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18530780689" strategy="afterInteractive" />
        <Script id="google-ads-tag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
// Private-link and admin pages carry tokens in the URL: never report them.
if (!/^\\/(site-survey|s|q|i|admin|login|pay)(\\/|$)/.test(location.pathname)) gtag('config', 'AW-18530780689');`}
        </Script>
      </body>
    </html>
  );
}
