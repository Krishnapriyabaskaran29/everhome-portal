import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

const STORAGE_KEYS = {
  user: "everhome_current_user_v1",
  properties: "everhome_properties_v1",
  notifications: "everhome_notifications_v1",
  uploadEnabled: "everhome_upload_enabled_v1",
  saved: "everhome_saved_properties_v1",
};

export const INITIAL_VERIFIED_PROPERTIES = [
  {
    id: "sample-hostel-girls-1",
    title: "Sri Meenakshi Ladies Hostel & PG",
    category: "Hostels",
    gender: "Girls",
    city: "Chennai",
    area: "Velachery",
    location: "Velachery, Chennai",
    address: "No. 18, Vijaya Nagar Main Road, Velachery, Chennai - 600042",
    price: 7500,
    rent: 7500,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Kavitha Sundar",
    ownerPhone: "9840123401",
    docType: "Hostel Registration Certificate",
    pattaFileName: "meenakshi_hostel_reg_tn.pdf",
    description:
      "24/7 biometric security, homely South Indian meals, Wi-Fi, and walking distance to Velachery MRTS & IT parks.",
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "sample-hostel-boys-1",
    title: "OMR Tech Park Boys Hostel",
    category: "Hostels",
    gender: "Boys",
    city: "Chennai",
    area: "Thoraipakkam, OMR",
    location: "Thoraipakkam, OMR, Chennai",
    address: "Plot 42, Rajiv Gandhi Salai (OMR), Thoraipakkam, Chennai - 600097",
    price: 6800,
    rent: 6800,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Sundar Raj",
    ownerPhone: "9840123456",
    docType: "Hostel Registration Certificate",
    pattaFileName: "omr_boys_hostel_cert.pdf",
    description:
      "2-sharing & 3-sharing AC/Non-AC rooms with 3-time food, high-speed fiber Wi-Fi, and two-wheeler parking.",
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "sample-rental-1",
    title: "Spacious 2 BHK Family Rental Home",
    category: "Rental Home",
    city: "Coimbatore",
    area: "RS Puram",
    location: "RS Puram, Coimbatore",
    address: "12, West Lokamanya Street, RS Puram, Coimbatore - 641002",
    price: 16500,
    rent: 16500,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Karthikeyan M",
    ownerPhone: "9842211223",
    docType: "Patta Copy",
    pattaFileName: "rs_puram_patta_verified.pdf",
    description:
      "Patta-verified east-facing 2 BHK ground floor house with covered car parking, borewell + corporation water, and modular kitchen.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "sample-rental-2",
    title: "Modern 3 BHK Independent Villa",
    category: "Rental Home",
    city: "Madurai",
    area: "Anna Nagar",
    location: "Anna Nagar, Madurai",
    address: "7, Senthil Nagar 2nd Cross, Anna Nagar, Madurai - 625020",
    price: 22000,
    rent: 22000,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Ramesh Babu",
    ownerPhone: "9843099887",
    docType: "Patta Copy",
    pattaFileName: "madurai_villa_patta.pdf",
    description:
      "Newly painted independent family residence in a quiet residential street near schools, hospitals, and supermarkets.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "sample-bachelor-boys-1",
    title: "Guindy Metro Bachelor Sharing Flat",
    category: "Bachelor Sharing Rooms",
    gender: "Boys",
    city: "Chennai",
    area: "Guindy",
    location: "Guindy, Chennai",
    address: "29, SIDCO Industrial Estate Link Rd, Guindy, Chennai - 600032",
    price: 5500,
    rent: 5500,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Prakash N",
    ownerPhone: "9840987654",
    docType: "Patta & Rental Agreement",
    pattaFileName: "guindy_bachelor_patta.pdf",
    description:
      "Furnished shared rooms for working bachelors with cots, wardrobes, washing machine, and zero owner interference.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "sample-bachelor-girls-1",
    title: "Peelamedu Women's Bachelor Sharing Apartment",
    category: "Bachelor Sharing Rooms",
    gender: "Girls",
    city: "Coimbatore",
    area: "Peelamedu",
    location: "Peelamedu, Coimbatore",
    address: "54, Avinashi Road, Peelamedu, Coimbatore - 641004",
    price: 6000,
    rent: 6000,
    status: "approved",
    verified: true,
    ownerId: "owner-1",
    ownerName: "Deepa Lakshmi",
    ownerPhone: "9842255667",
    docType: "Property Tax & Patta",
    pattaFileName: "peelamedu_stay_doc.pdf",
    description:
      "Bright 2-sharing apartment rooms for female IT professionals & students near TIDEL Park Coimbatore.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.user);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [properties, setProperties] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.properties);
      const parsed = saved ? JSON.parse(saved) : [];
      const safeArray = Array.isArray(parsed) ? parsed : [];
      const existingIds = new Set(safeArray.map((p) => p?.id));
      return [
        ...safeArray,
        ...INITIAL_VERIFIED_PROPERTIES.filter((s) => !existingIds.has(s.id)),
      ];
    } catch {
      return INITIAL_VERIFIED_PROPERTIES;
    }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.notifications);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isUploadEnabled, setIsUploadEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.uploadEnabled);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

    const [savedProperties, setSavedProperties] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.saved);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState([]);

  const [siteVisits, setSiteVisits] = useState(() => {
    try {
      const saved = localStorage.getItem("everhome_visits_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(properties));
    } catch {
      // ignore storage errors
    }
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // ignore storage errors
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.uploadEnabled, JSON.stringify(isUploadEnabled));
    } catch {
      // ignore storage errors
    }
  }, [isUploadEnabled]);

  // --- ADD THIS BLOCK HERE ---
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedProperties));
    } catch {
      // ignore storage errors
    }
  }, [savedProperties]);

  useEffect(() => {
    try {
      localStorage.setItem("everhome_visits_v1", JSON.stringify(siteVisits));
    } catch {}
  }, [siteVisits]);

  const loginUser = (userObj) => {
    setCurrentUser(userObj);
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const toggleUploadEnabled = () => {
    setIsUploadEnabled((prev) => !prev);
  };

  const addProperty = (newProp) => {
    const created = {
      id: `prop-${Date.now()}`,
      status: "pending",
      verified: false,
      ownerId: currentUser?.id || "owner-1",
      ownerName: currentUser?.name || "Property Owner",
      ...newProp,
    };
    setProperties((prev) => [created, ...prev]);
    return created;
  };

  const updateProperty = (id, updatedFields) => {
    setProperties((prev) =>
      prev.map((p) =>
        String(p.id) === String(id)
          ? {
              ...p,
              ...updatedFields,
              ownerId: currentUser?.id || p.ownerId,
              ownerName: currentUser?.name || p.ownerName,
              status: "pending",
              verified: false,
              adminRemark: "",
            }
          : p
      )
    );
  };

  const approveProperty = (id, remark = "Verified by Admin") => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: "approved", verified: true, adminRemark: remark }
          : p
      )
    );
  };

  const rejectProperty = (id, remark = "Document needs re-upload") => {
    setProperties((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) {
        setNotifications((nPrev) => [
          {
            id: `notif-${Date.now()}`,
            ownerId: target.ownerId,
            ownerName: target.ownerName,
            propertyId: target.id,
            propertyTitle: target.title || "Property Listing",
            message: remark,
            date: new Date().toLocaleDateString("en-IN"),
            isRead: false,
          },
          ...nPrev,
        ]);
      }
      return prev.map((p) =>
        p.id === id
          ? { ...p, status: "rejected", verified: false, adminRemark: remark }
          : p
      );
    });
  };

  const markNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, isRead: true } : n))
    );
  };

    const toggleSaveProperty = (id) => {
    setSavedProperties((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        alert("You can compare up to 3 properties at a time.");
        return prev;
      }
      return [...prev, id];
    });
  };

    /*const scheduleVisit = (visitData) => {
    const newVisit = {
      id: `visit-${Date.now()}`,
      status: "Pending Owner Confirmation",
      ownerId: visitData.ownerId || "owner-1",
      ...visitData,
    };
    setSiteVisits((prev) => [newVisit, ...prev]);
    return newVisit;
  };*/

    const scheduleVisit = (visitData) => {
    const newVisit = {
      id: `visit-${Date.now()}`,
      status: "Pending Owner Confirmation",
      ownerId: visitData.ownerId || "owner-1",
      ownerName: visitData.ownerName || "Verified Owner",
      propertyId: visitData.propertyId || "",
      propertyTitle: visitData.propertyTitle || "Property",
      visitType: visitData.visitType || "In-Person",
      date: visitData.date || "",
      timeSlot: visitData.timeSlot || "",
      visitorName: visitData.visitorName || "Guest",
      visitorPhone: visitData.visitorPhone || "",
      createdAt: new Date().toISOString(),
    };
    setSiteVisits((prev) => [newVisit, ...prev]);
    return newVisit;
  };

    const updateVisitStatus = (visitId, status) => {
    setSiteVisits((prev) =>
      prev.map((v) =>
        v.id === visitId ? { ...v, status, updatedAt: new Date().toISOString() } : v
      )
    );
  };

  const acceptVisit = (visitId) => updateVisitStatus(visitId, "Confirmed");

  const declineVisit = (visitId) => updateVisitStatus(visitId, "Declined");

  const rescheduleVisit = (visitId, newDate, newTimeSlot) => {
    setSiteVisits((prev) =>
      prev.map((v) =>
        v.id === visitId
          ? {
              ...v,
              status: "Rescheduled",
              suggestedDate: newDate,
              suggestedTime: newTimeSlot,
              updatedAt: new Date().toISOString(),
            }
          : v
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        loginUser,
        logoutUser,
        properties,
        addProperty,
        updateProperty,
        approveProperty,
        rejectProperty,
        notifications,
        markNotificationRead,
        isUploadEnabled,
        setIsUploadEnabled,
        toggleUploadEnabled,
        savedProperties,       
        toggleSaveProperty,
        compareList,
        toggleCompare,
        siteVisits,
        scheduleVisit,
        acceptVisit,       
        declineVisit,      
        rescheduleVisit,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside an AppProvider");
  }
  return ctx;
}

export default AppContext;
