// import { useState, useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import {
//   FileCheck2,
//   ImagePlus,
//   ArrowLeft,
//   ShieldCheck,
//   Send,
//   Wifi,
//   Droplets,
//   Flame,
//   Check,
// } from "lucide-react";
// import { useApp } from "../context/AppContext";

// const CATEGORIES = [
//   { label: "Rented Home", value: "Rental Home" },
//   { label: "Hostel (Boys/Girls)", value: "Hostels" },
//   { label: "Bachelor Room", value: "Bachelor Sharing Rooms" },
//   { label: "House for Sale", value: "House for Sale" },
// ];

// export default function PostPropertyPage() {
//   const { currentUser, properties, addProperty } = useApp();
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();
//   const editId = searchParams.get("edit");

//   const [category, setCategory] = useState("Rental Home");
//   const [gender, setGender] = useState("Girls");
//   const [title, setTitle] = useState("");
//   const [price, setPrice] = useState("");

//   // Rented Home / Bachelor / Sale fields
//   const [bhkType, setBhkType] = useState("3 BHK");
//   const [floorNumber, setFloorNumber] = useState("1st Floor");
//   const [furnishing, setFurnishing] = useState("Semi-Furnished");
//   const [furnishingDetails, setFurnishingDetails] = useState("");
//   const [parking, setParking] = useState("Bike & Car Parking");
//   const [nearbyLandmarks, setNearbyLandmarks] = useState("");

//   // Hostel (Boys / Girls) fields & Hostel-only facilities
//   const [sharingType, setSharingType] = useState("2 Sharing");
//   const [foodIncluded, setFoodIncluded] = useState("3 Meals Included");
//   const [curfewTiming, setCurfewTiming] = useState("10:00 PM Gate Timing");
//   const [safetyFeatures, setSafetyFeatures] = useState("24/7 Warden & CCTV");
//   const [hasWifi, setHasWifi] = useState(true);
//   const [hasWater247, setHasWater247] = useState(true);
//   const [hasHeater, setHasHeater] = useState(true);

//   // Bachelor Room occupancy fields
//   const [totalCapacity, setTotalCapacity] = useState("4");
//   const [occupiedMembers, setOccupiedMembers] = useState("3");

//   // Common Location & Contact
//   const [city, setCity] = useState("Chennai");
//   const [locality, setLocality] = useState("");
//   const [ownerPhone, setOwnerPhone] = useState(
//     currentUser?.phone || "9840123456"
//   );
//   const [address, setAddress] = useState("");
//   const [description, setDescription] = useState("");
//   const [pattaFileName, setPattaFileName] = useState("");
//   const [photoPreview, setPhotoPreview] = useState("");
//   const [visitingHours, setVisitingHours] = useState("All Days (10 AM - 6 PM)");

//   const vacantSpots = Math.max(
//     0,
//     (Number(totalCapacity) || 0) - (Number(occupiedMembers) || 0)
//   );

//   useEffect(() => {
//     if (!editId || !Array.isArray(properties)) return;
//     const existing = properties.find((p) => String(p.id) === String(editId));
//     if (existing) {
//       if (existing.category) setCategory(existing.category);
//       setTitle(existing.title || "");
//       setPrice(existing.price || existing.rent || "");
//       setCity(existing.city || "Chennai");
//       setLocality(existing.area || "");
//       setAddress(existing.address || existing.location || "");
//       setDescription(existing.description || "");
//       if (existing.gender) setGender(existing.gender);
//       if (existing.bhkType) setBhkType(existing.bhkType);
//       if (existing.floorNumber) setFloorNumber(existing.floorNumber);
//       if (existing.furnishing) setFurnishing(existing.furnishing);
//       if (existing.furnishingDetails) {
//         setFurnishingDetails(existing.furnishingDetails);
//       } else if (Array.isArray(existing.furnishingItems)) {
//         setFurnishingDetails(existing.furnishingItems.join(", "));
//       }
//       if (existing.parking) setParking(existing.parking);
//       if (existing.nearbyLandmarks) setNearbyLandmarks(existing.nearbyLandmarks);
//       if (existing.sharingType) setSharingType(existing.sharingType);
//       if (existing.foodIncluded) setFoodIncluded(existing.foodIncluded);
//       if (existing.curfewTiming) setCurfewTiming(existing.curfewTiming);
//       if (existing.safetyFeatures) setSafetyFeatures(existing.safetyFeatures);
//       if (existing.totalCapacity) setTotalCapacity(String(existing.totalCapacity));
//       if (existing.occupiedMembers !== undefined) {
//         setOccupiedMembers(String(existing.occupiedMembers));
//       }
//       if (typeof existing.hasWifi === "boolean") setHasWifi(existing.hasWifi);
//       if (typeof existing.hasWater247 === "boolean") {
//         setHasWater247(existing.hasWater247);
//       }
//       if (typeof existing.hasHeater === "boolean") setHasHeater(existing.hasHeater);
//       if (existing.pattaFileName) setPattaFileName(existing.pattaFileName);
//       if (existing.image || existing.images?.[0]) {
//         setPhotoPreview(existing.image || existing.images[0]);
//       }
//       if (existing.visitingHours) setVisitingHours(existing.visitingHours);
//     }
//   }, [editId, properties]);

//   const handlePattaChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) setPattaFileName(file.name);
//   };

//   const handlePhotoChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       if (typeof reader.result === "string") {
//         setPhotoPreview(reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const defaultPhoto =
//       photoPreview ||
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80";

//     const isHostel = category === "Hostels";
//     const isHomeOrBachelor =
//       category === "Rental Home" ||
//       category === "Bachelor Sharing Rooms" ||
//       category === "House for Sale";

//     const typedFurnishingList =
//       isHomeOrBachelor && furnishing !== "Unfurnished" && furnishingDetails.trim()
//         ? furnishingDetails
//             .split(",")
//             .map((s) => s.trim())
//             .filter(Boolean)
//         : [];

//     const hostelFacilityTags = isHostel
//       ? [
//           hasWifi ? "Wi-Fi" : null,
//           hasWater247 ? "24/7 Water Facility" : null,
//           hasHeater ? "Water Heater / Geyser" : null,
//         ].filter(Boolean)
//       : [];

//     let autoSummary = "";
//     if (category === "Rental Home" || category === "House for Sale") {
//       autoSummary = `${bhkType} • ${floorNumber} • ${furnishing}${
//         typedFurnishingList.length > 0
//           ? ` (${typedFurnishingList.join(", ")})`
//           : ""
//       } • ${parking}${
//         nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
//       }`;
//     } else if (isHostel) {
//       autoSummary = `${gender} Hostel • ${sharingType} • ${foodIncluded} • ${
//         gender === "Girls" ? safetyFeatures : curfewTiming
//       } • ${parking}${
//         nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
//       }`;
//     } else if (category === "Bachelor Sharing Rooms") {
//       autoSummary = `${gender} Bachelor Room • ${totalCapacity}-Member Room (${occupiedMembers} Occupied, ${vacantSpots} Vacant) • ${furnishing}${
//         typedFurnishingList.length > 0
//           ? ` (${typedFurnishingList.join(", ")})`
//           : ""
//       } • ${parking}${
//         nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
//       }`;
//     }

