import type { Metadata } from "next";
import { ApplicationsManager } from "@/components/applications/applications-manager";
import { Sidebar } from "@/components/dashboard/sidebar";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Search, filter, and manage your JobTrack job applications.",
};

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <ApplicationsManager />
    </div>
  );
}
