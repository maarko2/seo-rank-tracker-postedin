import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "../components/SideBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rank Tracker - Postedin",
  description: "Desafio Tecnico para Postedin - Marco Burgos",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen flex">
          <SideBar />
          <main className="flex-1 p-4 md:p-8 max-w-[1600px] mx-auto w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
