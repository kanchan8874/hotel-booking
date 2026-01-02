import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { HeaderProvider } from "@/context/HeaderContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Arago Travels - B2B Portal",
  description: "Enterprise Booking Engine for Agents",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-surface-50 min-h-screen text-surface-900`}>
        <HeaderProvider>
          <Header />
          {children}
        </HeaderProvider>
      </body>
    </html>
  );
}
