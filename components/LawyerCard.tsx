import type { LawyerRequest } from "@/lib/types";

export default function LawyerCard({
  lawyer,
  onViewCV,
}: {
  lawyer: LawyerRequest;
  onViewCV: (docId: string) => void;
}) {
  const hasDocuments = lawyer.documents && lawyer.documents.length > 0;
  const doc = hasDocuments ? lawyer.documents[0] : null;

  function handleViewCV() {
    if (!doc) return;
    if (doc.url) {
      window.open(doc.url, "_blank");
    } else {
      onViewCV(doc.id);
    }
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-white transition-shadow duration-300 hover:shadow-lg">
      <div className="relative flex h-48 items-center justify-center bg-navy text-white">
        <span className="material-symbols-outlined text-[64px]">gavel</span>
        <div className="absolute top-4 right-4 rounded-sm border border-border-subtle bg-white/90 px-3 py-1 backdrop-blur-sm">
          <div className="flex items-center gap-1 text-gold">
            <span
              className="material-symbols-outlined text-[16px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
        
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider">Verified</span>
          </div>
        </div>
      </div>
      <div className="flex flex-grow flex-col p-6">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold">
          {lawyer.firmName}
        </span>
        <h3 className="mb-1 font-serif text-xl font-semibold text-ink">{lawyer.lawyerName}</h3>
        <p className="mb-1 font-bold text-navy">{lawyer.specialty}</p>
        <p className="mb-4 line-clamp-3 text-sm text-ink-muted">{lawyer.requestMessage}</p>
        <div className="mt-auto flex flex-col gap-2 border-t border-border-subtle/60 pt-4">
          <p className="text-xs text-ink-muted">
            <strong>Contact:</strong> {lawyer.lawyerEmail}
          </p>
          {hasDocuments && doc ? (
            <button
              type="button"
              onClick={handleViewCV}
              className="inline-flex items-center justify-center gap-1 rounded bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
            >
              <span className="material-symbols-outlined text-[16px]">description</span>
              View CV (PDF)
            </button>
          ) : (
            <p className="text-xs italic text-ink-muted">No CV uploaded</p>
          )}
        </div>
      </div>
    </div>
  );
}
