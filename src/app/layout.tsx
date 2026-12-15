import type { Metadata } from "next";
import { ApplicationsProvider } from "@/components/applications/application-state-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobTrack",
  description:
    "Track job applications, important dates, and follow-up actions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ApplicationsProvider>{children}</ApplicationsProvider>
      </body>
    </html>
  );
}
