import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { ShieldCheck, MapPin, Heart, Building2 } from "lucide-react";

export default function SavedPropertiesPage() {
  const { properties, savedProperties, toggleSaveProperty } = useApp();

  // Filter properties based on saved IDs
  const savedListings = properties.filter((p) => savedProperties.includes(p.id));

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Your Saved Properties</h1>
          <p className="text-sm text-[#6e675d] mt-1">
            Keep track of the stays you love.
          </p>
        </div>

        {savedListings.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-[#191815]/10">
            <Heart className="w-10 h-10 text-[#8c8478] mx-auto mb-3" />
            <p className="font-bold text-lg">No saved properties yet.</p>
            <Link to="/properties" className="text-indigo-600 underline text-sm mt-2 inline-block">
              Browse Verified Listings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedListings.map((item) => (
              <div
                key={item.id}
                className="relative group rounded-3xl bg-white border border-[#191815]/10 overflow-hidden shadow-sm hover:shadow-xl transition"
              >
                <Link to={`/property/${item.id}`}>
                  <div className="relative h-56 bg-[#e6e0d4] overflow-hidden">
                    <img
                      src={item.image || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#191815]/85 text-[#f5f2eb] text-[11px] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified</span>
                    </span>
                    {/* Bottom-Right: Heart Icon */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSaveProperty(item.id);
                      }}
                      className="absolute bottom-3 right-3 z-10 p-2.5 rounded-full bg-white/95 hover:bg-white shadow-lg transition hover:scale-110"
                    >
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                    </button>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-[#6e675d] font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location || item.city || "Tamil Nadu"}</span>
                    </div>
                    <h2 className="text-lg font-bold line-clamp-1">{item.title}</h2>
                  </div>
                  <div className="px-5 py-4 border-t border-[#191815]/10 flex items-center justify-between bg-[#faf8f4]">
                    <span className="text-sm font-bold">
                      ₹{Number(item.price || item.rent || 0).toLocaleString("en-IN")}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      <Building2 className="w-3.5 h-3.5 text-[#8c8478]" />
                      <span>{item.category}</span>
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}