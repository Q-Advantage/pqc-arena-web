import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";
import { ContactCTA } from "@/components/chrome/ContactCTA";

/**
 * Typography — one face, doing every job.
 *
 * Inherited from `q-advantage`: DM Sans carries display, body, data and
 * numerals alike. For a measurement brand the digits ARE the product, and a
 * second family would make them read as a different voice. Tabular figures
 * come from `font-variant-numeric` in globals.css.
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arena.qadvantage.io"),
  title: {
    default: "PQC Arena — the post-quantum vendor rating",
    template: "%s · PQC Arena",
  },
  description:
    "An independent, criteria-first rating of post-quantum cryptography vendors. Ten dimensions of cryptographic substance, published before any vendor is rated.",
  openGraph: {
    type: "website",
    siteName: "PQC Arena",
    title: "PQC Arena — the post-quantum vendor rating",
    description:
      "An independent, criteria-first rating of post-quantum cryptography vendors. Ten dimensions of cryptographic substance, published before any vendor is rated.",
    url: "https://arena.qadvantage.io",
  },
  twitter: {
    card: "summary_large_image",
    title: "PQC Arena — the post-quantum vendor rating",
    description:
      "An independent, criteria-first rating of post-quantum cryptography vendors. Ten dimensions of cryptographic substance, published before any vendor is rated.",
  },
};

// Runs before first paint so a stored "dark" choice applies immediately —
// otherwise the page flashes the light default and then jumps. Light needs no
// attribute: it is the bare :root palette.
//
// Key is shared with qadvantage.io so a visitor crossing between the two
// properties keeps their choice.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    if (localStorage.getItem("qadv-theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans bg-bg text-fg antialiased min-h-screen">
        <div className="flex min-h-screen flex-col">
          <Header />
          {children}
          {/* Rendered here rather than per-page so no surface can quietly ship
              without a way for an interested reader to act on it. */}
          <ContactCTA />
          <Footer />
        </div>
      </body>
    </html>
  );
}
