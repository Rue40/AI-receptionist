import { useEffect, useState } from "react";
import { getLeads } from "../../../services/";


export default function LeadListSection() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeads() {
      try {
        const data = await getLeads();

        if (data && Array.isArray(data.leads)) {
          console.log("✅ Leads data received:", data.leads);
          setLeads(data.leads);
        } else {
          console.warn("⚠️ No leads found or invalid format", data);
          setLeads([]);
        }
      } catch (error) {
        console.error("❌ Error fetching leads:", error);
        setLeads([]);
      } finally {
        setLoading(false);
      }
    }

    fetchLeads();
  }, []);

  if (loading) return <p>Loading leads...</p>;
  if (!leads.length) return <p>No leads yet.</p>;

  return (
    <section className="p-6 bg-gray-50 rounded-xl shadow-sm">
      <h2 className="text-2xl font-semibold mb-4">Recent Leads</h2>
      <ul className="space-y-3">
        {leads.map((lead) => (
          <li key={lead.id} className="p-3 bg-white rounded-md shadow">
            <p className="font-medium">{lead.name}</p>
            <p className="text-sm text-gray-500">{lead.email}</p>
            <p className="text-gray-600">{lead.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
