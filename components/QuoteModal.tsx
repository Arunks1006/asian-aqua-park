"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/data";

interface QuoteModalProps {
  open: boolean;
  productName?: string;
  onClose: () => void;
}

export function QuoteModal({ open, productName = "", onClose }: QuoteModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032a34]/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <QuoteModalBody
        key={productName || "general"}
        productName={productName}
        onClose={onClose}
      />
    </div>,
    document.body
  );
}

function QuoteModalBody({
  productName,
  onClose,
}: {
  productName: string;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Tirupur");
  const [requirement, setRequirement] = useState(
    productName || "General Water Purification Inquiry"
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello Asian Aqua Park!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Location: ${city}`,
      `Product / Service: ${requirement}`,
      notes ? `Details: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div
      className="w-full max-w-lg rounded-2xl border border-[#d9e8ea] bg-white p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quote modal"
        className="absolute right-4 top-4 rounded-full p-2 text-[#446a73] hover:bg-[#f5fafa] hover:text-[#16343b] transition-colors"
      >
        <X className="h-4 w-4" />
      </button>

      {submitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-[#16343b]">
            Ready on WhatsApp
          </h3>
          <p className="text-sm text-[#4a636a] max-w-sm mx-auto">
            Your inquiry for{" "}
            <strong className="text-[#16343b]">{requirement}</strong> has been
            prepared. You can also reach us directly at{" "}
            <a
              href={COMPANY.phoneHref}
              className="font-semibold text-[#007c8c] underline"
            >
              {COMPANY.phone}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={onClose}
            className="btn-aqua rounded-full px-6 py-2.5 text-sm font-semibold text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm font-semibold text-[#007c8c]">
            Direct Consultation
          </p>
          <h3
            id="quote-modal-title"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[#16343b]"
          >
            Request a Quote
          </h3>
          <p className="mt-1 text-sm text-[#4a636a]">
            Share your requirement and our Tirupur &amp; Coimbatore engineers will reply promptly.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="quote-requirement" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                Product or Service
              </label>
              <input
                id="quote-requirement"
                type="text"
                required
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="quote-name" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Your Name
                </label>
                <input
                  id="quote-name"
                  autoComplete="name"
                  type="text"
                  required
                  placeholder="Karthik"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
                />
              </div>
              <div>
                <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="quote-phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quote-city" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                City / Location
              </label>
              <input
                id="quote-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Tirupur, Coimbatore, Erode..."
                className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
              />
            </div>

            <div>
              <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#16343b] mb-1.5">
                Notes (Optional)
              </label>
              <textarea
                id="quote-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Borewell TDS level, LPH capacity, home or commercial..."
                className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2 text-sm text-[#16343b] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="btn-aqua flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#bfdcdf] hover:border-[#007c8c] bg-white px-5 py-2.5 text-sm font-semibold text-[#16343b] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#007c8c]" />
                {COMPANY.phone}
              </a>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
