import React, { useState } from "react";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { DESTINATIONS, TOURISM_CATEGORIES, TRIPS } from "../data/kemetData";
import { AppRoute, TourismType, UserAccount } from "../types";
import { DestinationCard } from "../components/DestinationCard";
import { TripCard } from "../components/TripCard";

interface HomePageProps {
  currentUser: UserAccount | null;
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ currentUser, onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<TourismType>("Historical");

  const featuredDestinations = DESTINATIONS.filter((d) => d.isFeatured);
  const hiddenGems = DESTINATIONS.filter((d) => d.isHiddenGem);
  const popularTrips = TRIPS.filter((t) =>
    [
      "giza-royal-plateau",
      "luxor-thebes-expedition",
      "aswan-philae-nubian",
      "cairo-citadel-islamic-walk",
      "alexandria-mediterranean-trail",
      "abu-simbel-dawn-pilgrimage",
    ].includes(t.id)
  );

  const categoryDestinations = DESTINATIONS.filter((d) =>
    d.tourismTypes.includes(activeCategory)
  );
  const activeCategoryMeta = TOURISM_CATEGORIES.find((c) => c.type === activeCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[560px] lg:min-h-[640px] flex items-end bg-[#1B130C] overflow-hidden">
        <img
          src="/src/assets/images/giza_pyramids_hero_1796506125398.jpg"
          alt="Golden hour view of the Great Pyramids of Giza and Sphinx"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1B130C]/90 via-[#1B130C]/45 to-[#1B130C]/15"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl space-y-5 text-[#FBF8F1]">
            <p className="text-xs uppercase tracking-[0.22em] text-[#E6C98C]">
              {currentUser
                ? `Welcome, ${currentUser.fullName} · Curated Journeys Across Egypt`
                : "Curated Journeys Across Egypt"}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] text-balance">
              Explore Egypt with clarity, depth, and timeless elegance.
            </h1>
            <p className="text-base sm:text-lg text-[#EAE0CE] leading-relaxed">
              Kemet Guide brings travelers, licensed Egyptologists, boutique hotels,
              private transport, and iconic monuments together—from Giza and Luxor to
              tranquil Western Desert oases.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
                className="px-6 py-3.5 bg-[#9A6D1B] hover:bg-[#B58428] text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                Explore Destinations <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: "customize" })}
                className="px-6 py-3.5 border border-[#E6C98C]/70 text-[#FBF8F1] hover:bg-[#FBF8F1]/10 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Customize Your Trip
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Short Introduction to Kemet Guide */}
      <section className="bg-[#F3ECE0] border-b border-[#DDD0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              01 · One Integrated Platform
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12] leading-tight text-balance">
              Every aspect of Egyptian travel, organized in harmony.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#241A12]">
                Verified Destinations
              </h3>
              <p className="text-sm text-[#5C4938] leading-relaxed">
                Accurate historical guides, visiting seasons, and landmark routes for every
                region from Alexandria to Abu Simbel.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#241A12]">
                Guides, Stays & Transit
              </h3>
              <p className="text-sm text-[#5C4938] leading-relaxed">
                Ready-made packages or tailor-made trips uniting certified Egyptologists,
                heritage hotels, and private transfers.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#241A12]">
                AI Concierge Matching
              </h3>
              <p className="text-sm text-[#5C4938] leading-relaxed">
                Discover tailored Egyptian regions and packages aligned with your preferred
                tourism style, pace, and duration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
              02 · Iconic Destinations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
              Featured Destinations Across Egypt
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
            className="text-sm font-semibold text-[#9A6D1B] hover:text-[#241A12] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            View All 9 Destinations <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredDestinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onSelect={(id) => onNavigate({ view: "destination-detail", destinationId: id })}
            />
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pharaonic-rule" aria-hidden="true" />
      </div>

      {/* Types of Tourism in Egypt */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="space-y-2 mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
            03 · Tourism Diversity
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
            Explore by Type of Tourism
          </h2>
          <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl">
            From classical monuments to therapeutic desert salt lakes and coral sanctuaries,
            select a travel style to preview matching destinations.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Tourism types in Egypt"
          className="flex flex-wrap gap-2 mb-8 pb-2"
        >
          {TOURISM_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.type;
            return (
              <button
                key={cat.type}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.type)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#241A12] text-[#FBF8F1] border-[#241A12]"
                    : "bg-[#F3ECE0] text-[#5C4938] border-[#DDD0B8] hover:border-[#9A6D1B] hover:text-[#241A12]"
                }`}
              >
                {cat.type}
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <div className="bg-[#F3ECE0] border border-[#DDD0B8] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DDD0B8]">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-semibold text-[#241A12]">
                  {activeCategoryMeta.label}
                </h3>
                <p className="text-sm text-[#5C4938]">{activeCategoryMeta.summary}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: "destinations", initialFilter: activeCategory })
                }
                className="text-xs font-semibold text-[#9A6D1B] hover:text-[#241A12] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore All {activeCategory} Sites <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categoryDestinations.slice(0, 3).map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onSelect={(id) =>
                    onNavigate({ view: "destination-detail", destinationId: id })
                  }
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Popular Trip Packages */}
      <section className="bg-[#F3ECE0] border-y border-[#DDD0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
                04 · Ready-Made Itineraries
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
                Popular Trip Packages
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ view: "trips" })}
              className="text-sm font-semibold text-[#9A6D1B] hover:text-[#241A12] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Browse All 13 Packages <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {popularTrips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onSelect={(id) => onNavigate({ view: "trip-detail", tripId: id })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Hidden Gems & Lesser-Known Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="space-y-2 mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
            05 · Beyond the Familiar Route
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#241A12]">
            Hidden Gems & Desert Oases
          </h2>
          <p className="text-sm sm:text-base text-[#5C4938] max-w-2xl">
            Venture to Egypt&apos;s tranquil oases, fossil valleys, and coastal mountain
            sanctuaries—each crafted with dedicated itineraries and local hosts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {hiddenGems.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onSelect={(id) => onNavigate({ view: "destination-detail", destinationId: id })}
            />
          ))}
        </div>
      </section>

      {/* AI-Powered Recommendations & Custom Trip Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="bg-[#1B130C] text-[#FBF8F1] p-8 sm:p-10 flex flex-col justify-between gap-6 border border-[#382A1D]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C69738]">
                <Sparkles className="w-4 h-4" /> AI Travel Curator
              </div>
              <h2 className="font-display text-3xl font-semibold leading-tight">
                Let AI match Egypt to your personal interests.
              </h2>
              <p className="text-sm text-[#CFC2AC] leading-relaxed">
                Select historical, cultural, therapeutic, beach, adventure, or religious
                interests and receive instant destination and trip recommendations tailored
                to your schedule.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate({ view: "ai-planner" })}
                className="px-6 py-3 bg-[#9A6D1B] hover:bg-[#B58428] text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Open AI Recommendations <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#F3ECE0] text-[#241A12] p-8 sm:p-10 flex flex-col justify-between gap-6 border border-[#DDD0B8]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9A6D1B] font-semibold">
                <Compass className="w-4 h-4" /> Bespoke Journey Builder
              </div>
              <h2 className="font-display text-3xl font-semibold leading-tight">
                Design a custom Egyptian trip from scratch.
              </h2>
              <p className="text-sm text-[#5C4938] leading-relaxed">
                Choose your preferred destination, duration, hotel collection, guide
                language, and private transport to assemble and book your own itinerary.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate({ view: "customize" })}
                className="px-6 py-3 bg-[#241A12] hover:bg-[#9A6D1B] text-[#FBF8F1] text-sm font-semibold rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Start Customizing <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
