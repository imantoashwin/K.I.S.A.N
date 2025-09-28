

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe, ShieldCheck } from "lucide-react";
import React from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";

const FormSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

export default function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone");
  const { language, setLanguage, availableLanguages } = useLanguage();
  const t = translations[language];

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    router.push("/home");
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
            <DropdownMenuContent>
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
                <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">{t["Enter Verification Code"]}</CardTitle>
            <CardDescription className="text-white/80">
                {t["We've sent a 6-digit code to"]} <br />
                <span className="font-semibold text-foreground">{phone}</span>
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="pin"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t["One-Time Password"]}</FormLabel>
                        <FormControl>
                        <InputOTP maxLength={6} {...field} containerClassName="justify-center">
                                 <InputOTPSlot index={0} className="bg-background border-input" />
                                 <InputOTPSlot index={1} className="bg-background border-input" />
                                 <InputOTPSlot index={2} className="bg-background border-input" />
                                 <InputOTPSlot index={3} className="bg-background border-input" />
                                 <InputOTPSlot index={4} className="bg-background border-input" />
                                 <InputOTPSlot index={5} className="bg-background border-input" />
                        </InputOTP>
                        </FormControl>
                        <FormDescription>
                        {t["Please enter the code sent to your phone."]}
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <Button type="submit" className="w-full h-12 text-base font-semibold">
                    {t["Verify"]}
                </Button>
                </form>
            </Form>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
