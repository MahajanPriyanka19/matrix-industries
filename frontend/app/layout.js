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
  title: {
    default: "Matrix Industries | Engineering & Industrial Solutions",
    template: "%s | Matrix Industries",
  },

  description:
    "Matrix Industries delivers innovative engineering, industrial automation, manufacturing, and consulting solutions for businesses worldwide.",

  keywords: [
    "Engineering",
    "Industrial Solutions",
    "Manufacturing",
    "Industrial Automation",
    "Engineering Company",
    "Industrial Consulting",
    "Matrix Industries",
    "Factory Solutions",
    "Mechanical Engineering",
    "Industrial Services",
  ],

  authors: [
    {
      name: "Matrix Industries",
    },
  ],

  creator: "Matrix Industries",

  publisher: "Matrix Industries",

  metadataBase: new URL("https://matrix-industries.vercel.app"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Matrix Industries",
    description:
      "Engineering, Manufacturing & Industrial Solutions.",

    url: "https://matrix-industries.vercel.app",

    siteName: "Matrix Industries",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Matrix Industries",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Matrix Industries",

    description:
      "Engineering, Manufacturing & Industrial Solutions.",

    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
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
