
"use client";

import { handleChatbotAssistance } from "@/app/actions";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import { translations } from "@/lib/i18n";
import { Loader2, LocateFixed, Send, Sparkles, User } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const initialState: {
    response: string | null;
    error: string | null;
    query?: string;
    responseId?: string;
 } = {
  response: null,
  error: null,
};

function SubmitButton({ pending, hasText }: { pending: boolean; hasText: boolean }) {
    if (!hasText) return null;
    return (
      <Button type="submit" size="icon" aria-label="Send message" disabled={pending} className="rounded-full flex-shrink-0 w-10 h-10 bg-primary/20 text-primary-foreground hover:bg-primary/30">
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
      </Button>
    );
}

export function ChatbotClient() {
  const { language } = useLanguage();
  const t = translations[language];
  const [state, formAction, isPending] = useActionState(handleChatbotAssistance, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const { toast } = useToast();
  
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);

  const handleFormAction = (formData: FormData) => {
    const query = formData.get("query") as string;
    if (query) {
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'user', content: query }]);
      formAction(formData);
      setInputValue("");
    }
  }

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (state.response && state.responseId && state.responseId !== lastMessage?.id) {
      setMessages(prev => [...prev, {id: state.responseId!, role: 'assistant', content: state.response!}]);
    } else if (state.error && !isPending && state.query === lastMessage?.content) {
        toast({
            variant: "destructive",
            title: "Error",
            description: state.error,
        });
        setMessages(prev => prev.slice(0, -1));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, isPending]);

  const handleLocationClick = () => {
    if (location) {
        setLocation(null);
        toast({ title: "Location Removed", description: "Your location will no longer be used." });
        return;
    }

    if (!navigator.geolocation) {
        toast({variant: "destructive", title: "Location Error", description: "Geolocation is not supported by your browser."});
        return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        toast({ title: "Location Set", description: "Your location will be used for this chat session." });
      },
      () => {
        toast({variant: "destructive", title: "Location Error", description: "Please enable location services in your browser settings."});
      }
    );
  };

  return (
    <div className="flex-1 flex flex-col relative bg-black/20 backdrop-blur-lg">
      <ScrollArea className="flex-1">
        <div className="space-y-8 p-4 md:p-6 max-w-3xl mx-auto w-full pb-24">
         {messages.length === 0 && !isPending && (
            <div className="flex flex-col items-center justify-center h-full text-center py-16 animate-in fade-in duration-500">
                <div className="p-4 bg-primary/20 rounded-full mb-4">
                    <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">Hello, how can I help?</h1>
                <p className="text-muted-foreground mt-2">I can answer questions about crops, soil, weather, and more.</p>
            </div>
         )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-4 animate-in fade-in duration-500`}
            >
              {message.role === 'assistant' ? (
                <Avatar className="h-8 w-8 border-2 border-primary/50">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
              ) : (
                <Avatar className="h-8 w-8 border">
                    <AvatarFallback>
                        <User className="h-5 w-5" />
                    </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`flex-1 prose prose-sm max-w-full prose-p:my-0 ${
                  message.role === 'user'
                    ? 'font-semibold'
                    : 'prose-headings:mt-4 prose-headings:mb-2'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {isPending && (
             <div className="flex items-start gap-4">
                <Avatar className="h-8 w-8 border-2 border-primary/50">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Sparkles className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pt-1.5">
                    <div className="h-4 w-1 bg-primary animate-caret-blink" />
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-transparent">
        <div className="max-w-3xl mx-auto">
            <form
            ref={formRef}
            action={handleFormAction}
            className="flex items-center gap-2 rounded-full bg-muted p-2 shadow-lg border"
            >
            <input type="hidden" name="language" value={language} />
            {location && (
                <>
                <input type="hidden" name="latitude" value={location.latitude} />
                <input type="hidden" name="longitude" value={location.longitude} />
                </>
            )}

            <Button type="button" size="icon" variant={location ? "default" : "ghost"} className="h-8 w-8 rounded-full flex-shrink-0" aria-label="Use my location" onClick={handleLocationClick} disabled={isPending}>
                <LocateFixed className="h-5 w-5" />
            </Button>
            
            <Input
                name="query"
                placeholder={t["Ask about crops, soil, weather..."]}
                className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto pl-2"
                autoComplete="off"
                required
                disabled={isPending}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            
            <SubmitButton pending={isPending} hasText={!!inputValue.trim()} />
            </form>
        </div>
      </div>
    </div>
  );
}
