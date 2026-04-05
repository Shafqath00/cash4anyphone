import { readLeads } from "@/lib/adminData";
import LeadsTable from "./LeadsTable";

export default async function LeadsPage() {
  const leads = await readLeads();
  const sorted = [...leads].reverse();
  return <LeadsTable initialLeads={sorted as Lead[]} />;
}

// Type exported for use in LeadsTable
export interface Lead {
  id: string;
  timestamp: string;
  device: string;
  variant: string;
  condition: string;
  quotedPrice: number;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    postcode: string;
  };
  message: string;
  status: string;
}
