

"use client";

import { DetectClient } from "@/components/detect-client";
import { MainHeader } from "@/components/main-header";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";

export default function DetectPage() {
    const { language } = useLanguage();
    const t = translations[language];
    return (
        <div className="flex h-dvh flex-col">
            <MainHeader title={t["Pest/Disease Detection"]} />
            <DetectClient />
        </div>
    );
}
