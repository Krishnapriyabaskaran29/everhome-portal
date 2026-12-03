export default function EverHomeLogo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition ${
          light
            ? "bg-[#f5f2eb] text-[#191815]"
            : "bg-[#191815] text-[#f5f2eb]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Architectural Roof + Door Arch */}
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M10 20v-5.5a2 2 0 0 1 4 0V20" />
        </svg>
      </span>
      <span
        className={`text-lg font-bold tracking-[-0.03em] ${
          light ? "text-[#f5f2eb]" : "text-[#191815]"
        }`}
      >
        EverHome
      </span>
    </span>
  );
}