//     const extraTagLine = isHostel
//       ? hostelFacilityTags.length > 0
//         ? `Hostel Facilities: ${hostelFacilityTags.join(", ")}`
//         : ""
//       : typedFurnishingList.length > 0
//       ? `Included Items: ${typedFurnishingList.join(", ")}`
//       : "";

//     const fullDescription = [autoSummary, extraTagLine, description.trim()]
//       .filter(Boolean)
//       .join(" | ");

//     addProperty({
//       title: title.trim(),
//       category,
//       gender:
//         category === "Hostels" || category === "Bachelor Sharing Rooms"
//           ? gender
//           : undefined,
//       price: Number(price) || 0,
//       rent: Number(price) || 0,
//       bhkType:
//         category === "Rental Home" || category === "House for Sale"
//           ? bhkType
//           : category === "Hostels"
//           ? sharingType
//           : `${totalCapacity}-Member Room (${vacantSpots} Vacant)`,
//       floorNumber:
//         category === "Rental Home" || category === "House for Sale"
//           ? floorNumber
//           : undefined,
//       furnishing: isHostel ? "Hostel Accommodation" : furnishing,
//       furnishingDetails:
//         isHomeOrBachelor && furnishing !== "Unfurnished"
//           ? furnishingDetails.trim()
//           : undefined,
//       furnishingItems: isHomeOrBachelor ? typedFurnishingList : undefined,
//       parking,
//       nearbyLandmarks: nearbyLandmarks.trim(),
//       sharingType: isHostel ? sharingType : undefined,
//       foodIncluded: isHostel ? foodIncluded : undefined,
//       curfewTiming: isHostel && gender === "Boys" ? curfewTiming : undefined,
//       safetyFeatures: isHostel && gender === "Girls" ? safetyFeatures : undefined,
//       totalCapacity:
//         category === "Bachelor Sharing Rooms"
//           ? Number(totalCapacity) || 0
//           : undefined,
//       occupiedMembers:
//         category === "Bachelor Sharing Rooms"
//           ? Number(occupiedMembers) || 0
//           : undefined,
//       vacantSpots:
//         category === "Bachelor Sharing Rooms" ? vacantSpots : undefined,
//       hasWifi: isHostel ? hasWifi : undefined,
//       hasWater247: isHostel ? hasWater247 : undefined,
//       hasHeater: isHostel
//         ? hasHeater
//         : furnishingDetails.toLowerCase().includes("heater") ||
//           furnishingDetails.toLowerCase().includes("geyser"),
//       amenities: isHostel ? hostelFacilityTags : typedFurnishingList,
//       city: city.trim() || "Chennai",
//       area: locality.trim(),
//       location: locality.trim()
//         ? `${locality.trim()}, ${city.trim() || "Chennai"}`
//         : city.trim() || "Tamil Nadu",
//       address: address.trim(),
//       ownerPhone: ownerPhone.trim(),
//       docType: isHostel ? "Hostel Certificate" : "House Patta Copy",
//       pattaFileName: pattaFileName || "patta_document_upload.pdf",
//       visitingHours,
//       description: fullDescription,
//       image: defaultPhoto,
//       images: [defaultPhoto],
//       status: "pending",
//       verified: false,
//     });

//     navigate("/owner/dashboard");
//   };

//   const showGenderPicker =
//     category === "Hostels" || category === "Bachelor Sharing Rooms";

//   const showFurnishingTextBox =
//     (category === "Rental Home" ||
//       category === "Bachelor Sharing Rooms" ||
//       category === "House for Sale") &&
//     (furnishing === "Semi-Furnished" || furnishing === "Furnished");

//   return (
//     <div className="min-h-screen w-full bg-[#f4f1ea] text-[#191815] pb-16">
//       {/* Top Stone Editorial Banner */}
//       <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[40px] md:rounded-b-[56px]">
//         <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
//               EverHome • Owner Submission
//             </p>
//             <h1 className="text-2xl sm:text-4xl font-bold text-[#191815] mt-1">
//               {editId
//                 ? "Re-Upload Property for Verification"
//                 : "Upload Property for Verification"}
//             </h1>
//             <p className="text-xs sm:text-sm text-[#f5f2eb]/90 mt-1">
//               Status stays <strong className="text-[#191815]">PENDING</strong> until Admin
//               verifies your House Patta Copy or registration certificate and address.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() => navigate("/owner/dashboard")}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition cursor-pointer"
//           >
//             <ArrowLeft className="w-3.5 h-3.5" />
//             <span>Back to Dashboard</span>
//           </button>
//         </div>
//       </section>

