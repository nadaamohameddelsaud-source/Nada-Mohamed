import React, { useState } from "react";
import { Search } from "lucide-react";
import { DESTINATIONS, TOURISM_CATEGORIES } from "../data/kemetData";
import { AppRoute, TourismType } from "../types";
import { DestinationCard } from "../components/DestinationCard";

interface DestinationsPageProps {
  initialFilter?: TourismType | "All";
  onNavigate: (route: AppRoute) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  initialFilter = "All",
  onNavigate,
}) => {
  const [selectedType, setSelectedType] = useState<TourismType | "All">(initialFilter);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = DESTINATIONS.filter((dest) => {
    const matchesType =
      selectedType === "All" || dest.tourismTypes.includes(selectedType);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.region.toLowerCase().includes(q) ||
      dest.tagline.toLowerCase().includes(q) ||
      dest.attractions.some((a) => a.name.toLowerCase().includes(q));
    return matchesType && matchesQuery;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-3 border-b border-[#DDD0B8] pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
          Destinations Directory
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
          Explore Egypt by Region & Heritage
        </h1>
        <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl leading-relaxed">
          Select any destination below to inspect its monuments, local activities, historical
          context, visiting guidance, and dedicated trip packages.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedType("All")}
            className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedType === "All"
                ? "bg-[#241A12] text-[#FBF8F1] border-[#241A12]"
                : "bg-[#F3ECE0] text-[#5C4938] border-[#DDD0B8] hover:border-[#9A6D1B]"
            }`}
          >
            All Destinations ({DESTINATIONS.length})
          </button>
          {TOURISM_CATEGORIES.map((cat) => (
            <button
              key={cat.type}
              type="button"
              onClick={() => setSelectedType(cat.type)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedType === cat.type
                  ? "bg-[#241A12] text-[#FBF8F1] border-[#241A12]"
                  : "bg-[#F3ECE0] text-[#5C4938] border-[#DDD0B8] hover:border-[#9A6D1B]"
              }`}
            >
              {cat.type}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#705A45] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city or monument..."
            aria-label="Search destinations"
            className="w-full pl-10 pr-4 py-2.5 bg-[#F3ECE0] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-12 text-center space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#241A12]">
            No destinations matched your filter
          </h2>
          <p className="text-sm text-[#5C4938]">
            Try clearing the search term or choosing another tourism category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedType("All");
              setSearchQuery("");
            }}
            className="mt-2 px-5 py-2.5 bg-[#9A6D1B] text-[#FBF8F1] text-xs font-semibold rounded-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onSelect={(id) =>
                onNavigate({ view: "destination-detail", destinationId: id })
              }
            />
          ))}
        </div>
      )}
    </section>
  );
};
