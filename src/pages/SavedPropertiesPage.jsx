// import { Link } from "react-router-dom";
// import { useApp } from "../context/AppContext";
// import { ShieldCheck, MapPin, Heart, Building2 } from "lucide-react";

// export default function SavedPropertiesPage() {
//   const { properties, savedProperties, toggleSaveProperty } = useApp();

//   // Filter properties based on saved IDs
//   const savedListings = properties.filter((p) => savedProperties.includes(p.id));

//   return (
//     <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-16">
      
//       {/* Top Warm Stone Editorial Banner */}
//       <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 md:pt-28 md:pb-12 rounded-b-[40px] md:rounded-b-[56px]">
//         <div className="max-w-6xl mx-auto text-center space-y-4">
//           <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/35 text-[11px] font-medium tracking-wide text-[#f5f2eb]">
//             <Heart className="w-3.5 h-3.5 text-rose-300" />
//             <span>Your Personal Wishlist</span>
//           </div>

//           <h1
//             className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#191815]"
//             style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
//           >
//             Saved Properties
//           </h1>

//           <p className="text-xs sm:text-sm text-[#f5f2eb]/90 max-w-2xl mx-auto leading-relaxed">
//             Keep track of the verified homes, hostels, and bachelor rooms you love. 
//             Compare your favorites and contact owners when you're ready.
//           </p>
//         </div>
//       </section>

//       {/* Main Content Area */}
//       <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10">
//         {savedListings.length === 0 ? (
//           <div className="bg-white rounded-3xl p-10 text-center border border-[#191815]/10 shadow-sm space-y-3">
//             <Heart className="w-12 h-12 text-[#8c8478] mx-auto mb-2" />
//             <p className="font-bold text-lg text-[#191815]">No saved properties yet.</p>
//             <p className="text-xs text-[#524e46]">
//               Start exploring verified stays and tap the heart to save them here.
//             </p>
//             <Link 
//               to="/properties" 
//               className="inline-block mt-2 px-6 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
//             >
//               Browse Verified Listings
//             </Link>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {savedListings.map((item) => (
//               <div
//                 key={item.id}
//                 className="relative group rounded-3xl bg-white border border-[#191815]/10 overflow-hidden shadow-sm hover:shadow-xl transition"
//               >
//                 <Link to={`/property/${item.id}`}>
//                   <div className="relative h-56 bg-[#e6e0d4] overflow-hidden">
//                     <img
//                       src={item.image || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"}
//                       alt={item.title}
//                       className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
//                     />
                    
//                     {/* Top-Left: Verified Badge */}
//                     <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#191815]/85 text-[#f5f2eb] text-[11px] font-medium">
//                       <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
//                       <span>Verified</span>
//                     </span>

//                     {/* Bottom-Right: Heart Icon */}
//                     <button
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         toggleSaveProperty(item.id);
//                       }}
//                       className="absolute bottom-3 right-3 z-10 p-2.5 rounded-full bg-white/95 hover:bg-white shadow-lg transition hover:scale-110"
//                     >
//                       <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
//                     </button>
//                   </div>
                  
//                   <div className="p-5 space-y-2">
//                     <div className="flex items-center gap-1.5 text-xs text-[#6e675d] font-medium">
//                       <MapPin className="w-3.5 h-3.5" />
//                       <span>{item.location || item.city || "Tamil Nadu"}</span>
//                     </div>
//                     <h2 className="text-lg font-bold line-clamp-1">{item.title}</h2>
//                   </div>
                  
//                   <div className="px-5 py-4 border-t border-[#191815]/10 flex items-center justify-between bg-[#faf8f4]">
//                     <span className="text-sm font-bold">
//                       ₹{Number(item.price || item.rent || 0).toLocaleString("en-IN")}
//                     </span>
//                     <span className="inline-flex items-center gap-1 text-xs font-medium">
//                       <Building2 className="w-3.5 h-3.5 text-[#8c8478]" />
//                       <span>{item.category}</span>
//                     </span>
//                   </div>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { ShieldCheck, MapPin, Heart, Building2 } from "lucide-react";

export default function SavedPropertiesPage() {
  const { properties, savedProperties, toggleSaveProperty } = useApp();

  const savedListings = properties.filter((p) => savedProperties.includes(p.id));

  return (
    <div className="w-full min-h-screen bg-[#f4f1ea] text-[#191815] pb-14">
      {/* Compact Warm Stone Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-10 pb-8 rounded-b-[32px] md:rounded-b-[40px] shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#191815]/25 border border-[#f5f2eb]/30 text-[11px] font-medium text-[#f5f2eb]">
              <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
              <span>Your Personal Wishlist</span>
            </div>
            <h1
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#191815]"
              style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
            >
              Saved Properties
            </h1>
            <p className="text-xs text-[#f5f2eb]/90 max-w-xl">
              Keep track of the verified homes, hostels, and bachelor rooms you love.
            </p>
          </div>

          <Link
            to="/properties"
            className="px-4 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold shadow-sm transition"
          >
            + Browse More Stays
          </Link>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        {savedListings.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-[#191815]/10 shadow-sm space-y-3">
            <Heart className="w-12 h-12 text-[#8c8478] mx-auto mb-2" />
            <p className="font-bold text-lg text-[#191815]">No saved properties yet.</p>
            <p className="text-xs text-[#524e46]">
              Start exploring verified stays and tap the heart to save them here.
            </p>
            <Link
              to="/properties"
              className="inline-block mt-2 px-6 py-2.5 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold transition"
            >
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
                      src={
                        item.image ||
                        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />

                    {/* Top-Left: Verified Badge */}
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#191815]/85 text-[#f5f2eb] text-[11px] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified</span>
                    </span>

                    {/* Bottom-Right: Heart Icon */}
                    <button
                      type="button"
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
