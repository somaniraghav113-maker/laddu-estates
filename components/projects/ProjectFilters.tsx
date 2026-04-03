"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { useCallback, useState } from "react";

const cities = ["Bhilwara", "Udaipur", "Chittorgarh", "Jaipur", "Jodhpur"];
const types = ["Apartment", "Villa", "Plot", "Commercial"];
const statuses = ["Ready to Move", "Under Construction", "Upcoming"];
const priceBuckets = [
  { label: "Under ₹50 Lakhs", value: "0-5000000" },
  { label: "₹50L - ₹1 Cr", value: "5000000-10000000" },
  { label: "₹1 Cr - ₹3 Cr", value: "10000000-30000000" },
  { label: "Above ₹3 Cr", value: "30000000-999999999" },
];

export default function ProjectFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("query") || "");

  const createUrl = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      return `/projects?${params.toString()}`;
    },
    [searchParams]
  );

  const handleSearch = () => {
    router.push(createUrl("query", query));
  };

  const clearFilters = () => {
    setQuery("");
    router.push("/projects");
  };

  const hasFilters =
    searchParams.has("city") ||
    searchParams.has("type") ||
    searchParams.has("status") ||
    searchParams.has("price") ||
    searchParams.has("query");

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Search projects..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1"
        />
        <Button onClick={handleSearch} className="bg-navy-900 hover:bg-navy-800">
          <Search className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <Select
          value={searchParams.get("city") || "all"}
          onValueChange={(v) => router.push(createUrl("city", v))}
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {cities.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={searchParams.get("type") || "all"}
          onValueChange={(v) => router.push(createUrl("type", v))}
        >
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {types.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={searchParams.get("status") || "all"}
          onValueChange={(v) => router.push(createUrl("status", v))}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={searchParams.get("price") || "all"}
          onValueChange={(v) => router.push(createUrl("price", v))}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Prices</SelectItem>
            {priceBuckets.map((p) => (
              <SelectItem key={p.value} value={p.value}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
            <X className="h-4 w-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
