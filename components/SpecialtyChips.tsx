export default function SpecialtyChips({
  specialties,
  active,
  onSelect,
}: {
  specialties: string[];
  active: string;
  onSelect: (specialty: string) => void;
}) {
  return (
    <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1">
      <button
        type="button"
        onClick={() => onSelect("")}
        className={`flex-shrink-0 rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors ${
          active === ""
            ? "border-navy bg-navy text-white"
            : "border-border-subtle bg-white text-ink-muted hover:bg-page-bg"
        }`}
      >
        All Practices
      </button>
      {specialties.map((specialty) => (
        <button
          key={specialty}
          type="button"
          onClick={() => onSelect(specialty)}
          className={`flex-shrink-0 rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors ${
            active === specialty
              ? "border-navy bg-navy text-white"
              : "border-border-subtle bg-white text-ink-muted hover:bg-page-bg"
          }`}
        >
          {specialty}
        </button>
      ))}
    </div>
  );
}
