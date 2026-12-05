import React from "react";
import { AppRoute } from "../types";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1B130C] text-[#EAE0CE] border-t border-[#382A1D]">
      <div className="pharaonic-rule" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-[#382A1D]">
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-display text-3xl font-semibold text-[#FBF8F1] tracking-tight">
              Kemet Guide
            </h2>
            <p className="text-sm text-[#CFC2AC] leading-relaxed max-w-md">
              An integrated Egyptian tourism platform connecting travelers with licensed
              Egyptologists, boutique stays, private transportation, iconic monuments,
              and lesser-known oases across Egypt.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69738]">
              Explore Egypt
            </h3>
            <ul className="space-y-2 text-sm text-[#CFC2AC]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: "destinations", initialFilter: "All" })}
                  className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  All Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: "trips" })}
                  className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  Curated Trip Packages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: "customize" })}
                  className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  Customize Your Trip
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: "ai-planner" })}
                  className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
                >
                  AI Trip Recommendations
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C69738]">
              Featured Regions
            </h3>
            <ul className="space-y-2 text-sm text-[#CFC2AC]">
              {[
                { id: "giza", label: "Giza Plateau" },
                { id: "luxor", label: "Luxor & Thebes" },
                { id: "aswan", label: "Aswan & Nubia" },
                { id: "cairo", label: "Historic Cairo" },
                { id: "alexandria", label: "Alexandria Coast" },
                { id: "abu-simbel", label: "Abu Simbel" },
              ].map((dest) => (
                <li key={dest.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: "destination-detail", destinationId: dest.id })}
                    className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
                  >
                    {dest.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A89880]">
          <p>© {new Date().getFullYear()} Kemet Guide — Integrated Egyptian Tourism Platform.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate({ view: "login" })}
              className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
            >
              Traveler Login
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: "signup" })}
              className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: "my-bookings" })}
              className="hover:text-[#FBF8F1] transition-colors cursor-pointer"
            >
              My Bookings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
