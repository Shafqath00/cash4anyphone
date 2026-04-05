"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Calendar, Package } from "lucide-react";
import type { Lead } from "./page";

const conditionColors: Record<string, string> = {
  excellent: "bg-green-50 text-green-700",
  good: "bg-yellow-50 text-yellow-700",
  faulty: "bg-red-50 text-red-600",
};

const statusColors: Record<string, string> = {
  new: "bg-blue-50 text-blue-700",
  contacted: "bg-purple-50 text-purple-700",
  completed: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-gray-100 text-gray-500",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LeadsTable({ initialLeads }: { initialLeads: Lead[] }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = initialLeads.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      l.customer.fullName.toLowerCase().includes(q) ||
      l.customer.email.toLowerCase().includes(q) ||
      l.device.toLowerCase().includes(q) ||
      l.id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Leads</h1>
          <p className="text-sm text-gray-400 mt-0.5">{initialLeads.length} total submissions</p>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leads…"
          className="px-3.5 py-2 border border-gray-200 rounded-xl text-sm w-56 focus:outline-none focus:ring-2 focus:ring-emerald-300"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 text-sm">
          {initialLeads.length === 0
            ? "No leads yet — they'll appear here when customers submit requests."
            : "No leads match your search."}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <div key={lead.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
              {/* Summary row */}
              <button
                onClick={() => setExpanded(expanded === lead.id ? null : lead.id)}
                className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900 text-sm">{lead.customer.fullName}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${statusColors[lead.status] || statusColors.new}`}>
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">
                    {lead.device} · {lead.variant}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-sm shrink-0">
                  <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${conditionColors[lead.condition] || "bg-gray-100 text-gray-600"}`}>
                    {lead.condition}
                  </span>
                  <span className="font-bold text-emerald-600">£{lead.quotedPrice}</span>
                  <span className="text-xs text-gray-400">{formatDate(lead.timestamp)}</span>
                </div>
              </button>

              {/* Expanded detail */}
              {expanded === lead.id && (
                <div className="border-t border-gray-100 px-5 py-4 grid grid-cols-2 gap-6 bg-gray-50">
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                      <a href={`mailto:${lead.customer.email}`} className="hover:text-emerald-600 transition-colors">
                        {lead.customer.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                      <a href={`tel:${lead.customer.phone}`} className="hover:text-emerald-600 transition-colors">
                        {lead.customer.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      {lead.customer.postcode}
                    </div>
                    {lead.message && (
                      <div className="flex items-start gap-2 text-sm text-gray-700">
                        <MessageSquare className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <p className="text-gray-600">{lead.message}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Package className="w-4 h-4 text-gray-400 shrink-0" />
                      {lead.device} · {lead.variant} · {lead.condition}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                      {formatDate(lead.timestamp)}
                    </div>
                    <div className="text-xs text-gray-400 font-mono">{lead.id}</div>
                    <div className="text-2xl font-extrabold text-emerald-600">£{lead.quotedPrice}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
