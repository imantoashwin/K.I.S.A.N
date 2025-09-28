

"use client";

import { handleGetNews } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { NewsArticle } from "@/ai/flows/news-and-market-trends";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/i18n";
import { ExternalLink, Newspaper } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { MainHeader } from "@/components/main-header";

export default function NewsPage() {
    const { language } = useLanguage();
    const t = translations[language];
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchNews = async () => {
            setLoading(true);
            const result = await handleGetNews();
            if (result.error) {
                toast({
                    variant: "destructive",
                    title: "Error fetching news",
                    description: result.error,
                });
            } else if (result.articles) {
                setNews(result.articles);
            }
            setLoading(false);
        };
        fetchNews();
    }, [toast]);

    return (
        <div className="flex h-dvh flex-col bg-black/20 backdrop-blur-lg">
            <MainHeader title={t["News & Market Trends"]} />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {loading ? (
                    <>
                        {[...Array(8)].map((_, i) => (
                            <Card key={i} className="overflow-hidden shadow-lg bg-black/20 text-white border-black/20 backdrop-blur-lg">
                                <CardHeader className="p-0">
                                    <Skeleton className="h-48 w-full" />
                                </CardHeader>
                                <CardContent className="p-4">
                                    <Skeleton className="h-4 w-1/4 mb-3" />
                                    <Skeleton className="h-6 w-3/4 mb-3" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full mt-2" />
                                </CardContent>
                                <CardFooter className="p-4 pt-0">
                                    <Skeleton className="h-9 w-28 rounded-full" />
                                </CardFooter>
                            </Card>
                        ))}
                    </>
                ) : news.length > 0 ? (
                    <>
                        {news.map((article, index) => (
                            <Card key={index} className="overflow-hidden transition-all hover:shadow-xl flex flex-col hover:border-primary/30 bg-black/20 text-white border-black/20 backdrop-blur-lg">
                                <CardHeader className="p-0">
                                    <div className="relative h-48 w-full">
                                        <Image
                                            src={article.imageUrl}
                                            alt={article.title}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={article.imageHint}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                        <div className="absolute bottom-0 left-0 p-4">
                                            <Badge variant="secondary" className="text-xs uppercase tracking-wider">{article.category}</Badge>
                                            <CardTitle className="mt-1 text-lg text-white">{article.title}</CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 flex-1">
                                    <p className="text-sm text-muted-foreground">{article.summary}</p>

                                </CardContent>
                                <CardFooter className="p-4 pt-0">
                                    <Button asChild variant="outline" size="sm" className="rounded-full">
                                        <Link href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
                                            {new URL(article.sourceUrl).hostname} <ExternalLink className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </>
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <Newspaper className="h-16 w-16 mb-4" />
                        <h2 className="text-xl font-semibold text-foreground">No News Available</h2>
                        <p>Could not fetch the latest news at this moment. Please try again later.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
