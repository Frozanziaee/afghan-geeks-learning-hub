import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Afghan Geeks Learning Hub",
  description: "A multi-page learning platform built with Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="container">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}