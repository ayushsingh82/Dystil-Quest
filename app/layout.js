import { DM_Sans, Fraunces } from "next/font/google";
import Loader from "../components/Loader";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--body" });
const display = Fraunces({ subsets: ["latin"], variable: "--display" });

export const metadata = { title: "Dystil Quest", description: "Learn how Dystil works by playing." };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
