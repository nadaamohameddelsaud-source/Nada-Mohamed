import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { AppRoute, UserAccount } from "../types";

interface TopNavProps {
  currentRoute: AppRoute;
  currentUser: UserAccount | null;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentRoute,
  currentUser,
  onNavigate,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; route: AppRoute; matchViews: string[] }> = [
    { label: "Home", route: { view: "home" }, matchViews: ["home"] },
    {
      label: "Destinations",
      route: { view: "destinations", initialFilter: "All" },
      matchViews: ["destinations", "destination-detail"],
    },
    {
      label: "Trips",
      route: { view: "trips" },
      matchViews: ["trips", "trip-detail", "booking-form", "booking-confirmation"],
    },
    { label: "AI Guide", route: { view: "ai-planner" }, matchViews: ["ai-planner"] },
    {
      label: currentUser ? "My Bookings" : "Customize",
      route: currentUser ? { view: "my-bookings" } : { view: "customize" },
      matchViews: currentUser ? ["my-bookings", "customize"] : ["customize"],
    },
  ];

  const handleNav = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F1]/95 backdrop-blur-sm border-b border-[#DDD0B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav(currentUser ? { view: "home" } : { view: "login" })}
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#241A12] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#9A6D1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B] rounded"
        >
          Kemet Guide
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4938]"
        >
          {navItems.map((item) => {
            const isActive = item.matchViews.includes(currentRoute.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B] ${
                  isActive
                    ? "text-[#241A12] border-[#9A6D1B]"
                    : "border-transparent hover:text-[#241A12] hover:border-[#C69738]/60"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onLogout();
              }}
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide bg-[#241A12] text-[#FBF8F1] hover:bg-[#9A6D1B] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B]"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav({ view: "login" })}
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide bg-[#9A6D1B] text-[#FBF8F1] hover:bg-[#7D5714] transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6D1B]"
            >
              Login
            </button>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#241A12] hover:bg-[#F3ECE0] rounded-md transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DDD0B8] bg-[#FBF8F1] px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = item.matchViews.includes(currentRoute.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#F3ECE0] text-[#241A12]"
                    : "text-[#5C4938] hover:bg-[#F3ECE0]/60 hover:text-[#241A12]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {currentUser && (
            <button
              type="button"
              onClick={() => handleNav({ view: "customize" })}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-[#5C4938] hover:bg-[#F3ECE0]/60 hover:text-[#241A12] cursor-pointer"
            >
              Customize Trip
            </button>
          )}
          <div className="pt-2 border-t border-[#DDD0B8]">
            {currentUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold bg-[#241A12] text-[#FBF8F1] rounded-md cursor-pointer"
              >
                Sign Out ({currentUser.fullName.split(" ")[0]})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav({ view: "login" })}
                className="w-full py-2.5 px-4 text-sm font-semibold bg-[#9A6D1B] text-[#FBF8F1] rounded-md cursor-pointer"
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
