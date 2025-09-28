
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe, Leaf } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";

const phoneRegex = new RegExp(
  /^[6-9]\d{9}$/
);

const FormSchema = z.object({
  phone: z.string().regex(phoneRegex, "Invalid 10-digit Indian phone number"),
});

export default function LoginPage() {
  const router = useRouter();
  const { language, setLanguage, availableLanguages } = useLanguage();
  const t = translations[language];

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      phone: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const fullPhoneNumber = `+91${data.phone}`;
    router.push(`/verify?phone=${encodeURIComponent(fullPhoneNumber)}`);
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center p-4">
       <div className="absolute top-4 right-4 flex items-center gap-2">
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
      </div>
      <main className="w-full max-w-md">
        <Card className="w-full max-w-sm mx-auto shadow-lg bg-black/20 text-white border-black/20 backdrop-blur-lg">
            <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/20 p-3 border border-primary/30">
                <Leaf className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-4xl font-bold">KISAN</CardTitle>
            <CardDescription className="text-white/80">
                {t["Your smart farming companion. Enter your phone number to continue."]}
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t["Phone Number"]}</FormLabel>
                        <FormControl>
                        <div className="flex items-center gap-2">
                            <div className="flex h-12 items-center rounded-md border border-input bg-background px-3">
                            <span>+91</span>
                            </div>
                            <Input
                            placeholder="98765 43210"
                            {...field}
                            type="tel"
                            className="h-12 text-base"
                            maxLength={10}
                            />
                        </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full h-12 text-base font-semibold">
                    {t["Send OTP"]}
                </Button>
                </form>
            </Form>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
