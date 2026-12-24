import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--serif" });
const sans = Jost({ subsets: ["latin"], variable: "--sans" });

export const metadata = {
  title: "For Dimple Soni | Copper Art × Mutant",
  description: "A private proposal",
  robots: { index: false, follow: false },
};
export const viewport = { width: "device-width", initialScale: 1 };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
