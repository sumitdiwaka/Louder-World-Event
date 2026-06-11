import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Concierge — AI Corporate Event Planner",
  description: "Describe your corporate offsite in plain English. Get a tailored venue proposal instantly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}