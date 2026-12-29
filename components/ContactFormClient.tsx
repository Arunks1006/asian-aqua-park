"use client";

import { useState } from "react";
import { MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const INQUIRY_TYPES = [
  "Domestic RO Purifier",
  "Kent RO Models",
  "Commercial RO (25–100 LPH)",
  "Kelvin SS Water Dispenser",
  "Water Softener / Media Filter",
  "Industrial RO Plant (100–20,000 LPH)",
  "Heat Pump (Racold / A.O. Smith)",
  "Kangen Water® Demo",
  "ETP / STP Wastewater Plant",
  "RO Spares / Repair / AMC Service",
];

const BRANCH_OPTIONS = [
  { value: "Tirupur Head Office", label: "Tirupur (Head Office)" },
  { value: "Coimbatore Branch Office", label: "Coimbatore (Gandhipuram Branch)" },
];

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState(BRANCH_OPTIONS[0].value);
  const [topic, setTopic] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `Hello Asian Aqua Park!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred Branch: ${office}`,
      `Requirement: ${topic}`,
      message ? `Details: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  return (
    <div className="card-aqua p-6 sm:p-8 bg-white">
      {sent ? (
        <div className="py-12 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold text-[#16343b]">
            Inquiry Ready on WhatsApp
          </h3>
          <p className="text-sm text-[#4a636a] max-w-md mx-auto">
            Thank you, <strong className="text-[#16343b]">{name}</strong>. Send the pre-filled message in WhatsApp to connect directly with our {office} team, or call{" "}
            <a href={COMPANY.phoneHref} className="font-semibold text-[#007c8c] underline">
              {COMPANY.phone}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setName("");
              setPhone("");
              setMessage("");
            }}
            className="btn-aqua rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm font-semibold text-[#007c8c]">
            Consultation &amp; Water Testing
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#16343b]">
            Send Your Requirement
          </h2>
          <p className="mt-1.5 text-sm text-[#4a636a]">
            Tell us about your home purifier, softener, heat pump, Kangen Water® demo, or plant capacity requirement.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  id="contact-phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Product / Service
                </label>
                <Select value={topic} onValueChange={setTopic}>
                  <SelectTrigger aria-label="Product or Service">
                    <SelectValue placeholder="Select product or service" />
                  </SelectTrigger>
                  <SelectContent>
                    {INQUIRY_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Nearest Branch
                </label>
                <Select value={office} onValueChange={setOffice}>
                  <SelectTrigger aria-label="Nearest Branch">
                    <SelectValue placeholder="Select nearest branch" />
                  </SelectTrigger>
                  <SelectContent>
                    {BRANCH_OPTIONS.map((b) => (
                      <SelectItem key={b.value} value={b.value}>
                        {b.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                Requirement Details
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Water source (borewell/corporation), daily capacity needed, or service request..."
                className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="btn-aqua flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Submit via WhatsApp
              </button>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#bfdcdf] hover:border-[#007c8c] bg-white px-6 py-3 text-sm font-semibold text-[#16343b] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#007c8c]" />
                Call {COMPANY.phone}
              </a>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
