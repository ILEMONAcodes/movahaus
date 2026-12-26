import { Anton, Montserrat } from "next/font/google";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-mont",
});

export const metadata = {
  title: "Mova Haus | Pilates Studio in Jahi, Abuja",
  description:
    "Mova Haus is a modern Pilates studio in Wabp Plaza, Jahi, Abuja. Reformer, mat, yoga and classes for mothers — plus a matcha café. Move, stretch, feel better.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${montserrat.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <div className="sticky-bar">
          <div>
            <small>New here?</small>
            <b>Try Discova Mova</b>
          </div>
          <Link href="/book" className="btn">Book now →</Link>
        </div>
      </body>
    </html>
  );
}
