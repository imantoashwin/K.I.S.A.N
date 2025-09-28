
"use client"

import { MainHeader } from "@/components/main-header";
import { ChatbotClient } from "@/components/chatbot-client";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";

export default function ChatbotPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex h-dvh flex-col">
      <MainHeader title={t["Chatbot"]} />
      <ChatbotClient />
    </div>
  );
}
