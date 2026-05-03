import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Suspension Alerter — Multi-cloud Early Warning System",
  description: "Monitor billing, usage patterns, and policy changes across AWS, GCP, and Azure to predict and prevent account suspensions before they happen."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ca10d9de-67db-41a4-b3a2-5317a05af862"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
