import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MIGO | Anas Ansari",
    template: "%s | MIGO",
  },
  description:
    "Anas Ansari is a product designer based in Lahore, Pakistan.",
  openGraph: {
    title: "MIGO | Anas Ansari",
    description:
      "Anas Ansari is a product designer based in Lahore, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
