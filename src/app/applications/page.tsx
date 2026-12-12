import { ApplicationsManager } from "@/components/applications/applications-manager";
import { Sidebar } from "@/components/dashboard/sidebar";

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <Sidebar />
      <ApplicationsManager />
    </div>
  );
}
