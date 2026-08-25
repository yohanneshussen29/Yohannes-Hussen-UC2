"use client";

import { useMemo } from "react";
import TopBar from "@/components/TopBar";
import RequestCard from "@/components/RequestCard";
import { deleteRequest, saveRequests, updateRequest, updateRequestStatus } from "@/lib/storage";
import { useRequests } from "@/lib/useRequests";
import { openPDFViewer } from "@/lib/db";
import { seedLawyerRequests } from "@/lib/seedData";
import type { LawyerRequest, RequestStatus } from "@/lib/types";

export default function AdminDashboardPage() {
  const requests = useRequests();

  const sortedRequests = useMemo(
    () =>
      [...requests].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [requests]
  );

  const counts = useMemo(
    () => ({
      pending: requests.filter((r) => r.status === "pending").length,
      approved: requests.filter((r) => r.status === "approved").length,
      rejected: requests.filter((r) => r.status === "rejected").length,
    }),
    [requests]
  );

  function handleStatusChange(id: string, status: RequestStatus) {
    updateRequestStatus(id, status);
  }

  function handleEdit(id: string, updates: Partial<LawyerRequest>) {
    updateRequest(id, updates);
  }

  function handleDelete(id: string) {
    deleteRequest(id);
  }

  function handleLoadSampleData() {
    saveRequests(seedLawyerRequests);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-6">
      <TopBar eyebrow="Verification Portal" title="Admin Dashboard" active="admin" />

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border-subtle bg-white p-4 text-center">
          <h2 className="text-3xl font-bold text-ink">{counts.pending}</h2>
          <p className="text-sm text-ink-muted">Pending Requests</p>
        </div>
        <div className="rounded-lg border border-border-subtle bg-white p-4 text-center">
          <h2 className="text-3xl font-bold text-ink">{counts.approved}</h2>
          <p className="text-sm text-ink-muted">Approved Requests</p>
        </div>
        <div className="rounded-lg border border-border-subtle bg-white p-4 text-center">
          <h2 className="text-3xl font-bold text-ink">{counts.rejected}</h2>
          <p className="text-sm text-ink-muted">Rejected Requests</p>
        </div>
      </section>

      <section className="rounded-xl border border-border-subtle bg-white p-6 sm:p-8">
        <div className="mb-6 border-b-2 border-slate-100 pb-6">
          <h2 className="mb-2 font-serif text-2xl font-semibold text-ink">
            Inbound Lawyer Profile &amp; CV Requests
          </h2>
          <p className="text-sm text-ink-muted">
            Review each applicant&apos;s information and CV before verification.
          </p>
        </div>

        {sortedRequests.length === 0 ? (
          <div className="text-center">
            <p className="mb-4 text-sm text-ink-muted">No requests have been submitted yet.</p>
            <button
              type="button"
              onClick={handleLoadSampleData}
              className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light"
            >
              Load Sample Data (21 Lawyers)
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {sortedRequests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                onViewDoc={openPDFViewer}
                onApprove={(id) => handleStatusChange(id, "approved")}
                onReject={(id) => handleStatusChange(id, "rejected")}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
