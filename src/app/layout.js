import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://salaamridwat.vercel.app"),
  title: "Salaam Ridwat | Data Entry, Research & Web Developer",
  description:
    "Remote data entry, research and lead generation support, backed by 3+ years as a web developer.",
  openGraph: {
    title: "Salaam Ridwat | Data Entry, Research & Web Developer",
    description:
      "Remote data entry, research and lead generation support, backed by 3+ years as a web developer.",
    url: "https://salaamridwat.vercel.app",
    siteName: "Salaam Ridwat",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
