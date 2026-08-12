"use client";

import { useState } from "react";

const WHATSAPP_URL = "https://wa.me/2349048634020";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* MENU BUTTON */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-pink-100 bg-white text-2xl text-[#e62963] shadow-sm"
      >
        {open ? "✕" : "☰"}
      </button>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute left-0 right-0 top-full border-b border-pink-100 bg-white px-5 py-5 shadow-xl">
          <nav className="flex flex-col gap-2">
            <a
              href="#home"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              Home
            </a>

            <a
              href="#products"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              Products
            </a>

            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              About
            </a>

            <a
              href="#ceo"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              CEO
            </a>

            <a
              href="#academy"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              Baking Academy
            </a>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold hover:bg-pink-50"
            >
              Contact
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#e62963] px-5 py-3 text-center font-bold text-white hover:bg-[#c91e53]"
            >
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}