import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Wares — RevOps & HubSpot CRM Apprentice",
  description: "Revenue Operations, HubSpot CRM, automation and analytics, backed by a full-stack background. Based in Dhaka, open to work worldwide.",
  openGraph: { title: "Abdul Wares — RevOps & HubSpot CRM", description: "CRM systems, automation and analytics that help revenue teams scale.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
