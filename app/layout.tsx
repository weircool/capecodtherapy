import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import SiteFooter from "./components/SiteFooter";
import { SITE_NAME, SITE_URL } from "./site";
import "./globals.css";

const serif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"] });
const sans = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Family & Couples Therapy in Massachusetts | Cape Cod Family Therapy",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Couples, child, family and individual therapy, online throughout Massachusetts.",
};

export const viewport = { themeColor: "#184537" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
