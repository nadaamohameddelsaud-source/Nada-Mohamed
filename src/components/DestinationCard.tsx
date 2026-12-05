import React from "react";
import { ArrowRight } from "lucide-react";
import { Destination } from "../types";
import { DestinationVisual } from "./DestinationVisual";

interface DestinationCardProps {
  destination: Destination;
  onSelect: (destinationId: string) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(destination.id)}
      className="group text-left bg-[#F3ECE0] border border-[#DDD0B8] hover:border-[#9A6D1B] transition-all duration-200 flex flex-col overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DDD0B8]">
        <DestinationVisual destination={destination} className="w-full h-full" />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs text-[#705A45] tracking-wide">
            {destination.region}
          </div>
          <h3 className="font-display text-2xl font-semibold text-[#241A12] group-hover:text-[#9A6D1B] transition-colors">
            {destination.name}
          </h3>
          <p className="text-sm text-[#5C4938] leading-relaxed line-clamp-2">
            {destination.tagline}
          </p>
        </div>

        <div className="pt-4 border-t border-[#DDD0B8]/80 flex items-center justify-between gap-4">
          <span className="text-xs text-[#5C4938] truncate">
            {destination.tourismTypes.slice(0, 3).join(" · ")}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6D1B] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
            Explore <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
};
