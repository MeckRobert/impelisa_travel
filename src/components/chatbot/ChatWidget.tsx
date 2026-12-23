
"use client";

import { useState } from "react";
import { Headset } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/i18n";

const translations: Record<
  Locale,
  { title: string; subtitle: string; greeting: string; placeholder: string; setup: string }
> = {
  en: {
    title: "Impelisa Assistant",
    subtitle: "Your travel companion",
    greeting:
      "Hello! Welcome to Impelisa Travel & Tour. I'm your virtual travel assistant. How can I help you plan your next adventure?",
    placeholder: "Type your message...",
    setup: "Our AI assistant is being configured. Please contact our team for assistance.",
  },
  sw: {
    title: "Msaidizi wa Impelisa",
    subtitle: "Mwenza wako wa safari",
    greeting:
      "Habari! Karibu Impelisa Travel & Tour. Mimi ni msaidizi wako wa safari. Naweza kukusaidiaje kupanga safari yako ijayo?",
    placeholder: "Andika ujumbe wako...",
    setup: "Msaidizi wetu wa AI anaandaliwa. Tafadhali wasiliana na timu yetu kwa msaada.",
  },
  fr: {
    title: "Assistant Impelisa",
    subtitle: "Votre compagnon de voyage",
    greeting:
      "Bonjour ! Bienvenue chez Impelisa Travel & Tour. Je suis votre assistant de voyage virtuel. Comment puis-je vous aider à organiser votre prochaine aventure ?",
    placeholder: "Écrivez votre message...",
    setup: "Notre assistant IA est en cours de configuration. Veuillez contacter notre équipe.",
  },
  zh: {
    title: "Impelisa 智能助手",
    subtitle: "您的旅行伙伴",
    greeting:
      "您好！欢迎来到 Impelisa Travel & Tour。我是您的虚拟旅行助手。请问我可以如何帮助您规划下一次旅行？",
    placeholder: "输入您的消息...",
    setup: "我们的人工智能助手正在配置中。如需帮助，请联系我们的团队。",
  },
};

export default function ChatWidget() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const content = translations[locale];

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[min(360px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-[#c9a44c]/40 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#151515] p-4 text-white">
            <div>
              <h3 className="font-semibold text-[#d6b45c]">
                {content.title}
              </h3>
              <p className="text-xs text-gray-300">
                {content.subtitle}
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-3 py-1 text-xl text-white hover:bg-white/10"
            >
              ×
            </button>
          </div>

          {/* Language selector */}
          <div className="border-b border-gray-200 px-4 py-2">
            <label htmlFor="chat-language" className="sr-only">
              Chat language
            </label>
            <select
              id="chat-language"
              value={locale}
              onChange={(event) =>
                setLocale(event.target.value as Locale)
              }
              className="rounded-md border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700 outline-none"
            >
              <option value="en">English</option>
              <option value="sw">Kiswahili</option>
              <option value="fr">Français</option>
              <option value="zh">中文</option>
            </select>
          </div>

          {/* Chat area */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-[#faf9f6] p-4">
            <div className="max-w-[90%] self-start rounded-2xl rounded-tl-sm border border-[#e6d8b5] bg-white p-3 text-sm leading-relaxed text-gray-800 shadow-sm">
              {content.greeting}
            </div>

            <div className="mt-auto rounded-xl bg-[#f1ead9] p-3 text-xs leading-relaxed text-gray-700">
              {content.setup}
            </div>
          </div>

          {/* Input preview */}
          <div className="border-t border-gray-200 bg-white p-3">
            <div className="flex gap-2">
              <input
                type="text"
                disabled
                placeholder={content.placeholder}
                className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-100 px-4 py-3 text-sm outline-none"
              />
              <button
                disabled
                aria-label="Send message"
                className="rounded-full bg-[#c9a44c] px-4 text-white opacity-50"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating button */}
      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close chat assistant" : "Open chat assistant"}
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#e3c46d] bg-[#171717] text-2xl text-[#e3c46d] shadow-xl transition hover:scale-105 hover:bg-black"
        >
          {isOpen ? "×" : <Headset size={27} strokeWidth={1.8} />}
        </button>
      </div>
    </div>
  );
}
