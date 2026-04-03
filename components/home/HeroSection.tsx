"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState } from "react";

const cities = ["Bhilwara", "Udaipur", "Chittorgarh", "Jaipur", "Jodhpur"];
const types = ["Apartment", "Villa", "Plot", "Commercial"];

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set("query", query);
    if (city) params.set("city", city);
    if (type) params.set("type", type);
    router.push(`/projects?${params.toString()}`);
  };

  return (
    <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-navy-900">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 to-navy-900/95" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Find Your <span className="text-amber-500">Dream Property</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          Discover premium residential and commercial properties across Rajasthan&apos;s
          finest cities. Your perfect home is just a search away.
        </p>

        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-xl bg-white p-4 shadow-2xl sm:flex-row sm:items-center">
          <Input
            placeholder="Search by project name or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 border-0 shadow-none focus-visible:ring-0"
          />
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="w-full sm:w-[150px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              {types.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={handleSearch}
            size="lg"
            className="gap-2 bg-amber-600 hover:bg-amber-700 text-white"
          >
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>
      </div>
    </section>
  );
}
