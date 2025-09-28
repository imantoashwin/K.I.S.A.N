
"use client";

import { MainHeader } from "@/components/main-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/context/language-context";
import schemes from "@/lib/agri-schemes.json";
import { translations } from "@/lib/i18n";
import { BookText, ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Scheme = {
  id: string;
  name: string;
  link: string;
  type: string;
  category: string;
};

export default function SchemesPage() {
  const { language } = useLanguage();
  const t = translations[language];

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredSchemes = useMemo(() => {
    return (schemes as Scheme[])
      .filter((scheme) => scheme.name) // Ensure scheme has a name
      .filter((scheme) =>
        scheme.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (scheme) => typeFilter === "all" || scheme.type.toLowerCase() === typeFilter
      )
      .filter(
        (scheme) =>
          categoryFilter === "all" ||
          scheme.category.toLowerCase().includes(categoryFilter)
      );
  }, [searchTerm, typeFilter, categoryFilter]);

  const schemeTypes = useMemo(() => {
    const types = new Set((schemes as Scheme[]).filter(s => s.name).map((s) => s.type.toLowerCase()));
    return Array.from(types);
  }, []);

  const schemeCategories = useMemo(() => {
    const categories = new Set((schemes as Scheme[]).filter(s => s.name).flatMap((s) => s.category.toLowerCase().split(/[/()]+/)).map(c => c.trim()).filter(c => c));
    return Array.from(categories);
  }, []);


  return (
    <div className="flex h-dvh flex-col bg-black/20 backdrop-blur-lg">
      <MainHeader title={t["Government Schemes"]} />
      <div className="p-4 md:p-6 border-b border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-7xl mx-auto">
          <div className="relative sm:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t["Search schemes..."]}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder={t["Filter by Type"]} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t["All Types"]}</SelectItem>
              {schemeTypes.map((type) => (
                <SelectItem key={type} value={type} className="capitalize">
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder={t["Filter by Category"]} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t["All Categories"]}</SelectItem>
               {schemeCategories.map((cat) => (
                <SelectItem key={cat} value={cat} className="capitalize">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredSchemes.length > 0 ? (
            filteredSchemes.map((scheme) => (
              <Card key={scheme.id} className="bg-black/20 text-white border-black/20 backdrop-blur-lg flex flex-col transition-all hover:shadow-xl hover:border-primary/30">
                <CardHeader>
                  <CardTitle className="text-lg">{scheme.name}</CardTitle>
                  <CardDescription className="flex gap-2 pt-2">
                    <Badge variant="outline">{scheme.type}</Badge>
                    <Badge variant="secondary">{scheme.category}</Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={scheme.link} target="_blank" rel="noopener noreferrer">
                      {t["Learn More"]} <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center h-full text-center text-muted-foreground py-16">
              <BookText className="h-16 w-16 mb-4" />
              <h2 className="text-xl font-semibold text-foreground">{t["No Schemes Found"]}</h2>
              <p>{t["Try adjusting your search or filters."]}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
