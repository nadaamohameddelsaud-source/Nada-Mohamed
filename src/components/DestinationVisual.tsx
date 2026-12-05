import React from "react";
import { Destination, GalleryPlate, TripPackage } from "../types";

interface DestinationVisualProps {
  destination: Destination;
  className?: string;
}

export const DestinationVisual: React.FC<DestinationVisualProps> = ({
  destination,
  className = "w-full h-full",
}) => {
  if (destination.heroImage) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE0CE] ${className}`}>
        <img
          src={destination.heroImage}
          alt={`${destination.name} — ${destination.tagline}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE6D4] ${className}`}>
      <ArtworkPlate
        variant={
          destination.artworkVariant === "siwa"
            ? "siwa-shali"
            : destination.artworkVariant === "fayoum"
            ? "fayoum-falls"
            : "sinai-reef"
        }
        title={destination.name}
      />
    </div>
  );
};

export const TripVisual: React.FC<{
  trip: TripPackage;
  className?: string;
}> = ({ trip, className = "w-full h-full" }) => {
  if (trip.image) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE0CE] ${className}`}>
        <img
          src={trip.image}
          alt={`${trip.title} — ${trip.destinationName}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE6D4] ${className}`}>
      <ArtworkPlate variant="fayoum-falls" title={trip.title} />
    </div>
  );
};

export const GalleryPlateVisual: React.FC<{
  plate: GalleryPlate;
  destinationName: string;
}> = ({ plate, destinationName }) => {
  if (plate.kind === "photo" && plate.imageUrl) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE0CE] border border-[#DDD0B8]">
        <img
          src={plate.imageUrl}
          alt={`${destinationName} — ${plate.title}`}
          referrerPolicy="no-referrer"
          style={{ objectPosition: plate.focalPosition || "center center" }}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE0] border border-[#DDD0B8]">
      <ArtworkPlate
        variant={plate.plateVariant || "giza-geometry"}
        title={plate.title}
      />
    </div>
  );
};

