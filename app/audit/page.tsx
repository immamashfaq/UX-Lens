import AuditDashboard from "@/components/AuditDashboard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audit Report — UXLens",
  description: "View detailed usability, accessibility, and visual analysis findings for the audited website.",
};

export default function AuditPage() {
  return (
    <div className="bg-bg min-h-screen">
      <AuditDashboard />
    </div>
  );
}
