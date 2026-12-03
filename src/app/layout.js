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

  title: {
    default: "Salaam Ridwat | Personal Website Design & Development",
    template: "%s | Salaam Ridwat",
  },

  description:
    "Thoughtfully designed websites for individuals and professionals. Personal websites, professional portfolios and custom website development by Ridwat.",

  applicationName: "Salaam Ridwat",

  icons: {
    icon: "/icon.svg",
  },

  openGraph: {
    title: "Salaam Ridwat | Websites Built Around You",
    description:
      "Your work deserves a home of its own. Discover thoughtfully designed personal websites and professional portfolios.",
    url: "https://salaamridwat.vercel.app",
    siteName: "Salaam Ridwat",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Salaam Ridwat | Personal Website Design",
    description:
      "Thoughtfully designed websites for individuals and professionals.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}