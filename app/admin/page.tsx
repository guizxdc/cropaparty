import { getEventConfig } from "@/lib/eventConfig";
import AdminEventForm from "@/components/AdminEventForm";

export default function AdminPage() {
  const config = getEventConfig();
  return <AdminEventForm initialConfig={config} />;
}
