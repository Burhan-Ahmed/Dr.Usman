import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const serif = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Muhammad Usman Ahmed | Medicine, Research & Service",
    template: "%s | Muhammad Usman Ahmed",
  },
  description:
    "The portfolio of Muhammad Usman Ahmed, an MBBS student at Wah Medical College exploring clinical medicine, research, and community service.",
  openGraph: {
    title: "Muhammad Usman Ahmed | Medicine, Research & Service",
    description:
      "MBBS student, clinical learner, and medical researcher in Islamabad, Pakistan.",
    type: "website",
    locale: "en_PK",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
