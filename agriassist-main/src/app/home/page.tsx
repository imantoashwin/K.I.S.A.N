

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { Bot, ChevronRight, Globe, LogOut, Newspaper, ScanSearch, BookText } from "lucide-react";
import Link from "next/link";
import { translations } from "@/lib/i18n";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function HomePage() {
  const { language, setLanguage, availableLanguages } = useLanguage();
  const t = translations[language];

  const features = [
    {
      href: "/chatbot",
      icon: Bot,
      label: "Chatbot",
      description: "Ask me anything about farming",
      color: "text-blue-400",
      bgColor: "bg-blue-900/30",
    },
    {
      href: "/detect",
      icon: ScanSearch,
      label: "Pest/Disease Detection",
      description: "Scan your plants for issues",
      color: "text-green-400",
      bgColor: "bg-green-900/30",
    },
    {
      href: "/news",
      icon: Newspaper,
      label: "News & Market Trends",
      description: "Stay updated with the latest info",
      color: "text-amber-400",
      bgColor: "bg-amber-900/30",
    },
    {
      href: "/schemes",
      icon: BookText,
      label: "Government Schemes",
      description: "Find support and grant information",
      color: "text-purple-400",
      bgColor: "bg-purple-900/30",
    },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="w-full flex items-center justify-between py-4 px-4 sm:px-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {t["KISAN"]}
          </h1>
          <p className="text-muted-foreground">{t["Welcome back, farmer!"]}</p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t["Language"]}>
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.entries(availableLanguages).map(([code, name]) => (
                <DropdownMenuItem key={code} onSelect={() => setLanguage(code as any)}>
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/" passHref>
            <Button variant="ghost" size="icon" aria-label={t["Logout"]}>
              <LogOut className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-4">
          {features.map((feature) => (
            <Link
              href={feature.href}
              key={feature.href}
              className="block group"
            >
              <Card className="bg-black/20 text-white border-black/20 backdrop-blur-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="flex items-center gap-4 p-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg ${feature.bgColor} border`}
                  >
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-bold text-lg text-foreground">
                      {t[feature.label as keyof typeof t]  || feature.label}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {t[feature.description as keyof typeof t] || feature.description}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
