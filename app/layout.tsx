import "./globals.css";
import Script from "next/script";
import AdSense from "./adsense";

export const metadata = {
  title: "Frame by Frame · Letterboxd Profile Analyzer",
  description:
    "Explore your film journal: private Letterboxd export analytics, diary calendars, rating patterns and watchlist discoveries.",
  authors: [{ name: "Melvin Varghese" }],
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111923",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <AdSense />
        <Script
          data-goatcounter="https://melvinvarghese.goatcounter.com/count"
          src="https://gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
