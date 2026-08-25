"use client";

import { useState } from "react";
import type { LawyerRequest } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function RequestCard({
  request,
  onViewDoc,
  onApprove,
  onReject,
  onEdit,
  onDelete,
}: {
  request: LawyerRequest;
  onViewDoc: (docId: string) => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onEdit?: (id: string, updates: Partial<LawyerRequest>) => void;
  onDelete?: (id: string) => void;
}) {
  const isPending = request.status === "pending";
  const showActions = Boolean(onApprove || onReject);
  const showManage = Boolean(onEdit || onDelete);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    lawyerName: request.lawyerName,
    lawyerEmail: request.lawyerEmail,
    firmName: request.firmName,
    specialty: request.specialty,
    requestMessage: request.requestMessage,
  });

  function handleFieldChange(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    onEdit?.(request.id, form);
    setIsEditing(false);
  }

  function handleCancel() {
    setForm({
      lawyerName: request.lawyerName,
      lawyerEmail: request.lawyerEmail,
      firmName: request.firmName,
      specialty: request.specialty,
      requestMessage: request.requestMessage,
    });
    setIsEditing(false);
  }

  function handleDelete() {
    if (window.confirm(`Delete the request from ${request.lawyerName}? This cannot be undone.`)) {
      onDelete?.(request.id);
    }
  }

  if (isEditing) {
    return (
      <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
            Lawyer Name
            <input
              type="text"
              value={form.lawyerName}
              onChange={(event) => handleFieldChange("lawyerName", event.target.value)}
              className="rounded-md border border-border-subtle px-3 py-2 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
            Email
            <input
              type="email"
              value={form.lawyerEmail}
              onChange={(event) => handleFieldChange("lawyerEmail", event.target.value)}
              className="rounded-md border border-border-subtle px-3 py-2 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
            Firm Name
            <input
              type="text"
              value={form.firmName}
              onChange={(event) => handleFieldChange("firmName", event.target.value)}
              className="rounded-md border border-border-subtle px-3 py-2 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink">
            Specialty
            <input
              type="text"
              value={form.specialty}
              onChange={(event) => handleFieldChange("specialty", event.target.value)}
              className="rounded-md border border-border-subtle px-3 py-2 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="col-span-full flex flex-col gap-1 text-sm font-semibold text-ink">
            Message / Bio
            <textarea
              rows={3}
              value={form.requestMessage}
              onChange={(event) => handleFieldChange("requestMessage", event.target.value)}
              className="resize-y rounded-md border border-border-subtle px-3 py-2 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light"
          >
            Save
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-md border border-border-subtle bg-white px-4 py-2 text-sm font-semibold text-ink-muted hover:bg-page-bg"
          >
            Cancel
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="text-xs text-ink-muted mb-2">
        Submitted: {new Date(request.createdAt).toLocaleString()}
      </div>
      <h3 className="text-lg font-semibold mb-2">
        {request.lawyerName} · {request.firmName}
      </h3>
      <p>
        <strong>Email:</strong> {request.lawyerEmail}
      </p>
      <p>
        <strong>Specialty:</strong> {request.specialty || "General Practice"}
      </p>
      <p className="my-2">{request.requestMessage}</p>
      <ul className="mb-2 list-none">
        {request.documents && request.documents.length > 0 ? (
          request.documents.map((doc) => (
            <li key={doc.id}>
              <button
                type="button"
                onClick={() => (doc.url ? window.open(doc.url, "_blank") : onViewDoc(doc.id))}
                className="font-semibold text-blue-600 underline"
              >
                📄 Open CV ({doc.name || "PDF"})
              </button>
            </li>
          ))
        ) : (
          <li>No documents uploaded</li>
        )}
      </ul>
      <div className="mb-3">
        <StatusBadge status={request.status} />
      </div>
      {(showActions || showManage) && (
        <div className="flex flex-wrap gap-2">
          {showActions && (
            <>
              <button
                type="button"
                disabled={!isPending}
                onClick={() => onApprove?.(request.id)}
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Approve
              </button>
              <button
                type="button"
                disabled={!isPending}
                onClick={() => onReject?.(request.id)}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Reject
              </button>
            </>
          )}
          {onEdit && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-md border border-border-subtle bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-page-bg"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-md border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  );
}
