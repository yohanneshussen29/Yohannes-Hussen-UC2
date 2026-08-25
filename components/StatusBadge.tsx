import type { RequestStatus } from "@/lib/types";

const STATUS_STYLES: Record<RequestStatus, string> = {
  pending: "bg-yellow-200 text-yellow-800",
  approved: "bg-green-200 text-green-800",
  rejected: "bg-red-200 text-red-800",
};

export default function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-block rounded px-2 py-1 text-xs font-bold ${STATUS_STYLES[status]}`}
    >
      {status.toUpperCase()}
    </span>
  );
}
