

"use client";

import { ArrowLeft, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";

type MainHeaderProps = {
  title: string;
};

export function MainHeader({ title }: MainHeaderProps) {
  const router = useRouter();
  const { language, setLanguage, availableLanguages } = useLanguage();
  const t = translations[language];

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-sm">
      <Button variant="ghost" size="icon" className="rounded-full" onClick={() => router.back()}>
        <ArrowLeft />
      </Button>
      <h1 className="flex-1 text-xl font-bold">
        {title}
      </h1>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label={t["Language"]} className="rounded-full">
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
    </header>
  );
}
