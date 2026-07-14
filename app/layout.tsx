import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "HyperTron Logistics Pvt. Ltd. | Logistics Operations Platform",
  description:
    "Enterprise logistics, fleet, shipment, warehouse, driver, GPS tracking, billing and payment management platform for HyperTron Logistics Pvt. Ltd.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "HyperTron Logistics Pvt. Ltd. | Logistics Operations Platform",
    description:
      "Enterprise logistics, fleet, shipment, warehouse, driver, GPS tracking, billing and payment management platform for HyperTron Logistics Pvt. Ltd.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563EB",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
