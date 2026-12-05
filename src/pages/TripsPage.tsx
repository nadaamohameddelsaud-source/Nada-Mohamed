import React, { useState } from "react";
import { DESTINATIONS, TOURISM_CATEGORIES, TRIPS } from "../data/kemetData";
import { AppRoute, TourismType } from "../types";
import { TripCard } from "../components/TripCard";

interface TripsPageProps {
  initialDestination?: string;
  onNavigate: (route: AppRoute) => void;
}

export const TripsPage: React.FC<TripsPageProps> = ({
  initialDestination = "all",
  onNavigate,
}) => {
  const [selectedDest, setSelectedDest] = useState<string>(initialDestination);
  const [selectedType, setSelectedType] = useState<TourismType | "All">("All");

  const filteredTrips = TRIPS.filter((trip) => {
    const matchesDest = selectedDest === "all" || trip.destinationId === selectedDest;
    const matchesType =
      selectedType === "All" || trip.tourismTypes.includes(selectedType);
    return matchesDest && matchesType;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DDD0B8] pb-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
            Curated Trip Packages
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
            Ready-Made Journeys Across Egypt
          </h1>
          <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl leading-relaxed">
            Every package pairs licensed Egyptologists, boutique stays, and private
            transfers. Click any trip card to inspect its complete daily itinerary and book.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ view: "customize" })}
          className="px-5 py-3 bg-[#241A12] hover:bg-[#9A6D1B] text-[#FBF8F1] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Customize Your Own Trip
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#F3ECE0] border border-[#DDD0B8] p-5">
        <div>
          <label
            htmlFor="trip-dest-filter"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
          >
            Filter by Destination
          </label>
          <select
            id="trip-dest-filter"
            value={selectedDest}
            onChange={(e) => setSelectedDest(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
          >
            <option value="all">All Egyptian Destinations ({TRIPS.length} Trips)</option>
            {DESTINATIONS.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {dest.name} — {dest.region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="trip-type-filter"
            className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
          >
            Filter by Tourism Type
          </label>
          <select
            id="trip-type-filter"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as TourismType | "All")}
            className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
          >
            <option value="All">All Tourism Types</option>
            {TOURISM_CATEGORIES.map((cat) => (
              <option key={cat.type} value={cat.type}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredTrips.length === 0 ? (
        <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-12 text-center space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#241A12]">
            No packages match both filters
          </h2>
          <p className="text-sm text-[#5C4938]">
            Try broadening your destination or tourism category selection, or build a custom
            itinerary for this combination.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedDest("all");
                setSelectedType("All");
              }}
              className="px-5 py-2.5 bg-[#9A6D1B] text-[#FBF8F1] text-xs font-semibold rounded-md cursor-pointer"
            >
              Show All Packages
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: "customize" })}
              className="px-5 py-2.5 border border-[#241A12] text-[#241A12] text-xs font-semibold rounded-md cursor-pointer"
            >
              Customize This Route
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onSelect={(id) => onNavigate({ view: "trip-detail", tripId: id })}
            />
          ))}
        </div>
      )}
    </section>
  );
};
