import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FileCheck2,
  ImagePlus,
  ArrowLeft,
  ShieldCheck,
  Send,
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
  const [bhkType, setBhkType] = useState("2 BHK");
  const [furnishing, setFurnishing] = useState("Semi-Furnished");
  const [city, setCity] = useState("Chennai");
  const [locality, setLocality] = useState("");
  const [ownerPhone, setOwnerPhone] = useState(currentUser?.phone || "9840123456");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [pattaFileName, setPattaFileName] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [visitingHours, setVisitingHours] = useState("All Days (10 AM - 6 PM)");

  useEffect(() => {
    if (!editId || !Array.isArray(properties)) return;
    const existing = properties.find((p) => String(p.id) === String(editId));
    if (existing) {
      setTitle(existing.title || "");
      setPrice(existing.price || existing.rent || "");
      setCity(existing.city || "Chennai");
      setLocality(existing.area || "");
      setAddress(existing.address || existing.location || "");
      setDescription(existing.description || "");
      if (existing.gender) setGender(existing.gender);
      if (existing.pattaFileName) setPattaFileName(existing.pattaFileName);
      if (existing.image || existing.images?.[0]) {
        setPhotoPreview(existing.image || existing.images[0]);
      }
      if (existing.visitingHours) setVisitingHours(existing.visitingHours);
    }
  }, [editId, properties]);

  const handlePattaChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setPattaFileName(file.name);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const defaultPhoto =
      photoPreview ||
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80";

    addProperty({
      title: title.trim(),
      category,
      gender:
        category === "Hostels" || category === "Bachelor Sharing Rooms"
          ? gender
          : undefined,
      price: Number(price) || 0,
      rent: Number(price) || 0,
      bhkType,
      furnishing,
      city: city.trim() || "Chennai",
      area: locality.trim(),
      location: locality.trim()
        ? `${locality.trim()}, ${city.trim() || "Chennai"}`
        : city.trim() || "Tamil Nadu",
      address: address.trim(),
      ownerPhone: ownerPhone.trim(),
      docType: category === "Hostels" ? "Hostel Certificate" : "House Patta Copy",
      pattaFileName: pattaFileName || "patta_document_upload.pdf",
      visitingHours: visitingHours,
      description:
        description.trim() ||
        `${bhkType} • ${furnishing} property submitted for EverHome verification.`,
      image: defaultPhoto,
      images: [defaultPhoto],
      status: "pending",
      verified: false,
    });

    navigate("/owner/dashboard");
  };

  const showGenderPicker =
    category === "Hostels" || category === "Bachelor Sharing Rooms";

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
              {editId ? "Re-Upload Property for Verification" : "Upload Property for Verification"}
            </h1>
            <p className="text-xs sm:text-sm text-[#f5f2eb]/90 mt-1">
              Status stays <strong className="text-[#191815]">PENDING</strong> until Admin verifies
              your House Patta Copy or registration certificate and address.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/owner/dashboard")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#191815]/30 hover:bg-[#191815]/50 text-[#f5f2eb] text-xs font-medium transition"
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
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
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

          {showGenderPicker && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#191815]">
                Accommodation For
              </label>
              <div className="flex gap-2.5">
                {["Girls", "Boys"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      gender === g
                        ? "bg-[#8c8478] text-[#f5f2eb]"
                        : "bg-[#f4f1ea] text-[#191815]"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Title & Rent */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                Property / Hostel Name
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 2 BHK Rented House / Green Boys Hostel"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                Monthly Rent / Hostel Fee (₹)
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 8500"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              />
            </div>
          </div>

          {/* BHK & Furnishing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                BHK Type / Sharing Type
              </label>
              <select
                value={bhkType}
                onChange={(e) => setBhkType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              >
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="2 Sharing">2 Sharing</option>
                <option value="3 Sharing">3 Sharing</option>
                <option value="Single Room">Single Room</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#191815] mb-1.5">
                Furnishing
              </label>
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf8f4] border border-[#191815]/20 text-xs text-[#191815] focus:outline-none focus:border-[#191815]"
              >
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
          </div>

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
                Locality
              </label>
              <input
                type="text"
                required
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g. Velachery"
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

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#191815] mb-1.5">
              Key Amenities &amp; Details
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Parking, water supply, Wi-Fi, food/meals, nearby landmarks..."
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
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition ${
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

          {/* Document & Photo Upload Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="cursor-pointer rounded-2xl border-2 border-dashed border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4] p-5 flex flex-col items-center justify-center text-center gap-2 transition">
              <FileCheck2 className="w-6 h-6 text-[#8c8478]" />
              <span className="text-xs font-bold text-[#191815]">
                Attach House Patta Copy / Certificate
              </span>
              <span className="text-[11px] text-[#524e46]">
                {pattaFileName || "PDF, JPG, or PNG for Admin Verification"}
              </span>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handlePattaChange}
                className="hidden"
              />
            </label>

            <label className="cursor-pointer rounded-2xl border-2 border-dashed border-[#8c8478]/50 hover:border-[#191815] bg-[#faf8f4] p-5 flex flex-col items-center justify-center text-center gap-2 transition">
              <ImagePlus className="w-6 h-6 text-[#8c8478]" />
              <span className="text-xs font-bold text-[#191815]">
                Upload Property Photos
              </span>
              <span className="text-[11px] text-[#524e46]">
                {photoPreview ? "Photo selected ✓" : "Click to choose interior/exterior image"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit Footer */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#191815]/10">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#524e46]">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Submitted items stay hidden from customers until Admin approves.</span>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#191815] hover:bg-black text-[#f5f2eb] text-xs font-semibold shadow-sm transition"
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