//       {/* Form Card */}
//       <section className="w-full px-6 md:px-12 pt-8">
//         <form
//           onSubmit={handleSubmit}
//           className="max-w-5xl mx-auto rounded-3xl bg-white border border-[#191815]/10 shadow-sm p-6 sm:p-8 md:p-10 space-y-6"
//         >
//           {/* Property Category Pills */}
//           <div className="space-y-2.5">
//             <label className="block text-xs font-bold uppercase tracking-wider text-[#524e46]">
//               Property Category
//             </label>
//             <div className="flex flex-wrap gap-2.5">
//               {CATEGORIES.map((item) => {
//                 const active = category === item.value;
//                 return (
//                   <button
//                     key={item.value}
//                     type="button"
//                     onClick={() => setCategory(item.value)}
//                     className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
//                       active
//                         ? "bg-[#191815] text-[#f5f2eb] shadow-sm"
//                         : "bg-[#f4f1ea] hover:bg-[#e8e2d5] text-[#191815]"
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Boys / Girls Selector for Hostel & Bachelor Room */}
//           {showGenderPicker && (
//             <div className="space-y-2">
//               <label className="block text-xs font-semibold text-[#191815]">
//                 {category === "Hostels"
//                   ? "Hostel Type (Boys / Girls)"
//                   : "Bachelor Room For (Boys / Girls)"}
//               </label>
//               <div className="flex gap-2.5">
//                 {["Girls", "Boys"].map((g) => (
//                   <button
//                     key={g}
//                     type="button"
//                     onClick={() => setGender(g)}
//                     className={`px-5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
//                       gender === g
//                         ? "bg-[#8c8478] text-[#f5f2eb]"
//                         : "bg-[#f4f1ea] text-[#191815]"
//                     }`}
//                   >
//                     {g} {category === "Hostels" ? "Hostel" : "Room"}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Title & Rent */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                 {category === "Hostels"
//                   ? `${gender} Hostel / PG Name`
//                   : category === "Bachelor Sharing Rooms"
//                   ? `${gender} Bachelor Stay Title`
//                   : "Property Name"}
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 placeholder={
//                   category === "Rental Home"
//                     ? "e.g. Spacious 3 BHK Rented House near VR Mall"
//                     : category === "Hostels"
//                     ? `e.g. Sri Meenakshi ${gender} Hostel`
//                     : "e.g. 4-Member Bachelor Sharing Room"
//                 }
//                 className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//               />
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                 {category === "House for Sale"
//                   ? "Sale Price (₹)"
//                   : category === "Hostels"
//                   ? "Monthly Hostel Fee per Bed (₹)"
//                   : category === "Bachelor Sharing Rooms"
//                   ? "Monthly Rent per Person (₹)"
//                   : "Monthly House Rent (₹)"}
//               </label>
//               <input
//                 type="number"
//                 required
//                 value={price}
//                 onChange={(e) => setPrice(e.target.value)}
//                 placeholder={
//                   category === "Rental Home" ? "e.g. 22000" : "e.g. 7500"
//                 }
//                 className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//               />
//             </div>
//           </div>

//           {/* DYNAMIC SECTION 1: RENTED HOME / HOUSE FOR SALE */}
//           {(category === "Rental Home" || category === "House for Sale") && (
//             <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
//               <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
//                 Home Configuration &amp; Surroundings
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Rooms / BHK Type
//                   </label>
//                   <select
//                     value={bhkType}
//                     onChange={(e) => setBhkType(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="1 BHK">1 BHK</option>
//                     <option value="2 BHK">2 BHK</option>
//                     <option value="3 BHK">3 BHK</option>
//                     <option value="4 BHK">4 BHK</option>
//                     <option value="4+ BHK / Independent Villa">
//                       4+ BHK / Independent Villa
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Exact Floor
//                   </label>
//                   <select
//                     value={floorNumber}
//                     onChange={(e) => setFloorNumber(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Ground Floor">Ground Floor</option>
//                     <option value="1st Floor">1st Floor</option>
//                     <option value="2nd Floor">2nd Floor</option>
//                     <option value="3rd Floor">3rd Floor</option>
//                     <option value="4th Floor & Above">4th Floor &amp; Above</option>
//                     <option value="Duplex / Full Building">
//                       Duplex / Full Building
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Furnishing Status
//                   </label>
//                   <select
//                     value={furnishing}
//                     onChange={(e) => setFurnishing(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Semi-Furnished">Semi-Furnished</option>
//                     <option value="Furnished">Furnished</option>
//                     <option value="Unfurnished">Unfurnished</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Parking Availability
//                   </label>
//                   <select
//                     value={parking}
//                     onChange={(e) => setParking(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Bike & Car Parking">Bike &amp; Car Parking</option>
//                     <option value="Covered Car Parking">Covered Car Parking</option>
//                     <option value="Bike Parking Only">Bike Parking Only</option>
//                     <option value="No Parking">No Parking</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Typed Input Box when Semi-Furnished or Furnished */}
//               {showFurnishingTextBox && (
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     {furnishing === "Furnished"
//                       ? "What Furnished Items Are Included?"
//                       : "What Semi-Furnished Items Are Included?"}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={furnishingDetails}
//                     onChange={(e) => setFurnishingDetails(e.target.value)}
//                     placeholder={
//                       furnishing === "Furnished"
//                         ? "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cot & Mattress, Dining Table, AC, Fridge"
//                         : "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Wardrobes, Fans & Lights"
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   />
//                 </div>
//               )}

//               <div>
//                 <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                   Nearby Main Landmarks / Area Highlights
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={nearbyLandmarks}
//                   onChange={(e) => setNearbyLandmarks(e.target.value)}
//                   placeholder="e.g. Near VR Mall, Thirumangalam Metro Station, Schools & Hospitals"
//                   className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                 />
//               </div>
//             </div>
//           )}

//           {/* DYNAMIC SECTION 2: BOYS HOSTEL / GIRLS HOSTEL (HOSTEL-ONLY FACILITIES) */}
//           {category === "Hostels" && (
//             <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
//               <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
//                 {gender} Hostel Details &amp; Facilities
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Room Sharing Type
//                   </label>
//                   <select
//                     value={sharingType}
//                     onChange={(e) => setSharingType(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Single Room">Single Room</option>
//                     <option value="2 Sharing">2 Sharing</option>
//                     <option value="3 Sharing">3 Sharing</option>
//                     <option value="4 Sharing">4 Sharing</option>
//                     <option value="2 / 3 / 4 Sharing Available">
//                       2 / 3 / 4 Sharing Available
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Food / Mess Facility
//                   </label>
//                   <select
//                     value={foodIncluded}
//                     onChange={(e) => setFoodIncluded(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="3 Meals Included">3 Meals Included</option>
//                     <option value="Breakfast & Dinner">
//                       Breakfast &amp; Dinner
//                     </option>
//                     <option value="Food Optional (Extra)">
//                       Food Optional (Extra)
//                     </option>
//                     <option value="No Food (Room Only)">
//                       No Food (Room Only)
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     {gender === "Girls"
//                       ? "Safety & Security"
//                       : "Gate / Curfew Timings"}
//                   </label>
//                   {gender === "Girls" ? (
//                     <select
//                       value={safetyFeatures}
//                       onChange={(e) => setSafetyFeatures(e.target.value)}
//                       className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                     >
//                       <option value="24/7 Female Warden & CCTV">
//                         24/7 Female Warden &amp; CCTV
//                       </option>
//                       <option value="Biometric Entry + CCTV">
//                         Biometric Entry + CCTV
//                       </option>
//                       <option value="24/7 Security Guard">
//                         24/7 Security Guard
//                       </option>
//                     </select>
//                   ) : (
//                     <select
//                       value={curfewTiming}
//                       onChange={(e) => setCurfewTiming(e.target.value)}
//                       className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                     >
//                       <option value="No Strict Curfew (24/7 Access)">
//                         No Strict Curfew (24/7 Access)
//                       </option>
//                       <option value="10:30 PM Gate Timing">
//                         10:30 PM Gate Timing
//                       </option>
//                       <option value="10:00 PM Gate Timing">
//                         10:00 PM Gate Timing
//                       </option>
//                     </select>
//                   )}
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Parking Availability
//                   </label>
//                   <select
//                     value={parking}
//                     onChange={(e) => setParking(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Two-Wheeler Parking">
//                       Two-Wheeler Parking
//                     </option>
//                     <option value="Bike & Car Parking">
//                       Bike &amp; Car Parking
//                     </option>
//                     <option value="No Parking">No Parking</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Hostel-Only Essential Facilities (Wi-Fi, 24/7 Water, Heater) */}
//               <div className="space-y-2 pt-1">
//                 <label className="block text-xs font-bold uppercase tracking-wider text-[#524e46]">
//                   Hostel Facilities Available
//                 </label>
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setHasWifi((prev) => !prev)}
//                     className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
//                       hasWifi
//                         ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
//                         : "bg-white text-[#191815] border-[#191815]/15"
//                     }`}
//                   >
//                     <div className="flex items-center gap-2.5">
//                       <Wifi
//                         className={`w-4 h-4 ${
//                           hasWifi ? "text-emerald-400" : "text-[#8c8478]"
//                         }`}
//                       />
//                       <div>
//                         <div className="text-xs font-bold">Wi-Fi Available</div>
//                         <div
//                           className={`text-[11px] ${
//                             hasWifi ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
//                           }`}
//                         >
//                           High-speed internet
//                         </div>
//                       </div>
//                     </div>
//                     {hasWifi && <Check className="w-4 h-4 text-emerald-400" />}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => setHasWater247((prev) => !prev)}
//                     className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
//                       hasWater247
//                         ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
//                         : "bg-white text-[#191815] border-[#191815]/15"
//                     }`}
//                   >
//                     <div className="flex items-center gap-2.5">
//                       <Droplets
//                         className={`w-4 h-4 ${
//                           hasWater247 ? "text-sky-400" : "text-[#8c8478]"
//                         }`}
//                       />
//                       <div>
//                         <div className="text-xs font-bold">
//                           24/7 Water Facility
//                         </div>
//                         <div
//                           className={`text-[11px] ${
//                             hasWater247 ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
//                           }`}
//                         >
//                           Metro &amp; borewell supply
//                         </div>
//                       </div>
//                     </div>
//                     {hasWater247 && (
//                       <Check className="w-4 h-4 text-sky-400" />
//                     )}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => setHasHeater((prev) => !prev)}
//                     className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
//                       hasHeater
//                         ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
//                         : "bg-white text-[#191815] border-[#191815]/15"
//                     }`}
//                   >
//                     <div className="flex items-center gap-2.5">
//                       <Flame
//                         className={`w-4 h-4 ${
//                           hasHeater ? "text-amber-400" : "text-[#8c8478]"
//                         }`}
//                       />
//                       <div>
//                         <div className="text-xs font-bold">
//                           Water Heater / Geyser
//                         </div>
//                         <div
//                           className={`text-[11px] ${
//                             hasHeater ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
//                           }`}
//                         >
//                           Hot water bathroom facility
//                         </div>
//                       </div>
//                     </div>
//                     {hasHeater && (
//                       <Check className="w-4 h-4 text-amber-400" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                   Nearby Main Landmarks (Colleges / IT Parks / Metro)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={nearbyLandmarks}
//                   onChange={(e) => setNearbyLandmarks(e.target.value)}
//                   placeholder="e.g. Walkable to Anna University, Guindy Metro & Bus Stop"
//                   className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                 />
//               </div>
//             </div>
//           )}

//           {/* DYNAMIC SECTION 3: BACHELOR ROOM OCCUPANCY & VACANCY */}
//           {category === "Bachelor Sharing Rooms" && (
//             <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
//               <div className="flex flex-wrap items-center justify-between gap-2">
//                 <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
//                   {gender} Bachelor Room Occupancy &amp; Vacancy
//                 </div>
//                 <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
//                   {totalCapacity}-Member Room: {occupiedMembers} Occupied •{" "}
//                   {vacantSpots} Vacant
//                 </span>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Total Room Capacity (Members)
//                   </label>
//                   <select
//                     value={totalCapacity}
//                     onChange={(e) => {
//                       const nextCap = Number(e.target.value);
//                       setTotalCapacity(String(nextCap));
//                       if (Number(occupiedMembers) > nextCap) {
//                         setOccupiedMembers(String(Math.max(0, nextCap - 1)));
//                       }
//                     }}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="2">2 Members Room</option>
//                     <option value="3">3 Members Room</option>
//                     <option value="4">4 Members Room</option>
//                     <option value="5">5 Members Room</option>
//                     <option value="6">6 Members Room</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Already Occupied Members
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={Number(totalCapacity) || 6}
//                     required
//                     value={occupiedMembers}
//                     onChange={(e) => setOccupiedMembers(e.target.value)}
//                     placeholder="e.g. 3"
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Available Vacant Spots
//                   </label>
//                   <div className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
//                     {vacantSpots} {vacantSpots === 1 ? "Spot" : "Spots"} Vacant
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Furnishing Status
//                   </label>
//                   <select
//                     value={furnishing}
//                     onChange={(e) => setFurnishing(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Semi-Furnished">Semi-Furnished</option>
//                     <option value="Furnished">Furnished</option>
//                     <option value="Unfurnished">Unfurnished</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Typed Input Box when Semi-Furnished or Furnished */}
//               {showFurnishingTextBox && (
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     {furnishing === "Furnished"
//                       ? "What Furnished Items Are Included?"
//                       : "What Semi-Furnished Items Are Included?"}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={furnishingDetails}
//                     onChange={(e) => setFurnishingDetails(e.target.value)}
//                     placeholder={
//                       furnishing === "Furnished"
//                         ? "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cot & Mattress, Washing Machine, Fridge"
//                         : "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cupboards"
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   />
//                 </div>
//               )}

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Parking Availability
//                   </label>
//                   <select
//                     value={parking}
//                     onChange={(e) => setParking(e.target.value)}
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   >
//                     <option value="Bike Parking Available">
//                       Bike Parking Available
//                     </option>
//                     <option value="Bike & Car Parking">
//                       Bike &amp; Car Parking
//                     </option>
//                     <option value="No Parking">No Parking</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                     Nearby Main Landmarks
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={nearbyLandmarks}
//                     onChange={(e) => setNearbyLandmarks(e.target.value)}
//                     placeholder="e.g. Near DLF IT Park, Porur Bus Stand"
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//                   />
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* City, Locality, Contact */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                 City
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={city}
//                 onChange={(e) => setCity(e.target.value)}
//                 placeholder="Chennai"
//                 className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//               />
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                 Locality / Main Area
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={locality}
//                 onChange={(e) => setLocality(e.target.value)}
//                 placeholder="e.g. Thirumangalam / Velachery"
//                 className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//               />
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//                 Owner Contact Number
//               </label>
//               <input
//                 type="tel"
//                 required
//                 value={ownerPhone}
//                 onChange={(e) => setOwnerPhone(e.target.value)}
//                 placeholder="9840123456"
//                 className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//               />
//             </div>
//           </div>

//           {/* Proper Address */}
//           <div>
//             <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//               Proper Address of the Property
//             </label>
//             <textarea
//               rows={2}
//               required
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//               placeholder="Door No, Street Name, Area, City, Pincode"
//               className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//             />
//           </div>

//           {/* Additional Notes */}
//           <div>
//             <label className="block text-xs font-semibold text-[#191815] mb-1.5">
//               Additional Rules or Highlights (Optional)
//             </label>
//             <textarea
//               rows={2}
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Advance deposit amount, EB charges, veg/non-veg details, or any extra notes..."
//               className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
//             />
//           </div>

//           {/* Visiting Hours */}
//           <div className="space-y-2">
//             <label className="block text-xs font-semibold text-[#191815]">
//               When can customers visit? (Visiting Hours)
//             </label>
//             <div className="flex flex-wrap gap-2">
//               {[
//                 "All Days (10 AM - 6 PM)",
//                 "Weekends Only",
//                 "Weekdays Only",
//                 "Morning (10 AM - 12 PM)",
//                 "Evening (4 PM - 7 PM)",
//               ].map((option) => (
//                 <button
//                   key={option}
//                   type="button"
//                   onClick={() => setVisitingHours(option)}
//                   className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
//                     visitingHours === option
//                       ? "bg-[#191815] text-[#f5f2eb]"
//                       : "bg-[#f4f1ea] text-[#191815] hover:bg-[#e8e2d5]"
//                   }`}
//                 >
//                   {option}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Document & Photo Upload Boxes */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <label className="cursor-pointer rounded-2xl border-2 border-dashed border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4] p-5 flex flex-col items-center justify-center text-center gap-2 transition">
//               <FileCheck2 className="w-6 h-6 text-[#8c8478]" />
//               <span className="text-xs font-bold text-[#191815]">
//                 {category === "Hostels"
//                   ? "Attach Hostel Registration Certificate"
//                   : "Attach House Patta Copy / Certificate"}
//               </span>
//               <span className="text-[11px] text-[#524e46]">
//                 {pattaFileName || "PDF, JPG, or PNG for Admin Verification"}
//               </span>
//               <input
//                 type="file"
//                 accept=".pdf,image/*"
//                 onChange={handlePattaChange}
//                 className="hidden"
//               />
//             </label>

//             <label className="cursor-pointer rounded-2xl border-2 border-dashed border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4] p-5 flex flex-col items-center justify-center text-center gap-2 transition">
//               <ImagePlus className="w-6 h-6 text-[#8c8478]" />
//               <span className="text-xs font-bold text-[#191815]">
//                 Upload Property Photos
//               </span>
//               <span className="text-[11px] text-[#524e46]">
//                 {photoPreview
//                   ? "Photo selected ✓"
//                   : "Click to choose interior/exterior image"}
//               </span>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handlePhotoChange}
//                 className="hidden"
//               />
//             </label>
//           </div>

//           {/* Submit Footer */}
//           <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#191815]/10">
//             <div className="inline-flex items-center gap-1.5 text-xs text-[#524e46]">
//               <ShieldCheck className="w-4 h-4 text-emerald-700" />
//               <span>Submitted items stay hidden from customers until Admin approves.</span>
//             </div>

//             <button
//               type="submit"
//               className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold shadow-sm transition cursor-pointer"
//             >
//               <Send className="w-3.5 h-3.5" />
//               <span>Submit for Admin Verification</span>
//             </button>
//           </div>
//         </form>
//       </section>
//     </div>
//   );
// }














import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FileCheck2,
  ImagePlus,
  ArrowLeft,
  ShieldCheck,
  Send,
  Wifi,
  Droplets,
  Flame,
  Check,
  AlertCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const CATEGORIES = [
  { label: "Rented Home", value: "Rental Home" },
  { label: "Hostel (Boys/Girls)", value: "Hostels" },
  { label: "Bachelor Room", value: "Bachelor Sharing Rooms" },
  { label: "House for Sale", value: "House for Sale" },
];

export default function PostPropertyPage() {
  const { currentUser, properties, addProperty } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");

  const [category, setCategory] = useState("Rental Home");
  const [gender, setGender] = useState("Girls");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  // Rented Home / Bachelor / Sale fields
  const [bhkType, setBhkType] = useState("3 BHK");
  const [floorNumber, setFloorNumber] = useState("1st Floor");
  const [furnishing, setFurnishing] = useState("Semi-Furnished");
  const [furnishingDetails, setFurnishingDetails] = useState("");
  const [parking, setParking] = useState("Bike & Car Parking");
  const [nearbyLandmarks, setNearbyLandmarks] = useState("");

  // Hostel (Boys / Girls) fields & Hostel-only facilities
  const [sharingType, setSharingType] = useState("2 Sharing");
  const [foodIncluded, setFoodIncluded] = useState("3 Meals Included");
  const [curfewTiming, setCurfewTiming] = useState("10:00 PM Gate Timing");
  const [safetyFeatures, setSafetyFeatures] = useState("24/7 Warden & CCTV");
  const [hasWifi, setHasWifi] = useState(true);
  const [hasWater247, setHasWater247] = useState(true);
  const [hasHeater, setHasHeater] = useState(true);

  // Bachelor Room occupancy fields
  const [totalCapacity, setTotalCapacity] = useState("4");
  const [occupiedMembers, setOccupiedMembers] = useState("3");

  // Common Location & Contact
  const [city, setCity] = useState("Chennai");
  const [locality, setLocality] = useState("");
  const [ownerPhone, setOwnerPhone] = useState(
    currentUser?.phone || "9840123456"
  );
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [pattaFileName, setPattaFileName] = useState("");
  const [pattaPreview, setPattaPreview] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [visitingHours, setVisitingHours] = useState("All Days (10 AM - 6 PM)");

  const vacantSpots = Math.max(
    0,
    (Number(totalCapacity) || 0) - (Number(occupiedMembers) || 0)
  );

  useEffect(() => {
    if (!editId || !Array.isArray(properties)) return;
    const existing = properties.find((p) => String(p.id) === String(editId));
    if (existing) {
      if (existing.category) setCategory(existing.category);
      setTitle(existing.title || "");
      setPrice(existing.price || existing.rent || "");
      setCity(existing.city || "Chennai");
      setLocality(existing.area || "");
      setAddress(existing.address || existing.location || "");
      setDescription(existing.description || "");
      if (existing.gender) setGender(existing.gender);
      if (existing.bhkType) setBhkType(existing.bhkType);
      if (existing.floorNumber) setFloorNumber(existing.floorNumber);
      if (existing.furnishing) setFurnishing(existing.furnishing);
      if (existing.furnishingDetails) {
        setFurnishingDetails(existing.furnishingDetails);
      } else if (Array.isArray(existing.furnishingItems)) {
        setFurnishingDetails(existing.furnishingItems.join(", "));
      }
      if (existing.parking) setParking(existing.parking);
      if (existing.nearbyLandmarks) setNearbyLandmarks(existing.nearbyLandmarks);
      if (existing.sharingType) setSharingType(existing.sharingType);
      if (existing.foodIncluded) setFoodIncluded(existing.foodIncluded);
      if (existing.curfewTiming) setCurfewTiming(existing.curfewTiming);
      if (existing.safetyFeatures) setSafetyFeatures(existing.safetyFeatures);
      if (existing.totalCapacity) setTotalCapacity(String(existing.totalCapacity));
      if (existing.occupiedMembers !== undefined) {
        setOccupiedMembers(String(existing.occupiedMembers));
      }
      if (typeof existing.hasWifi === "boolean") setHasWifi(existing.hasWifi);
      if (typeof existing.hasWater247 === "boolean") {
        setHasWater247(existing.hasWater247);
      }
      if (typeof existing.hasHeater === "boolean") setHasHeater(existing.hasHeater);
      if (existing.pattaFileName) setPattaFileName(existing.pattaFileName);
      if (existing.pattaPreview) setPattaPreview(existing.pattaPreview);
      if (existing.image || existing.images?.[0]) {
        setPhotoPreview(existing.image || existing.images[0]);
      }
      if (existing.visitingHours) setVisitingHours(existing.visitingHours);
    }
  }, [editId, properties]);

  const handlePattaChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPattaFileName(file.name);
    setUploadError("");

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setPattaPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setPattaPreview("");
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
        setUploadError("");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasDoc = Boolean(pattaFileName.trim());
    const hasPhoto = Boolean(photoPreview.trim());

    if (!hasDoc && !hasPhoto) {
      setUploadError(
        "Missing images! Please upload both the Patta/Certificate document and the Property Photo."
      );
      return;
    }

    if (!hasDoc || !hasPhoto) {
      setUploadError(
        !hasDoc
          ? "Missing one image/document! Please attach your House Patta Copy / Certificate."
          : "Missing one image! Please upload your Property Photo."
      );
      return;
    }

    setUploadError("");

    const isHostel = category === "Hostels";
    const isHomeOrBachelor =
      category === "Rental Home" ||
      category === "Bachelor Sharing Rooms" ||
      category === "House for Sale";

    const typedFurnishingList =
      isHomeOrBachelor && furnishing !== "Unfurnished" && furnishingDetails.trim()
        ? furnishingDetails
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

    const hostelFacilityTags = isHostel
      ? [
          hasWifi ? "Wi-Fi" : null,
          hasWater247 ? "24/7 Water Facility" : null,
          hasHeater ? "Water Heater / Geyser" : null,
        ].filter(Boolean)
      : [];

    let autoSummary = "";
    if (category === "Rental Home" || category === "House for Sale") {
      autoSummary = `${bhkType} • ${floorNumber} • ${furnishing}${
        typedFurnishingList.length > 0
          ? ` (${typedFurnishingList.join(", ")})`
          : ""
      } • ${parking}${
        nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
      }`;
    } else if (isHostel) {
      autoSummary = `${gender} Hostel • ${sharingType} • ${foodIncluded} • ${
        gender === "Girls" ? safetyFeatures : curfewTiming
      } • ${parking}${
        nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
      }`;
    } else if (category === "Bachelor Sharing Rooms") {
      autoSummary = `${gender} Bachelor Room • ${totalCapacity}-Member Room (${occupiedMembers} Occupied, ${vacantSpots} Vacant) • ${furnishing}${
        typedFurnishingList.length > 0
          ? ` (${typedFurnishingList.join(", ")})`
          : ""
      } • ${parking}${
        nearbyLandmarks.trim() ? ` • Near ${nearbyLandmarks.trim()}` : ""
      }`;
    }

    const extraTagLine = isHostel
      ? hostelFacilityTags.length > 0
        ? `Hostel Facilities: ${hostelFacilityTags.join(", ")}`
        : ""
      : typedFurnishingList.length > 0
      ? `Included Items: ${typedFurnishingList.join(", ")}`
      : "";

    const fullDescription = [autoSummary, extraTagLine, description.trim()]
      .filter(Boolean)
      .join(" | ");

    addProperty({
      title: title.trim(),
      category,
      gender:
        category === "Hostels" || category === "Bachelor Sharing Rooms"
          ? gender
          : undefined,
      price: Number(price) || 0,
      rent: Number(price) || 0,
      bhkType:
        category === "Rental Home" || category === "House for Sale"
          ? bhkType
          : category === "Hostels"
          ? sharingType
          : `${totalCapacity}-Member Room (${vacantSpots} Vacant)`,
      floorNumber:
        category === "Rental Home" || category === "House for Sale"
          ? floorNumber
          : undefined,
      furnishing: isHostel ? "Hostel Accommodation" : furnishing,
      furnishingDetails:
        isHomeOrBachelor && furnishing !== "Unfurnished"
          ? furnishingDetails.trim()
          : undefined,
      furnishingItems: isHomeOrBachelor ? typedFurnishingList : undefined,
      parking,
      nearbyLandmarks: nearbyLandmarks.trim(),
      sharingType: isHostel ? sharingType : undefined,
      foodIncluded: isHostel ? foodIncluded : undefined,
      curfewTiming: isHostel && gender === "Boys" ? curfewTiming : undefined,
      safetyFeatures: isHostel && gender === "Girls" ? safetyFeatures : undefined,
      totalCapacity:
        category === "Bachelor Sharing Rooms"
          ? Number(totalCapacity) || 0
          : undefined,
      occupiedMembers:
        category === "Bachelor Sharing Rooms"
          ? Number(occupiedMembers) || 0
          : undefined,
      vacantSpots:
        category === "Bachelor Sharing Rooms" ? vacantSpots : undefined,
      hasWifi: isHostel ? hasWifi : undefined,
      hasWater247: isHostel ? hasWater247 : undefined,
      hasHeater: isHostel
        ? hasHeater
        : furnishingDetails.toLowerCase().includes("heater") ||
          furnishingDetails.toLowerCase().includes("geyser"),
      amenities: isHostel ? hostelFacilityTags : typedFurnishingList,
      city: city.trim() || "Chennai",
      area: locality.trim(),
      location: locality.trim()
        ? `${locality.trim()}, ${city.trim() || "Chennai"}`
        : city.trim() || "Tamil Nadu",
      address: address.trim(),
      ownerPhone: ownerPhone.trim(),
      docType: isHostel ? "Hostel Certificate" : "House Patta Copy",
      pattaFileName: pattaFileName.trim(),
      pattaPreview: pattaPreview || undefined,
      visitingHours,
      description: fullDescription,
      image: photoPreview,
      images: [photoPreview],
      status: "pending",
      verified: false,
    });

    navigate("/owner/dashboard");
  };

  const showGenderPicker =
    category === "Hostels" || category === "Bachelor Sharing Rooms";

  const showFurnishingTextBox =
    (category === "Rental Home" ||
      category === "Bachelor Sharing Rooms" ||
      category === "House for Sale") &&
    (furnishing === "Semi-Furnished" || furnishing === "Furnished");

  return (
    <div className="min-h-screen w-full bg-[#f4f1ea] text-[#191815] pb-16">
      {/* Top Stone Editorial Banner */}
      <section className="w-full bg-[#8c8478] text-[#f5f2eb] px-6 md:px-12 pt-24 pb-10 rounded-b-[40px] md:rounded-b-[56px]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#f5f2eb]/80">
              EverHome • Owner Submission
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold text-[#191815] mt-1">
              {editId
                ? "Re-Upload Property for Verification"
                : "Upload Property for Verification"}
            </h1>
            <p className="text-xs sm:text-sm text-[#f5f2eb]/90 mt-1">
              Status stays <strong className="text-[#191815]">PENDING</strong> until Admin
              verifies your House Patta Copy or registration certificate and address.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/owner/dashboard")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </section>

      {/* Form Card */}
      <section className="w-full px-6 md:px-12 pt-8">
        <form
          onSubmit={handleSubmit}
          className="max-w-5xl mx-auto rounded-3xl bg-white border border-[#191815]/10 shadow-sm p-6 sm:p-8 md:p-10 space-y-6"
        >
          {/* Property Category Pills */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#524e46]">
              Property Category
            </label>
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((item) => {
                const active = category === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCategory(item.value)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[#191815] text-[#f5f2eb] shadow-sm"
                        : "bg-[#f4f1ea] hover:bg-[#e8e2d5] text-[#191815]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Boys / Girls Selector for Hostel & Bachelor Room */}
          {showGenderPicker && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#191815]">
                {category === "Hostels"
                  ? "Hostel Type (Boys / Girls)"
                  : "Bachelor Room For (Boys / Girls)"}
              </label>
              <div className="flex gap-2.5">
                {["Girls", "Boys"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`px-5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      gender === g
                        ? "bg-[#8c8478] text-[#f5f2eb]"
                        : "bg-[#f4f1ea] text-[#191815]"
                    }`}
                  >
                    {g} {category === "Hostels" ? "Hostel" : "Room"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Title & Rent */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                {category === "Hostels"
                  ? `${gender} Hostel / PG Name`
                  : category === "Bachelor Sharing Rooms"
                  ? `${gender} Bachelor Stay Title`
                  : "Property Name"}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  category === "Rental Home"
                    ? "e.g. Spacious 3 BHK Rented House near VR Mall"
                    : category === "Hostels"
                    ? `e.g. Sri Meenakshi ${gender} Hostel`
                    : "e.g. 4-Member Bachelor Sharing Room"
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                {category === "House for Sale"
                  ? "Sale Price (₹)"
                  : category === "Hostels"
                  ? "Monthly Hostel Fee per Bed (₹)"
                  : category === "Bachelor Sharing Rooms"
                  ? "Monthly Rent per Person (₹)"
                  : "Monthly House Rent (₹)"}
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={
                  category === "Rental Home" ? "e.g. 22000" : "e.g. 7500"
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>
          </div>

          {/* DYNAMIC SECTION 1: RENTED HOME / HOUSE FOR SALE */}
          {(category === "Rental Home" || category === "House for Sale") && (
            <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
                Home Configuration &amp; Surroundings
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Rooms / BHK Type
                  </label>
                  <select
                    value={bhkType}
                    onChange={(e) => setBhkType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="1 BHK">1 BHK</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                    <option value="4 BHK">4 BHK</option>
                    <option value="4+ BHK / Independent Villa">
                      4+ BHK / Independent Villa
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Exact Floor
                  </label>
                  <select
                    value={floorNumber}
                    onChange={(e) => setFloorNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Ground Floor">Ground Floor</option>
                    <option value="1st Floor">1st Floor</option>
                    <option value="2nd Floor">2nd Floor</option>
                    <option value="3rd Floor">3rd Floor</option>
                    <option value="4th Floor & Above">4th Floor &amp; Above</option>
                    <option value="Duplex / Full Building">
                      Duplex / Full Building
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Furnishing Status
                  </label>
                  <select
                    value={furnishing}
                    onChange={(e) => setFurnishing(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Furnished">Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Parking Availability
                  </label>
                  <select
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Bike & Car Parking">Bike &amp; Car Parking</option>
                    <option value="Covered Car Parking">Covered Car Parking</option>
                    <option value="Bike Parking Only">Bike Parking Only</option>
                    <option value="No Parking">No Parking</option>
                  </select>
                </div>
              </div>

              {showFurnishingTextBox && (
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    {furnishing === "Furnished"
                      ? "What Furnished Items Are Included?"
                      : "What Semi-Furnished Items Are Included?"}
                  </label>
                  <input
                    type="text"
                    required
                    value={furnishingDetails}
                    onChange={(e) => setFurnishingDetails(e.target.value)}
                    placeholder={
                      furnishing === "Furnished"
                        ? "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cot & Mattress, Dining Table, AC, Fridge"
                        : "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Wardrobes, Fans & Lights"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                  Nearby Main Landmarks / Area Highlights
                </label>
                <input
                  type="text"
                  required
                  value={nearbyLandmarks}
                  onChange={(e) => setNearbyLandmarks(e.target.value)}
                  placeholder="e.g. Near VR Mall, Thirumangalam Metro Station, Schools & Hospitals"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                />
              </div>
            </div>
          )}

          {/* DYNAMIC SECTION 2: BOYS HOSTEL / GIRLS HOSTEL */}
          {category === "Hostels" && (
            <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
                {gender} Hostel Details &amp; Facilities
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Room Sharing Type
                  </label>
                  <select
                    value={sharingType}
                    onChange={(e) => setSharingType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Single Room">Single Room</option>
                    <option value="2 Sharing">2 Sharing</option>
                    <option value="3 Sharing">3 Sharing</option>
                    <option value="4 Sharing">4 Sharing</option>
                    <option value="2 / 3 / 4 Sharing Available">
                      2 / 3 / 4 Sharing Available
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Food / Mess Facility
                  </label>
                  <select
                    value={foodIncluded}
                    onChange={(e) => setFoodIncluded(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="3 Meals Included">3 Meals Included</option>
                    <option value="Breakfast & Dinner">
                      Breakfast &amp; Dinner
                    </option>
                    <option value="Food Optional (Extra)">
                      Food Optional (Extra)
                    </option>
                    <option value="No Food (Room Only)">
                      No Food (Room Only)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    {gender === "Girls"
                      ? "Safety & Security"
                      : "Gate / Curfew Timings"}
                  </label>
                  {gender === "Girls" ? (
                    <select
                      value={safetyFeatures}
                      onChange={(e) => setSafetyFeatures(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                    >
                      <option value="24/7 Female Warden & CCTV">
                        24/7 Female Warden &amp; CCTV
                      </option>
                      <option value="Biometric Entry + CCTV">
                        Biometric Entry + CCTV
                      </option>
                      <option value="24/7 Security Guard">
                        24/7 Security Guard
                      </option>
                    </select>
                  ) : (
                    <select
                      value={curfewTiming}
                      onChange={(e) => setCurfewTiming(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                    >
                      <option value="No Strict Curfew (24/7 Access)">
                        No Strict Curfew (24/7 Access)
                      </option>
                      <option value="10:30 PM Gate Timing">
                        10:30 PM Gate Timing
                      </option>
                      <option value="10:00 PM Gate Timing">
                        10:00 PM Gate Timing
                      </option>
                    </select>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Parking Availability
                  </label>
                  <select
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Two-Wheeler Parking">
                      Two-Wheeler Parking
                    </option>
                    <option value="Bike & Car Parking">
                      Bike &amp; Car Parking
                    </option>
                    <option value="No Parking">No Parking</option>
                  </select>
                </div>
              </div>

              {/* Hostel-Only Essential Facilities */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#524e46]">
                  Hostel Facilities Available
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setHasWifi((prev) => !prev)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                      hasWifi
                        ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
                        : "bg-white text-[#191815] border-[#191815]/15"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Wifi
                        className={`w-4 h-4 ${
                          hasWifi ? "text-emerald-400" : "text-[#8c8478]"
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold">Wi-Fi Available</div>
                        <div
                          className={`text-[11px] ${
                            hasWifi ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
                          }`}
                        >
                          High-speed internet
                        </div>
                      </div>
                    </div>
                    {hasWifi && <Check className="w-4 h-4 text-emerald-400" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setHasWater247((prev) => !prev)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                      hasWater247
                        ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
                        : "bg-white text-[#191815] border-[#191815]/15"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Droplets
                        className={`w-4 h-4 ${
                          hasWater247 ? "text-sky-400" : "text-[#8c8478]"
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold">
                          24/7 Water Facility
                        </div>
                        <div
                          className={`text-[11px] ${
                            hasWater247 ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
                          }`}
                        >
                          Metro &amp; borewell supply
                        </div>
                      </div>
                    </div>
                    {hasWater247 && (
                      <Check className="w-4 h-4 text-sky-400" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setHasHeater((prev) => !prev)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                      hasHeater
                        ? "bg-[#191815] text-[#f5f2eb] border-[#191815]"
                        : "bg-white text-[#191815] border-[#191815]/15"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Flame
                        className={`w-4 h-4 ${
                          hasHeater ? "text-amber-400" : "text-[#8c8478]"
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold">
                          Water Heater / Geyser
                        </div>
                        <div
                          className={`text-[11px] ${
                            hasHeater ? "text-[#f5f2eb]/75" : "text-[#6e675d]"
                          }`}
                        >
                          Hot water bathroom facility
                        </div>
                      </div>
                    </div>
                    {hasHeater && (
                      <Check className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                  Nearby Main Landmarks (Colleges / IT Parks / Metro)
                </label>
                <input
                  type="text"
                  required
                  value={nearbyLandmarks}
                  onChange={(e) => setNearbyLandmarks(e.target.value)}
                  placeholder="e.g. Walkable to Anna University, Guindy Metro & Bus Stop"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                />
              </div>
            </div>
          )}

          {/* DYNAMIC SECTION 3: BACHELOR ROOM OCCUPANCY & VACANCY */}
          {category === "Bachelor Sharing Rooms" && (
            <div className="rounded-2xl bg-[#faf8f4] border border-[#191815]/10 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#6e675d]">
                  {gender} Bachelor Room Occupancy &amp; Vacancy
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  {totalCapacity}-Member Room: {occupiedMembers} Occupied •{" "}
                  {vacantSpots} Vacant
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Total Room Capacity (Members)
                  </label>
                  <select
                    value={totalCapacity}
                    onChange={(e) => {
                      const nextCap = Number(e.target.value);
                      setTotalCapacity(String(nextCap));
                      if (Number(occupiedMembers) > nextCap) {
                        setOccupiedMembers(String(Math.max(0, nextCap - 1)));
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="2">2 Members Room</option>
                    <option value="3">3 Members Room</option>
                    <option value="4">4 Members Room</option>
                    <option value="5">5 Members Room</option>
                    <option value="6">6 Members Room</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Already Occupied Members
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={Number(totalCapacity) || 6}
                    required
                    value={occupiedMembers}
                    onChange={(e) => setOccupiedMembers(e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Available Vacant Spots
                  </label>
                  <div className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900">
                    {vacantSpots} {vacantSpots === 1 ? "Spot" : "Spots"} Vacant
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Furnishing Status
                  </label>
                  <select
                    value={furnishing}
                    onChange={(e) => setFurnishing(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Furnished">Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>
              </div>

              {showFurnishingTextBox && (
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    {furnishing === "Furnished"
                      ? "What Furnished Items Are Included?"
                      : "What Semi-Furnished Items Are Included?"}
                  </label>
                  <input
                    type="text"
                    required
                    value={furnishingDetails}
                    onChange={(e) => setFurnishingDetails(e.target.value)}
                    placeholder={
                      furnishing === "Furnished"
                        ? "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cot & Mattress, Washing Machine, Fridge"
                        : "e.g. Sofa, Water Heater / Geyser, Kitchen Chimney, Cupboards"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Parking Availability
                  </label>
                  <select
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  >
                    <option value="Bike Parking Available">
                      Bike Parking Available
                    </option>
                    <option value="Bike & Car Parking">
                      Bike &amp; Car Parking
                    </option>
                    <option value="No Parking">No Parking</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                    Nearby Main Landmarks
                  </label>
                  <input
                    type="text"
                    required
                    value={nearbyLandmarks}
                    onChange={(e) => setNearbyLandmarks(e.target.value)}
                    placeholder="e.g. Near DLF IT Park, Porur Bus Stand"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* City, Locality, Contact */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                City
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Chennai"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                Locality / Main Area
              </label>
              <input
                type="text"
                required
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g. Thirumangalam / Velachery"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                Owner Contact Number
              </label>
              <input
                type="tel"
                required
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                placeholder="9840123456"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>
          </div>

          {/* Proper Address */}
          <div>
            <label className="block text-xs font-semibold text-[#191815] mb-1.5">
              Proper Address of the Property
            </label>
            <textarea
              rows={2}
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Door No, Street Name, Area, City, Pincode"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
            />
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#191815] mb-1.5">
              Additional Rules or Highlights (Optional)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Advance deposit amount, EB charges, veg/non-veg details, or any extra notes..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
            />
          </div>

          {/* Visiting Hours */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#191815]">
              When can customers visit? (Visiting Hours)
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                "All Days (10 AM - 6 PM)",
                "Weekends Only",
                "Weekdays Only",
                "Morning (10 AM - 12 PM)",
                "Evening (4 PM - 7 PM)",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setVisitingHours(option)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                    visitingHours === option
                      ? "bg-[#191815] text-[#f5f2eb]"
                      : "bg-[#f4f1ea] text-[#191815] hover:bg-[#e8e2d5]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Document & Photo Upload Boxes (Both Mandatory) */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label
                className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center gap-2 transition ${
                  uploadError && !pattaFileName
                    ? "border-rose-500 bg-rose-50/60"
                    : "border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4]"
                }`}
              >
                <FileCheck2
                  className={`w-6 h-6 ${
                    pattaFileName ? "text-emerald-700" : "text-[#8c8478]"
                  }`}
                />
                <span className="text-xs font-bold text-[#191815]">
                  {category === "Hostels"
                    ? "Attach Hostel Registration Certificate *"
                    : "Attach House Patta Copy / Certificate *"}
                </span>
                <span className="text-[11px] text-[#524e46]">
                  {pattaFileName
                    ? `${pattaFileName} ✓`
                    : "PDF, JPG, or PNG for Admin Verification"}
                </span>
                <input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={handlePattaChange}
                  className="hidden"
                />
              </label>

              <label
                className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center gap-2 transition ${
                  uploadError && !photoPreview
                    ? "border-rose-500 bg-rose-50/60"
                    : "border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4]"
                }`}
              >
                <ImagePlus
                  className={`w-6 h-6 ${
                    photoPreview ? "text-emerald-700" : "text-[#8c8478]"
                  }`}
                />
                <span className="text-xs font-bold text-[#191815]">
                  Upload Property Photos *
                </span>
                <span className="text-[11px] text-[#524e46]">
                  {photoPreview
                    ? "Photo selected ✓"
                    : "Click to choose interior/exterior image"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            </div>

            {uploadError && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}
          </div>

          {/* Submit Footer */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#191815]/10">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#524e46]">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Submitted items stay hidden from customers until Admin approves.</span>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold shadow-sm transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit for Admin Verification</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
