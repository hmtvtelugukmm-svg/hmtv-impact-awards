
import "./globals.css";
import { Bodoni_Moda, DM_Sans } from "next/font/google";

const headingFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://hmtvimpactawardskhammam.com";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: "HMTV Impact Awards 2027",

  description:
    "Honouring Excellence | Inspiring Impact",

  openGraph: {
    title: "HMTV Impact Awards 2027",
    description:
      "Honouring Excellence | Inspiring Impact",
    url: siteUrl,
    siteName: "HMTV Impact Awards 2027",
    images: [
      {
        url: "/impact-award-trophy.png",
        width: 1200,
        height: 630,
        alt: "HMTV Impact Awards 2027 Trophy",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HMTV Impact Awards 2027",
    description:
      "Honouring Excellence | Inspiring Impact",
    images: ["/impact-award-trophy.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
