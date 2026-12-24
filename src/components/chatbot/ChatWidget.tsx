
"use client";

import { useState } from "react";
import { Headset } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/i18n";

type Destination = {
  id: number;
  name: string;
  country: string;
  description: string;
  circuit: string;
};

type Package = {
  id: number;
  name: string;
  duration_days: number;
  price_per_person: string;
  description: string | null;
};

type Message = {
  role: "user" | "assistant";
  text: string;
  destinations?: Destination[];
  packages?: Package[];
};

const translations: Record<Locale, {
  title: string;
  subtitle: string;
  greeting: string;
  placeholder: string;
  send: string;
  loading: string;
  noResults: string;
  error: string;
}> = {
  en: {
    title: "Impelisa Assistant",
    subtitle: "Your travel companion",
    greeting: "Hello! Welcome to Impelisa Travel & Tour. How can I help you plan your next adventure?",
    placeholder: "Type your message...",
    send: "Send",
    loading: "Searching our travel information...",
    noResults: "I couldn't find a matching destination or package. Please try another search or contact our team.",
    error: "Sorry, something went wrong. Please try again.",
  },
  sw: {
    title: "Msaidizi wa Impelisa",
    subtitle: "Mwenza wako wa safari",
    greeting: "Habari! Karibu Impelisa Travel & Tour. Naweza kukusaidiaje kupanga safari yako ijayo?",
    placeholder: "Andika ujumbe wako...",
    send: "Tuma",
    loading: "Natafuta taarifa za safari...",
    noResults: "Sijapata eneo au kifurushi kinacholingana. Jaribu kutafuta tena au wasiliana na timu yetu.",
    error: "Samahani, hitilafu imetokea. Tafadhali jaribu tena.",
  },
  fr: {
    title: "Assistant Impelisa",
    subtitle: "Votre compagnon de voyage",
    greeting: "Bonjour ! Bienvenue chez Impelisa Travel & Tour. Comment puis-je vous aider à organiser votre prochain voyage ?",
    placeholder: "Écrivez votre message...",
    send: "Envoyer",
    loading: "Recherche des informations de voyage...",
    noResults: "Aucune destination ou formule correspondante trouvée. Essayez une autre recherche ou contactez notre équipe.",
    error: "Une erreur s'est produite. Veuillez réessayer.",
  },
  zh: {
    title: "Impelisa 智能助手",
    subtitle: "您的旅行伙伴",
    greeting: "您好！欢迎来到 Impelisa Travel & Tour。我可以如何帮助您规划下一次旅行？",
    placeholder: "输入您的消息...",
    send: "发送",
    loading: "正在搜索旅游信息...",
    noResults: "没有找到匹配的目的地或旅游套餐。请尝试其他搜索或联系我们的团队。",
    error: "抱歉，发生错误。请重试。",
  },
};

export default function ChatWidget() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const content = translations[locale];

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Search failed");
      }

      const destinations: Destination[] = data.destinations ?? [];
      const packages: Package[] = data.packages ?? [];

      const hasResults =
        destinations.length > 0 || packages.length > 0;

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: hasResults ? "Here is what I found in our travel database:" : content.noResults,
          destinations,
          packages,
        },
      ]);
    } catch (error) {
      console.error("[CHAT WIDGET]", error);

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: content.error },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">
      {isOpen && (
        <div className="mb-4 flex h-[520px] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-[#c9a44c]/40 bg-white shadow-2xl">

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
              className="rounded-lg px-3 py-1 text-xl hover:bg-white/10"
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
              onChange={(event) => setLocale(event.target.value as Locale)}
              className="rounded-md border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700"
            >
              <option value="en">English</option>
              <option value="sw">Kiswahili</option>
              <option value="fr">Français</option>
              <option value="zh">中文</option>
            </select>
          </div>

          {/* Conversation */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-white p-4">

            <div className="max-w-[90%] self-start rounded-2xl rounded-tl-sm border border-[#e6d8b5] bg-white p-3 text-sm text-gray-800 shadow-sm">
              {content.greeting}
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[95%] rounded-2xl p-3 text-sm shadow-sm ${
                  message.role === "user"
                   ? "self-end bg-[#c9a44c] "
                   : "self-start border border-[#e6d8b5]  text-[#333333]"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.text}</p>

                {message.destinations?.map((destination) => (
                  <div key={destination.id} className="mt-3 rounded-lg bg-[#faf9f6] p-3 text-gray-800">
                    <p className="font-semibold text-[#9b7629]">
                      {destination.name}
                    </p>
                    <p className="mt-1 text-xs">{destination.country} · {destination.circuit}</p>
                    <p className="mt-2 text-xs leading-relaxed">
                      {destination.description}
                    </p>
                  </div>
                ))}

                {message.packages?.map((item) => (
                  <div key={item.id} className="mt-3 rounded-lg bg-[#faf9f6] p-3 text-gray-800">
                    <p className="font-semibold text-[#9b7629]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs">
                      Duration: {item.duration_days} days
                    </p>
                    <p className="mt-1 text-xs">
                      Price per person: {item.price_per_person}
                    </p>
                    {item.description && (
                      <p className="mt-2 text-xs">{item.description}</p>
                    )}
                    <p className="mt-2 text-[11px] text-gray-500">
                      Price shown as stored in our database. Please contact our team to confirm current pricing and availability.
                    </p>
                  </div>
                ))}
              </div>
            ))}

            {loading && (
              <div className="self-start rounded-xl bg-white p-3 text-xs text-gray-500 shadow-sm">
                {content.loading}
              </div>
            )}
          </div>

          {/* Message input */}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={content.placeholder}
              maxLength={500}
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#c9a44c]"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={content.send}
              className="rounded-full bg-[#c9a44c] px-4 text-white disabled:opacity-50"
            >
              ➤
            </button>
          </form>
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
