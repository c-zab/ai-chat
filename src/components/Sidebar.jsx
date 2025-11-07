"use client";

import { useState } from "react";
import { company, products, clients, inquiries } from "../lib/mockData";

const tabs = ["Overview", "Products", "Clients", "Inquiries"];

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="h-full flex flex-col">
      <nav className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
              activeTab === tab
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {activeTab === "Overview" && <Overview />}
        {activeTab === "Products" && <Products />}
        {activeTab === "Clients" && <Clients />}
        {activeTab === "Inquiries" && <Inquiries />}
      </div>
    </div>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">{company.name}</h2>
        <p className="text-sm text-slate-600 mt-1">{company.tagline}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
            Locations
          </h3>
          <div className="space-y-2">
            {company.locations.map((location) => (
              <div key={location} className="text-sm text-slate-700">
                {location}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
            Certifications
          </h3>
          <div className="space-y-2">
            {company.certifications.map((cert) => (
              <div key={cert} className="text-sm text-slate-700">
                {cert}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
            Main Ports
          </h3>
          <div className="space-y-2">
            {company.mainPorts.map((port) => (
              <div key={port} className="text-sm text-slate-700">
                {port}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">Key Products</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
            <tr>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Origin</th>
              <th className="px-3 py-2">Grade</th>
              <th className="px-3 py-2">MOQ</th>
              <th className="px-3 py-2">Price USD/MT</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-medium text-slate-900">{product.name}</td>
                <td className="px-3 py-2">{product.origin}</td>
                <td className="px-3 py-2">{product.grade}</td>
                <td className="px-3 py-2">{product.moqMt} MT</td>
                <td className="px-3 py-2">
                  {`$${product.priceRangeUsdMt[0]} - $${product.priceRangeUsdMt[1]}`}
                </td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      product.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Clients() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">Strategic Clients</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs">
            <tr>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Country</th>
              <th className="px-3 py-2">Segment</th>
              <th className="px-3 py-2">Main Ports</th>
              <th className="px-3 py-2">Key Products</th>
              <th className="px-3 py-2">Avg Volume</th>
              <th className="px-3 py-2">Payment Terms</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.map((client) => (
              <tr key={client.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-medium text-slate-900">{client.name}</td>
                <td className="px-3 py-2">{client.country}</td>
                <td className="px-3 py-2">{client.segment}</td>
                <td className="px-3 py-2 text-slate-600">
                  {client.mainPorts.join(", ")}
                </td>
                <td className="px-3 py-2 text-slate-600">
                  {client.mainProducts.join(", ")}
                </td>
                <td className="px-3 py-2">{client.avgAnnualVolumeMt} MT</td>
                <td className="px-3 py-2">{client.paymentTerms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Inquiries() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">Active Inquiries</h2>
      <ul className="space-y-3">
        {inquiries.map((inquiry) => (
          <li
            key={inquiry.id}
            className="rounded-xl border border-slate-200 p-4 shadow-sm bg-slate-50"
          >
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="font-semibold text-slate-900">{inquiry.id}</span>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                {inquiry.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700">
              {inquiry.client} — {inquiry.product}
            </p>
            <p className="text-sm text-slate-600">
              {inquiry.volumeMt} MT · {inquiry.incoterm}
            </p>
            <p className="mt-2 text-xs text-slate-500">{inquiry.notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

