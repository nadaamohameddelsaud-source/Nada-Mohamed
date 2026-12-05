import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { DESTINATIONS, TOURISM_CATEGORIES } from "../data/kemetData";
import { AppRoute, BookingRecord, TourismType } from "../types";
import { DestinationVisual } from "../components/DestinationVisual";

interface CustomizeTripPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const CustomizeTripPage: React.FC<CustomizeTripPageProps> = ({
  onNavigate,
}) => {
  const [destinationId, setDestinationId] = useState<string>("luxor");
  const [durationDays, setDurationDays] = useState<number>(3);
  const [tourismFocus, setTourismFocus] = useState<TourismType>("Historical");
  const [hotelTier, setHotelTier] =
    useState<BookingRecord["hotelTier"]>("Heritage Boutique");
  const [guideLanguage, setGuideLanguage] =
    useState<BookingRecord["guideLanguage"]>("English");
  const [airportTransfer, setAirportTransfer] = useState<boolean>(true);

  const selectedDestination =
    DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];

  const tierDailyRate =
    hotelTier === "5-Star Nile Luxury"
      ? 240
      : hotelTier === "Heritage Boutique"
      ? 165
      : 135;
  const estimatedPerAdult =
    durationDays * tierDailyRate + (airportTransfer ? 35 : 0);

  const handleProceed = () => {
    onNavigate({
      view: "booking-form",
      tripId: `custom-${selectedDestination.id}`,
      customDraft: {
        isCustomTrip: true,
        destinationId: selectedDestination.id,
        destinationName: selectedDestination.name,
        tripTitle: `Custom ${durationDays}-Day ${selectedDestination.name} ${tourismFocus} Journey`,
        duration: `${durationDays} ${durationDays === 1 ? "Day" : "Days"}`,
        hotelTier,
        guideLanguage,
        airportTransfer,
        pricePerAdult: estimatedPerAdult,
      },
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-3 border-b border-[#DDD0B8] pb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
          Bespoke Trip Builder
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
          Customize Your Egyptian Journey
        </h1>
        <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl leading-relaxed">
          Combine your chosen Egyptian destination, stay duration, tourism interest, hotel
          collection, and private Egyptologist guide into a single tailored booking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6 bg-[#F3ECE0] border border-[#DDD0B8] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="custom-dest"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Destination
              </label>
              <select
                id="custom-dest"
                value={destinationId}
                onChange={(e) => setDestinationId(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
              >
                {DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name} — {dest.region}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="custom-focus"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Tourism Interest
              </label>
              <select
                id="custom-focus"
                value={tourismFocus}
                onChange={(e) => setTourismFocus(e.target.value as TourismType)}
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
              >
                {TOURISM_CATEGORIES.map((cat) => (
                  <option key={cat.type} value={cat.type}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-days"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
            >
              Trip Duration: <span className="text-[#241A12] tabular-nums">{durationDays} Days</span>
            </label>
            <input
              id="custom-days"
              type="range"
              min={1}
              max={7}
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full accent-[#9A6D1B]"
            />
            <div className="flex justify-between text-xs text-[#705A45] tabular-nums mt-1">
              <span>1 Day</span>
              <span>4 Days</span>
              <span>7 Days</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="custom-hotel"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Accommodation Collection
              </label>
              <select
                id="custom-hotel"
                value={hotelTier}
                onChange={(e) =>
                  setHotelTier(e.target.value as BookingRecord["hotelTier"])
                }
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
              >
                <option value="Heritage Boutique">Heritage Boutique ($165/day)</option>
                <option value="5-Star Nile Luxury">5-Star Nile Luxury ($240/day)</option>
                <option value="Eco-Lodge Retreat">Eco-Lodge Retreat ($135/day)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="custom-guide"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
              >
                Tour Guide Language
              </label>
              <select
                id="custom-guide"
                value={guideLanguage}
                onChange={(e) =>
                  setGuideLanguage(e.target.value as BookingRecord["guideLanguage"])
                }
                className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
              >
                <option value="English">English</option>
                <option value="Arabic">Arabic</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-3 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={airportTransfer}
              onChange={(e) => setAirportTransfer(e.target.checked)}
              className="w-4 h-4 accent-[#9A6D1B]"
            />
            <span className="text-sm text-[#241A12]">
              Include private airport / rail station pickup & drop-off (+$35)
            </span>
          </label>
        </div>

        {/* Live Custom Summary Card */}
        <aside className="lg:col-span-5 border border-[#DDD0B8] bg-[#FBF8F1] overflow-hidden">
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DDD0B8]">
            <DestinationVisual destination={selectedDestination} className="w-full h-full" />
          </div>
          <div className="p-7 space-y-5">
            <div className="space-y-1">
              <div className="text-xs text-[#9A6D1B] font-semibold uppercase tracking-wider">
                Custom Itinerary Summary
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12]">
                {durationDays}-Day {selectedDestination.name} {tourismFocus} Trip
              </h2>
            </div>

            <dl className="space-y-2.5 text-sm border-y border-[#DDD0B8] py-4">
              <div className="flex justify-between">
                <dt className="text-[#5C4938]">Destination</dt>
                <dd className="font-medium text-[#241A12]">{selectedDestination.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C4938]">Stay Collection</dt>
                <dd className="font-medium text-[#241A12]">{hotelTier}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C4938]">Guide Language</dt>
                <dd className="font-medium text-[#241A12]">{guideLanguage}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C4938]">Included Highlights</dt>
                <dd className="font-medium text-[#241A12] text-right max-w-[200px]">
                  {selectedDestination.attractions
                    .slice(0, 2)
                    .map((a) => a.name)
                    .join(", ")}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between tabular-nums">
              <span className="text-sm text-[#5C4938]">Estimated Rate</span>
              <div>
                <span className="font-display text-3xl font-semibold text-[#241A12]">
                  ${estimatedPerAdult}
                </span>
                <span className="text-xs text-[#5C4938] ml-1">/ adult</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full py-3.5 px-6 bg-[#9A6D1B] hover:bg-[#7D5714] text-[#FBF8F1] font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Booking <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
};
