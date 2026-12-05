import React, { useState } from "react";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { DESTINATIONS, TOURISM_CATEGORIES, TRIPS } from "../data/kemetData";
import { AiRecommendationResponse, AppRoute, TourismType } from "../types";
import { DestinationCard } from "../components/DestinationCard";
import { TripCard } from "../components/TripCard";

interface AiPlannerPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AiPlannerPage: React.FC<AiPlannerPageProps> = ({ onNavigate }) => {
  const [selectedInterests, setSelectedInterests] = useState<TourismType[]>([
    "Historical",
    "Cultural",
  ]);
  const [duration, setDuration] = useState("3-4 Days");
  const [pace, setPace] = useState("Balanced");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [aiResult, setAiResult] = useState<AiRecommendationResponse | null>(null);
  const [showDirectoryMatches, setShowDirectoryMatches] = useState(false);

  const toggleInterest = (interest: TourismType) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.length > 1
          ? prev.filter((item) => item !== interest)
          : prev
        : [...prev, interest]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setShowDirectoryMatches(false);

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interests: selectedInterests,
          duration,
          pace,
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAiResult(null);
        setErrorMsg(
          data.error ||
            "AI recommendations could not be retrieved right now. You can browse matching destinations by interest below."
        );
      } else {
        setAiResult(data as AiRecommendationResponse);
      }
    } catch {
      setAiResult(null);
      setErrorMsg(
        "Unable to reach the recommendation server. You can still browse destinations matching your selected interests below."
      );
    } finally {
      setLoading(false);
    }
  };

  const directoryMatchedDestinations = DESTINATIONS.filter((dest) =>
    dest.tourismTypes.some((t) => selectedInterests.includes(t))
  );
  const directoryMatchedTrips = TRIPS.filter((trip) =>
    trip.tourismTypes.some((t) => selectedInterests.includes(t))
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="space-y-3 border-b border-[#DDD0B8] pb-8">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
          <Sparkles className="w-4 h-4" /> AI-Powered Recommendations
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#241A12]">
          Discover Egypt Tailored to Your Interests
        </h1>
        <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl leading-relaxed">
          Select one or more Egyptian tourism styles—from Historical and Cultural sites to
          Therapeutic desert springs or Red Sea diving—to receive personalized destination
          and package matches.
        </p>
      </div>

      {/* Interactive Preference Selector */}
      <form
        onSubmit={handleGenerate}
        className="bg-[#F3ECE0] border border-[#DDD0B8] p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938]">
            Select Tourism Interests (Choose 1 or more)
          </label>
          <div className="flex flex-wrap gap-2.5">
            {TOURISM_CATEGORIES.map((cat) => {
              const active = selectedInterests.includes(cat.type);
              return (
                <button
                  key={cat.type}
                  type="button"
                  onClick={() => toggleInterest(cat.type)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#9A6D1B] text-[#FBF8F1] border-[#9A6D1B]"
                      : "bg-[#FBF8F1] text-[#5C4938] border-[#DDD0B8] hover:border-[#9A6D1B]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label
              htmlFor="ai-duration"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
            >
              Ideal Trip Length
            </label>
            <select
              id="ai-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
            >
              <option value="1-2 Days">1–2 Days (Short Escape)</option>
              <option value="3-4 Days">3–4 Days (Focused Region)</option>
              <option value="5-7 Days">5–7 Days (Multi-City Route)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ai-pace"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
            >
              Travel Pace
            </label>
            <select
              id="ai-pace"
              value={pace}
              onChange={(e) => setPace(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
            >
              <option value="Relaxed">Relaxed & Restorative</option>
              <option value="Balanced">Balanced Sightseeing</option>
              <option value="Active Explorer">Active & Dawn Expeditions</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="ai-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4938] mb-2"
            >
              Optional Note
            </label>
            <input
              id="ai-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., First visit, love quiet Nile views"
              className="w-full px-4 py-2.5 bg-[#FBF8F1] border border-[#DDD0B8] focus:border-[#9A6D1B] focus:outline-none text-sm text-[#241A12] rounded-md"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#241A12] hover:bg-[#9A6D1B] disabled:opacity-60 text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Curating Recommendations...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Get AI Recommendations
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setAiResult(null);
              setErrorMsg("");
              setShowDirectoryMatches(true);
            }}
            className="px-5 py-3 border border-[#CBBBA0] hover:border-[#241A12] text-[#241A12] text-sm font-medium rounded-md transition-colors cursor-pointer"
          >
            Filter Catalog Directly
          </button>
        </div>
      </form>

      {/* Error State (transparent, never pretends AI responded) */}
      {errorMsg && (
        <div
          role="alert"
          className="p-6 bg-[#F6E9E4] border border-[#C27D6A] text-sm text-[#6E2618] space-y-3"
        >
          <p>{errorMsg}</p>
          <button
            type="button"
            onClick={() => setShowDirectoryMatches(true)}
            className="px-4 py-2 bg-[#241A12] text-[#FBF8F1] text-xs font-semibold rounded-md cursor-pointer"
          >
            Show Direct Catalog Matches for {selectedInterests.join(", ")}
          </button>
        </div>
      )}

      {/* AI Recommendation Output */}
      {aiResult && (
        <div className="space-y-12">
          <div className="bg-[#1B130C] text-[#FBF8F1] p-7 sm:p-9 border border-[#382A1D] space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C69738] font-semibold">
              Curated AI Summary
            </p>
            <p className="font-display text-2xl sm:text-3xl leading-snug text-[#FBF8F1]">
              {aiResult.summary}
            </p>
            <p className="text-sm text-[#CFC2AC] pt-2 border-t border-[#382A1D]">
              <span className="font-semibold text-[#E6C98C]">Seasonal Tip: </span>
              {aiResult.customTip}
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#241A12]">
              Recommended Destinations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {aiResult.recommendedDestinations.map((rec) => {
                const dest = DESTINATIONS.find((d) => d.id === rec.id);
                if (!dest) return null;
                return (
                  <div key={dest.id} className="space-y-3 flex flex-col">
                    <DestinationCard
                      destination={dest}
                      onSelect={(id) =>
                        onNavigate({ view: "destination-detail", destinationId: id })
                      }
                    />
                    <p className="text-xs text-[#5C4938] leading-relaxed px-1">
                      <span className="font-semibold text-[#9A6D1B]">Why it fits: </span>
                      {rec.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-3xl font-semibold text-[#241A12]">
              Recommended Trip Packages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {aiResult.recommendedTrips.map((rec) => {
                const trip = TRIPS.find((t) => t.id === rec.id);
                if (!trip) return null;
                return (
                  <div key={trip.id} className="space-y-3 flex flex-col">
                    <TripCard
                      trip={trip}
                      onSelect={(id) => onNavigate({ view: "trip-detail", tripId: id })}
                    />
                    <p className="text-xs text-[#5C4938] leading-relaxed px-1">
                      <span className="font-semibold text-[#9A6D1B]">Curator Note: </span>
                      {rec.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Direct Catalog Filter Results (always truthful & functional) */}
      {(showDirectoryMatches || (!aiResult && !errorMsg && !loading)) && (
        <div className="space-y-10 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD0B8] pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#241A12]">
              {showDirectoryMatches
                ? `Catalog Matches for ${selectedInterests.join(" · ")}`
                : "Matching Destinations for Selected Interests"}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: "trips" })}
              className="text-xs font-semibold text-[#9A6D1B] hover:text-[#241A12] inline-flex items-center gap-1 cursor-pointer"
            >
              Explore All Trips <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {directoryMatchedDestinations.slice(0, 6).map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onSelect={(id) =>
                  onNavigate({ view: "destination-detail", destinationId: id })
                }
              />
            ))}
          </div>

          {showDirectoryMatches && directoryMatchedTrips.length > 0 && (
            <div className="space-y-6 pt-4">
              <h3 className="font-display text-2xl font-semibold text-[#241A12]">
                Matching Trip Packages
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {directoryMatchedTrips.slice(0, 6).map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    onSelect={(id) => onNavigate({ view: "trip-detail", tripId: id })}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
