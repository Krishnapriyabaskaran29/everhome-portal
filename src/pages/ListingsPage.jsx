import { useMemo, useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Building2,
  ArrowUpRight,
  ArrowLeft,
  Users,
  Search,
  Heart,
  Check,
  X,
  Share2,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const TN_AREAS = {
  Ariyalur: ["Ariyalur Town", "Jayankondam", "Sendurai", "Udayarpalayam", "Andimadam"],
  Chengalpattu: ["Chengalpattu Town", "Tambaram", "Chromepet", "Pallavaram", "Guduvancheri", "Maraimalai Nagar", "Vandalur", "Mahindra World City"],
  Chennai: ["Velachery", "Guindy", "Thoraipakkam (OMR)", "Adyar", "Anna Nagar", "T. Nagar", "Mylapore", "Tambaram", "Porur", "Sholinganallur", "Perungudi", "Pallikaranai", "Besant Nagar", "Kodambakkam", "Nungambakkam", "Chromepet", "Seruseri","Egmore","Kilpauk","Tirumangalam","Arumbakkam","Koyembedu","Ashok Nagar"],
  Coimbatore: ["RS Puram", "Peelamedu", "Gandhipuram", "Saibaba Colony", "Ramanathapuram", "Singanallur", "Vadavalli", "Kuniyamuthur", "Sundarapuram", "Thudiyalur"],
  Cuddalore: ["Cuddalore Town", "Chidambaram", "Panruti", "Neyveli", "Vriddhachalam", "Bhuvanagiri"],
  Dharmapuri: ["Dharmapuri Town", "Palacode", "Pennagaram", "Harur", "Pappireddipatti"],
  Dindigul: ["Dindigul Town", "Palani", "Kodaikanal", "Oddanchatram", "Natham", "Nilakottai"],
  Erode: ["Perundurai Road", "Sampath Nagar", "Veerappanchatram", "Thindal", "Surampatti", "Solar", "Brough Road", "Moolapalayam", "Villarasampatti", "Chithode"],
  Kallakurichi: ["Kallakurichi Town", "Sankarapuram", "Tirukoilur", "Ulundurpet", "Chinnasalem"],
  Kanchipuram: ["Kanchipuram Town", "Sriperumbudur", "Oragadam", "Walajabad", "Uthiramerur", "Kundrathur"],
  Kanyakumari: ["Nagercoil", "Kanyakumari Town", "Marthandam", "Padmanabhapuram", "Colachel", "Kuzhithurai"],
  Karur: ["Karur Town", "Kulithalai", "Manapparai", "Aravakurichi", "Krishnarayapuram"],
  Krishnagiri: ["Krishnagiri Town", "Hosur", "Denkanikottai", "Pochampalli", "Uthangarai", "Anchetty"],
  Madurai: ["Anna Nagar", "KK Nagar", "Villapuram", "Thirunagar", "Kochadai", "Simmakkal", "Tallakulam", "K. Pudur", "Iyer Bungalow", "Vandiyur"],
  Mayiladuthurai: ["Mayiladuthurai Town", "Sirkazhi", "Kuthalam", "Tharangambadi", "Poompuhar"],
  Nagapattinam: ["Nagapattinam Town", "Vedaranyam", "Kilvelur", "Thirukkuvalai", "Nagore"],
  Namakkal: ["Namakkal Town", "Rasipuram", "Tiruchengode", "Komarapalayam", "Paramathi Velur"],
  Nilgiris: ["Ooty", "Coonoor", "Kotagiri", "Gudalur", "Wellington", "Avalanche"],
  Perambalur: ["Perambalur Town", "Kunnam", "Veppanthattai", "Alathur"],
  Pudukkottai: ["Pudukkottai Town", "Aranthangi", "Karaikudi", "Thirumayam", "Gandarvakottai"],
  Ramanathapuram: ["Ramanathapuram Town", "Rameswaram", "Paramakudi", "Kilakarai", "Mudukulathur"],
  Ranipet: ["Ranipet Town", "Arakkonam", "Arcot", "Walajapet", "Sholinghur", "Nemili"],
  Salem: ["Fairlands", "Hasthampatti", "Suramangalam", "Shevapet", "Ammapet", "Kondalampatti", "Narayan Nagar", "Alagapuram", "Five Roads", "Jagir Ammapalayam"],
  Sivaganga: ["Sivaganga Town", "Karaikudi", "Devakottai", "Manamadurai", "Tirupathur"],
  Tenkasi: ["Tenkasi Town", "Sankarankovil", "Kadayanallur", "Shenkottai", "Alangulam"],
  Thanjavur: ["Medical College Road", "Anna Nagar", "Nanjikottai", "Old Bus Stand", "New Bus Stand", "Pillaiyarpatti", "Raja Serfoji", "Vallam", "Thiruvaiyaru", "Kumbakonam"],
  Theni: ["Theni Town", "Periyakulam", "Bodinayakanur", "Cumbum", "Andipatti"],
  Thoothukudi: ["Thoothukudi Town", "Tiruchendur", "Kovilpatti", "Kayalpattinam", "Ettayapuram"],
  Tiruchirappalli: ["Thillai Nagar", "Srirangam", "K.K. Nagar", "Cantonment", "Woraiyur", "Ariyamangalam", "Kattur", "Edamalaipatti Pudur", "BHEL Township", "Samayapuram"],
  Tirunelveli: ["Palayamkottai", "Town", "Melapalayam", "Vannarpettai", "Pettai", "Kokkirakulam", "Perumalpuram", "Thachanallur", "Nanguneri"],
  Tirupathur: ["Tirupathur Town", "Vaniyambadi", "Ambur", "Jolarpet", "Kandili"],
  Tiruppur: ["Avinashi Road", "PN Road", "Dharapuram Road", "Kangayam", "Palladam", "Udumalaipettai", "Avinashi"],
  Tiruvallur: ["Tiruvallur Town", "Avadi", "Poonamallee", "Ambattur", "Pattabiram", "Thiruninravur", "Ponneri", "Puliyamangalam","Arakkonam"],
  Tiruvannamalai: ["Tiruvannamalai Town", "Arni", "Cheyyar", "Polur", "Chengam", "Vandavasi"],
  Tiruvarur: ["Tiruvarur Town", "Mannargudi", "Thiruthuraipoondi", "Nannilam", "Kudavasal"],
  Vellore: ["Katpadi", "Sathuvachari", "Bagayam", "Gandhi Nagar", "Kaspa", "Thorapadi", "Sainathapuram", "Allapuram", "Adukkamparai", "Konavattam"],
  Viluppuram: ["Viluppuram Town", "Tindivanam", "Gingee", "Villupuram", "Marakkanam", "Vanur"],
  Virudhunagar: ["Virudhunagar Town", "Rajapalayam", "Sivakasi", "Aruppukkottai", "Sattur", "Srivilliputhur"],
};

const ALL_DISTRICTS = Object.keys(TN_AREAS);

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80";

const SAMPLE_VERIFIED_PROPERTIES = [
  {
    id: "sample-hostel-girls-1",
    title: "Sri Meenakshi Ladies Hostel & PG",
    category: "Hostels",
    gender: "Girls",
    city: "Chennai",
    area: "Velachery",
    location: "Velachery, Chennai",
    price: 7500,
    status: "approved",
    verified: true,
    ownerName: "Kavitha Sundar",
    ownerPhone: "9840123401",
    description:
      "24/7 biometric security, homely South Indian meals, Wi-Fi, and walking distance to Velachery MRTS & IT parks.",
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-hostel-boys-1",
    title: "OMR Tech Park Boys Hostel",
    category: "Hostels",
    gender: "Boys",
    city: "Chennai",
    area: "Thoraipakkam, OMR",
    location: "Thoraipakkam, OMR, Chennai",
    price: 6800,
    status: "approved",
    verified: true,
    ownerName: "Sundar Raj",
    ownerPhone: "9840123456",
    description:
      "2-sharing & 3-sharing AC/Non-AC rooms with 3-time food, high-speed fiber Wi-Fi, and two-wheeler parking.",
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-rental-1",
    title: "Spacious 2 BHK Family Rental Home",
    category: "Rental Home",
    city: "Coimbatore",
    area: "RS Puram",
    location: "RS Puram, Coimbatore",
    price: 16500,
    status: "approved",
    verified: true,
    ownerName: "Karthikeyan M",
    ownerPhone: "9842211223",
    description:
      "Patta-verified east-facing 2 BHK ground floor house with covered car parking, borewell + corporation water, and modular kitchen.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-rental-2",
    title: "Modern 3 BHK Independent Villa",
    category: "Rental Home",
    city: "Madurai",
    area: "Anna Nagar",
    location: "Anna Nagar, Madurai",
    price: 22000,
    status: "approved",
    verified: true,
    ownerName: "Ramesh Babu",
    ownerPhone: "9843099887",
    description:
      "Newly painted independent family residence in a quiet residential street near schools, hospitals, and supermarkets.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-bachelor-boys-1",
    title: "Guindy Metro Bachelor Sharing Flat",
    category: "Bachelor Sharing Rooms",
    gender: "Boys",
    city: "Chennai",
    area: "Guindy",
    location: "Guindy, Chennai",
    price: 5500,
    status: "approved",
    verified: true,
    ownerName: "Prakash N",
    ownerPhone: "9840987654",
    description:
      "Furnished shared rooms for working bachelors with cots, wardrobes, washing machine, and zero owner interference.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sample-bachelor-girls-1",
    title: "Peelamedu Women's Bachelor Sharing Apartment",
    category: "Bachelor Sharing Rooms",
    gender: "Girls",
    city: "Coimbatore",
    area: "Peelamedu",
    location: "Peelamedu, Coimbatore",
    price: 6000,
    status: "approved",
    verified: true,
    ownerName: "Deepa Lakshmi",
    ownerPhone: "9842255667",
    description:
      "Bright 2-sharing apartment rooms for female IT professionals & students near TIDEL Park Coimbatore.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  },
];

const CATEGORIES = ["All", "Hostels", "Rental Home", "Bachelor Sharing Rooms"];

function normalizeCategory(item) {
  const raw = (
    item.category ||
    item.type ||
    item.propertyType ||
    item.stayType ||
    ""
  )
    .toString()
    .toLowerCase();

  if (raw.includes("bachelor")) return "Bachelor Sharing Rooms";
  if (raw.includes("hostel") || raw.includes("pg")) return "Hostels";
  if (
    raw.includes("rental") ||
    raw.includes("home") ||
    raw.includes("house") ||
    raw.includes("flat") ||
    raw.includes("apartment")
  ) {
    return "Rental Home";
  }
  return item.category || item.type || "Rental Home";
}

function normalizeGender(item) {
  const raw = (item.gender || item.forGender || item.hostelFor || "")
    .toString()
    .toLowerCase();
  if (raw.includes("girl") || raw.includes("female") || raw.includes("ladies")) return "Girls";
  if (raw.includes("boy") || raw.includes("male") || raw.includes("gents")) return "Boys";
  return "";
}

// --- SHARE HELPER ---
async function shareProperty(property, categoryLabel, genderLabel) {
  const propertyUrl = `${window.location.origin}/property/${property.id}`;
  const priceText = `₹${Number(property.price || property.rent || 0).toLocaleString("en-IN")}`;
  const catText = categoryLabel + (genderLabel ? ` (${genderLabel})` : "");

  const shareText = `🏠 ${property.title}\n📍 ${property.location || property.city || "Tamil Nadu"}\n💰 ${priceText} / month\n🛏️ ${catText}\n\n${property.description || "Verified property on EverHome."}`;

  // 1. Try native share (mobile + modern desktop)
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({
        title: property.title,
        text: shareText,
        url: propertyUrl,
      });
      return;
    } catch (err) {
      if (err.name === "AbortError") return; // user cancelled
      console.warn("navigator.share failed, falling back:", err);
    }
  }

  // 2. Try clipboard
  try {
    const fullText = `${shareText}\n\n👉 ${propertyUrl}`;
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(fullText);
      alert("✅ Property details + link copied! Paste it anywhere (WhatsApp, Telegram, etc.) to share.");
      return;
    }
    // Fallback for insecure contexts (http://)
    const textarea = document.createElement("textarea");
    textarea.value = fullText;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    alert("✅ Property details + link copied! Paste it anywhere to share.");
    return;
  } catch (err) {
    console.warn("Clipboard failed:", err);
  }

  // 3. Last resort
  alert(`Share this property:\n\n${shareText}\n\nLink: ${propertyUrl}`);
}
// --------------------

