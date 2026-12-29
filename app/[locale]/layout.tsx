import { Inter } from "next/font/google";
import "@/scss/index.scss";
import type { Metadata, Viewport } from "next";

import Providers from "@/app/[locale]/providers";
import Header from "@/app/[locale]/common/header";
import NavLinks from "@/app/[locale]/common/nav-links";
import Footer from "@/app/[locale]/common/footer";
import TrackingManager from "./common/tracking-manager";
import TopBar from "./common/topbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suzukifatehjang.com"),
  title: {
    default: "Suzuki Fatehjang Motors | Suzuki Dealership in Pakistan",
    template: "%s",
  },
  description: "Explore Suzuki cars, vehicle booking, financing and after-sales support at Suzuki Fatehjang Motors. Get helpful car buying and maintenance guides.",
  openGraph: {
    type: "website",
    siteName: "Suzuki Fatehjang Motors",
    title: "Suzuki Fatehjang Motors",
    description: "Suzuki vehicle information, booking and after-sales support.",
    url: "https://www.suzukifatehjang.com",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Providers>
          <TrackingManager />
          <TopBar />
          <Header><NavLinks /></Header>
          <main style={{ paddingTop: "110px" }}>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
