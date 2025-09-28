

"use client";

import { handlePestDetection } from "@/app/actions";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import { translations } from "@/lib/i18n";
import { Bug, ImageUp, Loader2, Microscope, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useActionState } from "react";
import { useFormStatus } from "react-dom";

const initialState = {
  diagnosis: null,
  suggestedSolutions: null,
  error: null,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <Button type="submit" size="lg" className="w-full font-semibold" disabled={disabled || pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> {t["Analyzing..."]}
        </>
      ) : (
        <>
          <Microscope className="mr-2 h-5 w-5" /> {t["Analyze Plant"]}
        </>
      )}
    </Button>
  );
}

export function DetectClient() {
  const { language } = useLanguage();
  const t = translations[language];
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formState, formAction] = useActionState(handlePestDetection, initialState);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (formState.error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: formState.error,
      });
    }
  }, [formState, toast]);
  
  const clearPreview = () => {
    setImagePreview(null);
    formState.diagnosis = null;
    formState.suggestedSolutions = null;
    formState.error = null;
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (formRef.current) formRef.current.reset();
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        // Reset previous results
        formState.diagnosis = null;
        formState.suggestedSolutions = null;
        formState.error = null;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCardClick = () => {
    if (!imagePreview) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-black/20 backdrop-blur-lg">
      <div className="max-w-2xl mx-auto">
        <form ref={formRef} action={formAction} className="space-y-4">
          <input
            type="file"
            name="image"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <input type="hidden" name="photoDataUri" value={imagePreview || ""} />
          <input type="hidden" name="language" value={language} />

          <Card
            className="relative group flex h-64 cursor-pointer flex-col items-center justify-center border-dashed border-2 bg-muted/20 hover:bg-muted/40 transition-colors hover:border-primary/50 shadow-lg"
            onClick={handleCardClick}
          >
            <CardContent className="flex flex-col items-center justify-center text-center p-0">
              {imagePreview ? (
                <>
                  <Image
                    src={imagePreview}
                    alt="Plant preview"
                    fill
                    className="rounded-lg object-cover"
                  />
                  <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearPreview();
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                </>
              ) : (
                <>
                  <div className="p-6 flex flex-col items-center justify-center text-center text-muted-foreground">
                      <ImageUp className="h-12 w-12 text-primary" />
                      <p className="mt-2 font-semibold text-foreground">
                      {t["Tap to upload a plant photo"]}
                      </p>
                      <p className="text-xs">
                      {t["Our AI will analyze it for pests and diseases."]}
                      </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
          
          {imagePreview && !useFormStatus().pending && !formState.diagnosis && (
            <SubmitButton disabled={!imagePreview} />
          )}

          {useFormStatus().pending && (
            <div className="flex flex-col justify-center items-center p-8 space-y-4 bg-card rounded-lg shadow-lg">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="font-semibold text-center text-foreground">{t["Our AI is analyzing your plant..."]}</span>
            </div>
          )}
        </form>

        {formState.diagnosis && formState.suggestedSolutions && (
          <div className="mt-6 space-y-4 animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold text-center">{t["Analysis Results"]}</h2>
            
            <Card className="bg-card shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Bug className="h-6 w-6 text-destructive" />
                        <span>{t["Diagnosis"]}</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-full text-muted-foreground">
                    {formState.diagnosis}
                </CardContent>
            </Card>

            <Card className="bg-card shadow-lg">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Sparkles className="h-6 w-6 text-yellow-400" />
                        <span>{t["Suggested Solutions"]}</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-full text-muted-foreground">
                    {formState.suggestedSolutions}
                </CardContent>
            </Card>

            <Button onClick={clearPreview} variant="outline" className="w-full mt-2">
              {t["Analyze Another Plant"]}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