export default function ListingsPage() {
  const { properties, savedProperties, toggleSaveProperty, compareList, toggleCompare } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "All";
  const activeGender = searchParams.get("gender") || "";
  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  const [priceRange, setPriceRange] = useState([
    Number(searchParams.get("minPrice")) || 1000,
    Number(searchParams.get("maxPrice")) || 25000,
  ]);

  const handleMinPriceChange = (e) => {
    const value = Math.min(Number(e.target.value), priceRange[1] - 500);
    setPriceRange([value, priceRange[1]]);
    updatePriceParams(value, priceRange[1]);
  };

  const handleMaxPriceChange = (e) => {
    const value = Math.max(Number(e.target.value), priceRange[0] + 500);
    setPriceRange([priceRange[0], value]);
    updatePriceParams(priceRange[0], value);
  };

  const updatePriceParams = (min, max) => {
    const next = new URLSearchParams(searchParams);
    if (min > 1000) next.set("minPrice", min);
    else next.delete("minPrice");
    if (max < 25000) next.set("maxPrice", max);
    else next.delete("maxPrice");
    setSearchParams(next);
  };

  const suggestions = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return [];

    const matchedDistricts = ALL_DISTRICTS.filter((d) =>
      d.toLowerCase().includes(q)
    );

    const matchedAreas = [];
    Object.entries(TN_AREAS).forEach(([district, areas]) => {
      areas.forEach((area) => {
        if (area.toLowerCase().includes(q)) {
          matchedAreas.push({ district, area });
        }
      });
    });

    return [
      ...matchedDistricts.map((d) => ({ type: "district", label: d })),
      ...matchedAreas.map((a) => ({
        type: "area",
        label: `${a.area}, ${a.district}`,
        value: a.area,
      })),
    ].slice(0, 8);
  }, [searchInput]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const applySuggestion = (item) => {
    const value = item.type === "district" ? item.label : item.value;
    setSearchInput(value);
    setShowSuggestions(false);

    const next = new URLSearchParams(searchParams);
    if (value) next.set("search", value);
    else next.delete("search");
    setSearchParams(next);
  };

  const clearSearch = () => {
    setSearchInput("");
    setShowSuggestions(false);
    const next = new URLSearchParams(searchParams);
    next.delete("search");
    setSearchParams(next);
  };

  const [showCompareModal, setShowCompareModal] = useState(false);

  const verifiedProperties = useMemo(() => {
    const contextApproved = (properties || []).filter(
      (p) => p.status === "approved" || p.verified === true
    );
    const existingIds = new Set(contextApproved.map((p) => p.id));
    const merged = [
      ...contextApproved,
      ...SAMPLE_VERIFIED_PROPERTIES.filter((s) => !existingIds.has(s.id)),
    ];
    return merged;
  }, [properties]);

  const filteredListings = useMemo(() => {
    return verifiedProperties.filter((item) => {
      const itemCat = normalizeCategory(item);
      if (activeCategory !== "All" && itemCat.toLowerCase() !== activeCategory.toLowerCase()) {
        return false;
      }
      if (
        (activeCategory === "Hostels" || activeCategory === "Bachelor Sharing Rooms") &&
        activeGender &&
        activeGender !== "All"
      ) {
        const itemGender = normalizeGender(item);
        if (itemGender && itemGender.toLowerCase() !== activeGender.toLowerCase()) {
          return false;
        }
      }
      if (searchQuery) {
        const haystack = [
          item.location, item.city, item.area, item.locality, item.address, item.title, item.description,
        ].filter(Boolean).join(" ").toLowerCase();
        if (!haystack.includes(searchQuery)) return false;
      }
      const itemPrice = Number(item.price || item.rent || 0);
      if (itemPrice < priceRange[0] || itemPrice > priceRange[1]) return false;
      return true;
    });
  }, [verifiedProperties, activeCategory, activeGender, searchQuery, priceRange]);

  const handleSelectCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
      next.delete("gender");
    } else {
      next.set("category", cat);
      if (cat === "Rental Home") next.delete("gender");
    }
    setSearchParams(next);
  };

  const handleSelectGender = (g) => {
    const next = new URLSearchParams(searchParams);
    if (!g || g === "All") next.delete("gender");
    else next.set("gender", g);
    setSearchParams(next);
  };

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815]">
      {/* Top Editorial Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 md:pt-28 md:pb-12 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="w-full flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <span className="px-4 py-1.5 rounded-full border border-[#f5f2eb]/40 text-[11px] font-medium tracking-wide">
              Admin Verified Only
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
                EverHome • Tamil Nadu
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815] mt-1">
                {activeCategory === "All" ? "Verified Stays & Land" : activeCategory}
                {activeGender &&
                (activeCategory === "Hostels" || activeCategory === "Bachelor Sharing Rooms")
                  ? ` — ${activeGender}`
                  : ""}
              </h1>
            </div>
            <div className="text-xs font-medium text-[#f5f2eb]/90">
              Showing <span className="text-[#191815] font-bold">{filteredListings.length}</span>{" "}
              matching {filteredListings.length === 1 ? "property" : "properties"}
              {searchQuery ? ` for "${searchParams.get("search")}"` : ""}
            </div>
          </div>

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => {
                  const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                        isSelected
                          ? "bg-[#191815] text-[#f5f2eb] shadow-sm"
                          : "bg-[#f5f2eb]/90 hover:bg-white text-[#191815]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {(activeCategory === "Hostels" || activeCategory === "Bachelor Sharing Rooms") && (
                <div className="flex items-center gap-1.5 bg-[#191815]/20 p-1 rounded-full">
                  {["All", "Girls", "Boys"].map((g) => {
                    const active =
                      (g === "All" && !activeGender) ||
                      activeGender.toLowerCase() === g.toLowerCase();
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => handleSelectGender(g)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                          active
                            ? "bg-[#f5f2eb] text-[#191815]"
                            : "text-[#f5f2eb] hover:bg-[#191815]/20"
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="w-full lg:w-auto lg:max-w-md flex flex-col gap-1 bg-[#191815]/20 p-2.5 rounded-2xl">
              <div className="flex items-center justify-between text-xs font-medium text-[#f5f2eb]">
                <span>Price Range</span>
                <span className="font-bold text-[#191815] bg-[#f5f2eb] px-2 py-0.5 rounded-md">
                  ₹{priceRange[0].toLocaleString("en-IN")} - ₹{priceRange[1].toLocaleString("en-IN")}
                </span>
              </div>
              <div className="relative flex items-center h-6">
                <div className="absolute w-full h-1.5 bg-[#191815]/40 rounded-full" />
                <div
                  className="absolute h-1.5 bg-[#f5f2eb] rounded-full"
                  style={{
                    left: `${((priceRange[0] - 1000) / (25000 - 1000)) * 100}%`,
                    right: `${100 - ((priceRange[1] - 1000) / (25000 - 1000)) * 100}%`,
                  }}
                />
                <input
                  type="range"
                  min="1000"
                  max="25000"
                  step="500"
                  value={priceRange[0]}
                  onChange={handleMinPriceChange}
                  className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#f5f2eb] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#191815] [&::-webkit-slider-thumb]:cursor-pointer z-20"
                />
                <input
                  type="range"
                  min="1000"
                  max="25000"
                  step="500"
                  value={priceRange[1]}
                  onChange={handleMaxPriceChange}
                  className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#f5f2eb] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#191815] [&::-webkit-slider-thumb]:cursor-pointer z-20"
                />
              </div>
            </div>

            {/* RIGHT: Search Bar with Auto-Suggestions */}
            <div className="relative w-full lg:w-80 shrink-0" ref={searchRef}>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-[#8c8478]" />
                </div>
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search city, area, or property..."
                  className="w-full pl-11 pr-10 py-[11px] rounded-full bg-[#f5f2eb] text-[#191815] text-xs font-medium placeholder-[#8c8478] focus:outline-none focus:ring-2 focus:ring-[#191815] shadow-sm transition"
                />
                {searchInput && (
                  <button
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8c8478] hover:text-[#191815]"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white border border-[#191815]/10 rounded-2xl shadow-xl overflow-hidden z-30">
                  <div className="max-h-72 overflow-y-auto">
                    {suggestions.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => applySuggestion(item)}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#f4f1ea] transition flex items-center gap-2 text-xs text-[#191815] border-b border-[#191815]/5 last:border-b-0"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#8c8478] shrink-0" />
                        <span className="font-medium">
                          {item.type === "district" ? (
                            <strong>{item.label}</strong>
                          ) : (
                            <>
                              <strong>{item.value}</strong>
                              <span className="text-[#6e675d]">, {item.label.split(", ")[1]}</span>
                            </>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Listings Grid */}
      <section className="w-full px-6 md:px-12 py-10 pb-28">
        {filteredListings.length === 0 ? (
          <div className="w-full rounded-3xl bg-white/80 border border-[#191815]/10 p-10 text-center space-y-4">
            <p className="text-lg font-bold text-[#191815]">
              No verified {activeCategory === "All" ? "properties" : activeCategory.toLowerCase()}{" "}
              found yet
            </p>
            <p className="text-xs text-[#6e675d] max-w-md mx-auto">
              Only properties approved by Admin appear here. Switch category above or approve
              submitted owner listings in the Admin screen.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="px-5 py-2.5 rounded-xl bg-[#191815] text-[#f5f2eb] text-xs font-medium hover:bg-black transition"
              >
                Show All Verified
              </button>
              <Link
                to="/home"
                className="px-5 py-2.5 rounded-xl bg-[#e6e0d4] text-[#191815] text-xs font-medium hover:bg-[#dcd4c4] transition"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => {
              const catLabel = normalizeCategory(item);
              const genderLabel = normalizeGender(item);

              return (
                <Link
                  key={item.id}
                  to={`/property/${item.id}`}
                  className="group rounded-3xl bg-white border border-[#191815]/10 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 bg-[#e6e0d4] overflow-hidden">
                      <img
                        src={item.image || FALLBACK_IMAGE}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#191815]/85 text-[#f5f2eb] text-[11px] font-medium backdrop-blur-xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verified</span>
                      </span>
                      {genderLabel && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8c8478] text-[#f5f2eb] text-[11px] font-medium">
                          <Users className="w-3 h-3" />
                          <span>{genderLabel}</span>
                        </span>
                      )}

                      <button
                        onClick={(e) => {
                          e.preventDefault(); 
                          e.stopPropagation();
                          toggleSaveProperty(item.id);
                        }}
                        className="absolute bottom-3 right-3 z-10 p-2.5 rounded-full bg-white/95 hover:bg-white shadow-lg transition hover:scale-110"
                        aria-label="Save Property"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            savedProperties?.includes(item.id)
                              ? "fill-rose-500 text-rose-500" 
                              : "text-slate-600"             
                          }`}
                        />
                      </button>
                    </div>
                                        <div className="p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-[#6e675d] font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{item.location || item.city || item.area || "Tamil Nadu"}</span>
                      </div>
                      <h2 className="text-lg font-bold text-[#191815] line-clamp-1">
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="text-xs text-[#524e46] line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[#191815]/10 flex items-center justify-between gap-2 bg-[#faf8f4]">
                    <div className="shrink-0">
                      <span className="text-sm font-bold text-[#191815]">
                        ₹{Number(item.price || item.rent || 0).toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] text-[#6e675d] ml-1">
                        {catLabel === "Rental Home" ? "/mo" : "/bed"}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#191815] shrink-0">
                      <Building2 className="w-3.5 h-3.5 text-[#8c8478]" />
                      <span>{catLabel}</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCompare(item.id);
                      }}
                      className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-semibold transition shrink-0 ${
                        compareList.includes(item.id)
                          ? "bg-[#191815] text-[#f5f2eb]"
                          : "bg-white border border-[#191815]/20 text-[#191815] hover:bg-[#f4f1ea]"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-sm flex items-center justify-center border ${
                        compareList.includes(item.id) ? "border-[#f5f2eb]" : "border-[#191815]/40"
                      }`}>
                        {compareList.includes(item.id) && <Check className="w-2.5 h-2.5" />}
                      </div>
                      <span>Compare</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        shareProperty(item, catLabel, genderLabel);
                      }}
                      className="p-1.5 rounded-lg bg-white border border-[#191815]/20 text-[#191815] hover:bg-[#f4f1ea] transition shrink-0"
                      aria-label="Share Property"
                      title="Share Property"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Floating Compare Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-2xl">
          <div className="bg-[#191815] text-[#f5f2eb] rounded-full shadow-2xl p-2 pr-3 flex items-center justify-between gap-3 border border-white/10">
            <div className="flex items-center gap-2 overflow-x-auto pl-2 py-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c8478] shrink-0">
                Compare ({compareList.length}/3)
              </span>
              {compareList.map((id) => {
                const item = verifiedProperties.find((p) => p.id === id);
                if (!item) return null;
                return (
                  <div key={id} className="relative shrink-0 mr-1.5 mt-1">
                    <img
                      src={item.image || FALLBACK_IMAGE}
                      alt={item.title}
                      className="w-9 h-9 rounded-full object-cover border-2 border-[#191815]"
                    />
                    <button
                      onClick={() => toggleCompare(id)}
                      className="absolute -top-1.5 -right-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-1 shadow-md border-2 border-[#191815] transition hover:scale-110 flex items-center justify-center"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setShowCompareModal(true)}
              className="px-4 py-1.5 rounded-full bg-[#f5f2eb] hover:bg-white text-[#191815] text-[11px] font-bold transition whitespace-nowrap"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#191815]/10 bg-[#f4f1ea]">
              <h2 className="text-xl font-bold text-[#191815]">Compare Properties</h2>
              <button
                onClick={() => setShowCompareModal(false)}
                className="p-2 rounded-full hover:bg-[#191815]/10 transition"
              >
                <X className="w-5 h-5 text-[#191815]" />
              </button>
            </div>
            <div className="overflow-auto p-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-4 border-b border-[#191815]/10 w-32 text-xs font-bold uppercase text-[#6e675d]">
                      Feature
                    </th>
                    {compareList.map((id) => {
                      const item = verifiedProperties.find((p) => p.id === id);
                      if (!item) return null;
                      return (
                        <th key={id} className="p-4 border-b border-[#191815]/10 align-top min-w-[200px]">
                          <img
                            src={item.image || FALLBACK_IMAGE}
                            alt={item.title}
                            className="w-full h-32 object-cover rounded-xl mb-3"
                          />
                          <div className="text-sm font-bold text-[#191815] line-clamp-2">
                            {item.title}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="text-sm text-[#191815]">
                  <tr>
                    <td className="p-4 border-b border-[#191815]/5 font-bold text-xs text-[#6e675d]">Price</td>
                    {compareList.map((id) => {
                      const item = verifiedProperties.find((p) => p.id === id);
                      return (
                        <td key={id} className="p-4 border-b border-[#191815]/5 font-bold text-emerald-700">
                          ₹{Number(item?.price || item?.rent || 0).toLocaleString("en-IN")}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-4 border-b border-[#191815]/5 font-bold text-xs text-[#6e675d]">Location</td>
                    {compareList.map((id) => {
                      const item = verifiedProperties.find((p) => p.id === id);
                      return (
                        <td key={id} className="p-4 border-b border-[#191815]/5 text-xs">
                          {item?.location || item?.city || "N/A"}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-4 border-b border-[#191815]/5 font-bold text-xs text-[#6e675d]">Category</td>
                    {compareList.map((id) => {
                      const item = verifiedProperties.find((p) => p.id === id);
                      return (
                        <td key={id} className="p-4 border-b border-[#191815]/5 text-xs">
                          {normalizeCategory(item || {})}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-4 border-b border-[#191815]/5 font-bold text-xs text-[#6e675d]">Gender</td>
                    {compareList.map((id) => {
                      const item = verifiedProperties.find((p) => p.id === id);
                      return (
                        <td key={id} className="p-4 border-b border-[#191815]/5 text-xs">
                          {normalizeGender(item || {}) || "N/A"}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}