export const ArtworkPlate: React.FC<{
  variant: NonNullable<GalleryPlate["plateVariant"]>;
  title: string;
}> = ({ variant, title }) => {
  switch (variant) {
    case "siwa-shali":
    case "siwa-salt-lakes":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <defs>
            <linearGradient id="siwaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5ECD9" />
              <stop offset="65%" stopColor="#E9D6B0" />
              <stop offset="100%" stopColor="#D7BC8A" />
            </linearGradient>
            <linearGradient id="siwaLake" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4F8A8B" />
              <stop offset="50%" stopColor="#6AA7A4" />
              <stop offset="100%" stopColor="#3F7478" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#siwaSky)" />
          <circle cx="630" cy="135" r="46" fill="#C9963B" opacity="0.72" />
          {/* Great Sand Sea dunes */}
          <path d="M0 320 Q180 250 380 310 T800 285 L800 440 L0 440 Z" fill="#D4B179" />
          <path d="M0 355 Q240 295 520 345 T800 330 L800 460 L0 460 Z" fill="#C69D63" />
          {/* Shali Mudbrick Fortress silhouette */}
          <path
            d="M120 350 L120 265 L150 265 L150 235 L195 235 L195 210 L265 210 L265 245 L315 245 L315 275 L350 275 L350 350 Z"
            fill="#8D653C"
          />
          <path d="M165 235 L165 350 M225 210 L225 350 M285 245 L285 350" stroke="#6B4929" strokeWidth="2" opacity="0.6" />
          <rect x="210" y="250" width="12" height="22" fill="#2B1E14" opacity="0.55" />
          <rect x="242" y="268" width="10" height="18" fill="#2B1E14" opacity="0.55" />
          {/* Turquoise Salt Lakes */}
          <ellipse cx="470" cy="465" rx="280" ry="62" fill="url(#siwaLake)" />
          <ellipse cx="470" cy="465" rx="286" ry="66" fill="none" stroke="#FAF4E8" strokeWidth="4" opacity="0.85" />
          <ellipse cx="215" cy="510" rx="150" ry="34" fill="url(#siwaLake)" opacity="0.9" />
          <ellipse cx="215" cy="510" rx="155" ry="37" fill="none" stroke="#FAF4E8" strokeWidth="3" opacity="0.8" />
          {/* Date Palms */}
          <g stroke="#4E5B31" strokeWidth="3" fill="none">
            <path d="M90 420 Q95 360 88 310" stroke="#5A4229" strokeWidth="6" />
            <path d="M88 310 Q55 290 38 315 M88 310 Q60 280 55 262 M88 310 Q118 282 135 308 M88 310 Q115 296 125 325" />
            <path d="M690 405 Q685 340 695 290" stroke="#5A4229" strokeWidth="6" />
            <path d="M695 290 Q660 270 645 296 M695 290 Q672 258 665 242 M695 290 Q725 266 742 290 M695 290 Q720 282 732 310" />
          </g>
          <rect x="24" y="24" width="752" height="552" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.45" />
          <text x="46" y="554" fill="#3B2B1C" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
            SIWA OASIS · 29°12′N 25°31′E · ARCHIVAL TOPOGRAPHIC PLATE
          </text>
        </svg>
      );

    case "fayoum-falls":
    case "fayoum-whales":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <defs>
            <linearGradient id="faySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6EFE2" />
              <stop offset="100%" stopColor="#DFCAA2" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#faySky)" />
          {/* Sandstone Escarpments */}
          <path d="M0 300 L140 240 L290 270 L450 225 L620 260 L800 215 L800 400 L0 400 Z" fill="#C9A26B" />
          {/* Twin Desert Waterfalls */}
          <rect x="0" y="340" width="800" height="75" fill="#4E7E7D" />
          <path d="M270 340 L260 475 L340 475 L330 340 Z" fill="#DDF0EE" opacity="0.88" />
          <path d="M445 340 L438 475 L498 475 L490 340 Z" fill="#DDF0EE" opacity="0.82" />
          <path d="M275 345 L270 468 M298 345 L295 468 M320 345 L322 468" stroke="#85B5B2" strokeWidth="2" />
          <rect x="0" y="455" width="800" height="145" fill="#3D6B6A" />
          <ellipse cx="300" cy="472" rx="75" ry="12" fill="#EDF7F6" opacity="0.7" />
          <ellipse cx="468" cy="472" rx="52" ry="10" fill="#EDF7F6" opacity="0.65" />
          {/* Tunis Domed Mudbrick Studio */}
          <path d="M595 340 L595 275 Q640 225 685 275 L685 340 Z" fill="#A67C4E" />
          <rect x="630" y="295" width="20" height="45" rx="10" fill="#3A2818" opacity="0.75" />
          <rect x="24" y="24" width="752" height="552" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.45" />
          <text x="46" y="554" fill="#FBF8F1" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
            FAYOUM OASIS · WADI EL RAYAN & TUNIS VILLAGE · PLATE
          </text>
        </svg>
      );

    case "sinai-reef":
    case "sinai-catherine":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <defs>
            <linearGradient id="sinaiSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E9D3" />
              <stop offset="60%" stopColor="#E4B883" />
              <stop offset="100%" stopColor="#C98A5B" />
            </linearGradient>
            <linearGradient id="redSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2A7485" />
              <stop offset="100%" stopColor="#164352" />
            </linearGradient>
          </defs>
          <rect width="800" height="350" fill="url(#sinaiSky)" />
          {/* Rose Granite Peaks of Sinai */}
          <path d="M0 320 L130 165 L260 250 L410 120 L570 235 L700 155 L800 265 L800 350 L0 350 Z" fill="#8C5840" />
          <path d="M90 320 L230 220 L380 280 L520 190 L690 275 L800 250 L800 350 L0 350 Z" fill="#6F412E" />
          {/* St Catherine Fortified Walls */}
          <rect x="330" y="280" width="140" height="52" fill="#C49A6C" />
          <path d="M350 280 L350 260 L370 260 L370 280 M420 280 L420 255 L445 255 L445 280" fill="#B28759" />
          {/* Red Sea Coral Shelf */}
          <rect x="0" y="345" width="800" height="255" fill="url(#redSea)" />
          <path d="M0 385 Q200 365 400 390 T800 375" fill="none" stroke="#85C7D1" strokeWidth="1.5" opacity="0.55" />
          {/* Stylized Coral Forms */}
          <path d="M120 530 C130 475 185 470 195 530 M160 530 C175 450 245 455 255 530" fill="none" stroke="#D99B66" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
          <path d="M540 530 C550 470 610 475 620 530 M585 530 C600 455 665 460 675 530" fill="none" stroke="#E0A970" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
          <rect x="24" y="24" width="752" height="552" fill="none" stroke="#C69738" strokeWidth="1" opacity="0.55" />
          <text x="46" y="554" fill="#FBF8F1" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
            SOUTH SINAI & RED SEA · RAS MOHAMMED TO JEBEL MUSA
          </text>
        </svg>
      );

    case "giza-geometry":
    case "giza-museum":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Elevation Grid */}
          <line x1="80" y1="450" x2="720" y2="450" stroke="#5C4938" strokeWidth="1.5" />
          {/* Great Pyramid Cross-Section */}
          <polygon points="140,450 400,150 660,450" fill="#E5D6BA" stroke="#241A12" strokeWidth="1.5" />
          <line x1="400" y1="150" x2="400" y2="450" stroke="#9A6D1B" strokeDasharray="5 5" strokeWidth="1" />
          {/* Internal Chambers Schematic */}
          <polyline points="260,380 355,320 405,280 420,280" fill="none" stroke="#241A12" strokeWidth="3" />
          <rect x="420" y="268" width="38" height="22" fill="#9A6D1B" opacity="0.85" />
          <line x1="355" y1="320" x2="400" y2="320" stroke="#241A12" strokeWidth="2.5" />
          <rect x="400" y="312" width="24" height="16" fill="#5C4938" />
          <text x="70" y="76" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            ARCHITECTURAL PLATE · {title.toUpperCase()}
          </text>
          <text x="70" y="510" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Slope Angle: 51°50′40″ · Original Height: 146.6 m · Base: 230.3 m · Fourth Dynasty
          </text>
        </svg>
      );

    case "luxor-hypostyle":
    case "luxor-thebes-map":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Three Open Papyrus Columns */}
          {[220, 400, 580].map((cx) => (
            <g key={cx}>
              <rect x={cx - 28} y="430" width="56" height="24" fill="#C9B28B" stroke="#241A12" strokeWidth="1.2" />
              <rect x={cx - 20} y="190" width="40" height="240" fill="#DFC9A4" stroke="#241A12" strokeWidth="1.2" />
              <path
                d={`M${cx - 20} 190 Q${cx - 48} 150 ${cx - 44} 135 L${cx + 44} 135 Q${cx + 48} 150 ${cx + 20} 190 Z`}
                fill="#D4B88A"
                stroke="#241A12"
                strokeWidth="1.2"
              />
              <rect x={cx - 32} y="122" width="64" height="13" fill="#B8924C" stroke="#241A12" strokeWidth="1" />
            </g>
          ))}
          <rect x="130" y="102" width="540" height="20" fill="#CEB489" stroke="#241A12" strokeWidth="1.2" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            THEBAN ELEVATION · {title.toUpperCase()}
          </text>
          <text x="70" y="510" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            134 Sandstone Papyrus Columns · Central Nave Height: 21 m · New Kingdom Karnak
          </text>
        </svg>
      );

    case "aswan-philae":
    case "aswan-nubia":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Nile waterline */}
          <rect x="70" y="420" width="660" height="55" fill="#46737E" opacity="0.28" />
          {/* Philae Temple Pylon & Colonnade Silhouette */}
          <polygon points="160,420 185,205 265,205 290,420" fill="#DEC8A2" stroke="#241A12" strokeWidth="1.3" />
          <polygon points="340,420 365,205 445,205 470,420" fill="#DEC8A2" stroke="#241A12" strokeWidth="1.3" />
          <rect x="280" y="295" width="70" height="125" fill="#C9A874" stroke="#241A12" strokeWidth="1.2" />
          {/* Kiosk of Trajan */}
          {[520, 560, 600, 640].map((x) => (
            <rect key={x} x={x} y="275" width="14" height="145" fill="#DFC9A4" stroke="#241A12" strokeWidth="1.1" />
          ))}
          <rect x="510" y="260" width="154" height="16" fill="#B8924C" stroke="#241A12" strokeWidth="1.1" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            ASWAN & NUBIA · {title.toUpperCase()}
          </text>
          <text x="70" y="518" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Agilkia Island Sanctuary · Temple of Isis & Kiosk of Trajan · Upper Nile
          </text>
        </svg>
      );

    case "cairo-citadel":
    case "cairo-muizz":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Citadel Alabaster Dome & Twin Minarets */}
          <path d="M270 360 Q400 200 530 360 Z" fill="#DFC9A4" stroke="#241A12" strokeWidth="1.4" />
          <path d="M330 275 Q400 185 470 275 Z" fill="#C69738" opacity="0.6" stroke="#241A12" strokeWidth="1.2" />
          <rect x="235" y="150" width="16" height="270" fill="#D5BC91" stroke="#241A12" strokeWidth="1.2" />
          <polygon points="232,150 243,105 254,150" fill="#9A6D1B" stroke="#241A12" strokeWidth="1" />
          <rect x="549" y="150" width="16" height="270" fill="#D5BC91" stroke="#241A12" strokeWidth="1.2" />
          <polygon points="546,150 557,105 568,150" fill="#9A6D1B" stroke="#241A12" strokeWidth="1" />
          <rect x="200" y="360" width="400" height="80" fill="#CBB084" stroke="#241A12" strokeWidth="1.3" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            HISTORIC CAIRO · {title.toUpperCase()}
          </text>
          <text x="70" y="518" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Muqattam Limestone Ridge · Citadel Domes & Mamluk Geometric Proportions
          </text>
        </svg>
      );

    case "alexandria-pharos":
    case "alexandria-library":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Mediterranean Harbor Curve */}
          <path d="M70 430 Q340 385 730 430 L730 475 L70 475 Z" fill="#3B7785" opacity="0.32" />
          {/* Qaitbay Fortified Keep & Lighthouse Beacon */}
          <rect x="265" y="275" width="270" height="145" fill="#DEC8A2" stroke="#241A12" strokeWidth="1.3" />
          <rect x="355" y="175" width="90" height="100" fill="#D0B486" stroke="#241A12" strokeWidth="1.3" />
          <polygon points="365,175 400,120 435,175" fill="#9A6D1B" opacity="0.75" stroke="#241A12" strokeWidth="1.2" />
          <circle cx="400" cy="112" r="9" fill="#C69738" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            ALEXANDRIA COAST · {title.toUpperCase()}
          </text>
          <text x="70" y="518" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Eastern Harbor · Pharos Peninsula Breakwater & Mediterranean Elevation
          </text>
        </svg>
      );

    case "abu-simbel-sun":
    case "abu-simbel-nasser":
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          {/* Cliff Profile & 60m Solar Corridor */}
          <path d="M120 440 L210 175 L560 175 L680 440 Z" fill="#D9BE94" stroke="#241A12" strokeWidth="1.3" />
          <rect x="240" y="290" width="270" height="54" fill="#241A12" opacity="0.14" stroke="#241A12" strokeWidth="1" />
          {/* Dawn Sun Ray piercing 60m corridor */}
          <polygon points="695,285 255,305 255,330 695,350" fill="#C69738" opacity="0.55" />
          <circle cx="695" cy="317" r="24" fill="#C69738" />
          <rect x="248" y="298" width="22" height="38" fill="#9A6D1B" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            ABU SIMBEL · {title.toUpperCase()}
          </text>
          <text x="70" y="518" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Solar Alignment: Feb 22 & Oct 22 · 60 m Sanctuary Penetration · Lake Nasser
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 800 600" className="w-full h-full" role="img" aria-label={title}>
          <rect width="800" height="600" fill="#F3ECE0" />
          <rect x="28" y="28" width="744" height="544" fill="none" stroke="#9A6D1B" strokeWidth="1" opacity="0.5" />
          <circle cx="400" cy="285" r="130" fill="none" stroke="#9A6D1B" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="400" cy="285" r="88" fill="#E6D7BC" stroke="#241A12" strokeWidth="1.2" />
          <polygon points="400,210 465,335 335,335" fill="none" stroke="#241A12" strokeWidth="1.5" />
          <line x1="120" y1="285" x2="680" y2="285" stroke="#9A6D1B" strokeWidth="0.8" opacity="0.6" />
          <text x="70" y="72" fill="#241A12" fontSize="14" fontFamily="Cormorant Garamond, serif" fontWeight="600" letterSpacing="3">
            HERITAGE ARCHIVE PLATE · {title.toUpperCase()}
          </text>
          <text x="70" y="515" fill="#5C4938" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
            Kemet Guide Architectural & Cartographic Documentation Series
          </text>
        </svg>
      );
  }
};
