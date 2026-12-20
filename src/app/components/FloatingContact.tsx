"use client";

import { Send, MessageCircle } from "lucide-react";

const TELEGRAM_URL = "https://t.me/mahde3k39";
const WHATSAPP_URL = "https://wa.me/8801349679254";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-3 z-[60] flex flex-col gap-3 sm:bottom-6 sm:right-5">
      {/* Telegram */}
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on Telegram"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-110 hover:shadow-blue-500/50 sm:h-12 sm:w-12"
      >
        <Send size={21} />

        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-white/10 bg-gray-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100">
          Telegram Support
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 sm:h-12 sm:w-12"
      >
        <MessageCircle size={22} />

        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg border border-white/10 bg-gray-900 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100">
          WhatsApp Support
        </span>
      </a>
    </div>
  );
}