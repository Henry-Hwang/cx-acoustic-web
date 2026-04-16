import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Acoustic Web | Audio Intelligence Showcase",
  description:
    "Premium showcase site for audio intelligence, enhancement pipelines, and production-ready DSP solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-shell text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}
