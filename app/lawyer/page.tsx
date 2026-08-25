"use client";

import { useRef, useState } from "react";
import TopBar from "@/components/TopBar";
import RequestCard from "@/components/RequestCard";
import { addRequest } from "@/lib/storage";
import { useRequests } from "@/lib/useRequests";
import { fileToDataUrl, openPDFViewer, storeDocument } from "@/lib/db";
import type { LawyerRequest, StoredDocument } from "@/lib/types";

type FormMessage = { type: "success" | "error"; text: string } | null;

export default function LawyerDashboardPage() {
  const requests = useRequests();
  const [message, setMessage] = useState<FormMessage>(null);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const files = formData.getAll("documents") as File[];

    const uploadedDocuments: StoredDocument[] = [];
    for (const file of files) {
      if (file.size > 0) {
        try {
          const dataUrl = await fileToDataUrl(file);
          const docId = `doc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
          await storeDocument(docId, dataUrl);
          uploadedDocuments.push({ id: docId, name: file.name });
        } catch {
          setMessage({ type: "error", text: "Error processing PDF document. Please try again." });
          setSubmitting(false);
          return;
        }
      }
    }

    const request: LawyerRequest = {
      id: `request-${Date.now()}`,
      lawyerName: formData.get("lawyerName")?.toString().trim() || "",
      lawyerEmail: formData.get("lawyerEmail")?.toString().trim() || "",
      firmName: formData.get("firmName")?.toString().trim() || "",
      specialty: formData.get("specialty")?.toString().trim() || "",
      requestMessage: formData.get("requestMessage")?.toString().trim() || "",
      documents: uploadedDocuments,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    addRequest(request);
    form.reset();
    setMessage({
      type: "success",
      text: "CV Request submitted successfully! Waiting for admin verification.",
    });
    setSubmitting(false);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-6">
      <TopBar eyebrow="Document Portal" title="Lawyer Dashboard" active="lawyer" />

      <section className="mb-6 rounded-xl border border-border-subtle bg-white p-6 sm:p-8">
        <div className="mb-8 border-b-2 border-slate-100 pb-6">
          <h2 className="mb-2 font-serif text-2xl font-semibold text-ink">
            Submit Profile Verification
          </h2>
          <p className="text-sm text-ink-muted">
            Upload your information along with your professional CV (PDF file) for admin
            evaluation. Once approved, your profile will be visible in the public directory.
          </p>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink">
            Lawyer Full Name
            <input
              type="text"
              name="lawyerName"
              placeholder="Enter Your Name"
              required
              className="rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink">
            Email Address
            <input
              type="email"
              name="lawyerEmail"
              placeholder="Enter Your Email Address"
              required
              className="rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink">
            Law Firm / Company
            <input
              type="text"
              name="firmName"
              placeholder="Enter Your Law Firm or Company Name"
              required
              className="rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-ink">
            Practice Specialty
            <input
              type="text"
              name="specialty"
              placeholder="Enter Your Practice Specialty"
              required
              className="rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="col-span-full flex flex-col gap-2 text-sm font-semibold text-ink">
            Professional Summary / Bio
            <textarea
              name="requestMessage"
              rows={3}
              placeholder="Describe your experience and practice goals..."
              required
              className="resize-y rounded-lg border border-border-subtle px-4 py-2.5 text-sm font-normal focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
            />
          </label>
          <label className="col-span-full flex flex-col gap-2 text-sm font-semibold text-ink">
            Upload CV Document (PDF Format Only)
            <input
              type="file"
              name="documents"
              accept="application/pdf"
              required
              className="rounded-lg border border-border-subtle bg-page-bg p-2.5 text-sm font-normal file:mr-4 file:rounded-md file:border-none file:bg-navy file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-navy-light"
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="col-span-full rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Request to Admin"}
          </button>
        </form>

        {message && (
          <div
            className={`mt-6 rounded-lg border p-4 text-sm font-medium ${
              message.type === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}
      </section>

      <section className="rounded-xl border border-border-subtle bg-white p-6 sm:p-8">
        <div className="mb-6 border-b-2 border-slate-100 pb-6">
          <h2 className="font-serif text-2xl font-semibold text-ink">Your Submissions</h2>
        </div>
        {requests.length === 0 ? (
          <p className="text-sm text-ink-muted">You have not submitted any profile requests yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {[...requests]
              .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
              .map((request) => (
                <RequestCard key={request.id} request={request} onViewDoc={openPDFViewer} />
              ))}
          </div>
        )}
      </section>
    </div>
  );
}






// languge supporting 
// Updated licence*2 d/c documents d/t cvs 
// payment method start upto 
// talk the lawyers members