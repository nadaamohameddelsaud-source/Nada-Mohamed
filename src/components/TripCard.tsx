import React from "react";
import { ArrowRight } from "lucide-react";
import { TripPackage } from "../types";
import { TripVisual } from "./DestinationVisual";

interface TripCardProps {
  trip: TripPackage;
  onSelect: (tripId: string) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(trip.id)}
      className="group text-left bg-[#FBF8F1] border border-[#DDD0B8] hover:border-[#9A6D1B] transition-all duration-200 flex flex-col overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DDD0B8]">
        <TripVisual trip={trip} className="w-full h-full" />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-[#705A45]">
            <span>{trip.destinationName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{trip.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{trip.groupType}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#241A12] leading-snug group-hover:text-[#9A6D1B] transition-colors">
            {trip.title}
          </h3>

          <p className="text-sm text-[#5C4938] leading-relaxed line-clamp-2">
            {trip.shortSummary}
          </p>
        </div>

        <div className="pt-4 border-t border-[#DDD0B8] flex items-center justify-between gap-4">
          <div className="text-sm text-[#241A12] tabular-nums">
            <span className="text-xs text-[#705A45] mr-1">From</span>
            <span className="font-semibold text-base">${trip.priceUsd}</span>
            <span className="text-xs text-[#705A45] ml-1">/ traveler</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6D1B] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
            View Itinerary <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
