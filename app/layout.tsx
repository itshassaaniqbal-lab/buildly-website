import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const siteUrl = process.env.GITHUB_PAGES === "true"
  ? "https://itshassaaniqbal-lab.github.io/buildly-website"
  : "https://buildly-studio.whyfazee.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BUILDLY — Software, Apps & Websites",
  description: "BUILDLY is a digital product studio creating useful, memorable software, apps, and websites.",
  openGraph: {
    title: "BUILDLY — Software, Apps & Websites",
    description: "We create useful, memorable digital products that move people.",
    type: "website",
    images: [{ url: "/og.png", width: 1734, height: 907, alt: "BUILDLY — Software, apps and websites that move people." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BUILDLY — Software, Apps & Websites",
    description: "We create useful, memorable digital products that move people.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
