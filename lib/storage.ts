import type { LawyerRequest, RequestStatus } from "./types";
import { seedLawyerRequests } from "./seedData";

const STORAGE_KEY = "lexington-lawyer-requests";

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSnapshot: LawyerRequest[] = [];
const emptySnapshot: LawyerRequest[] = [];

function parse(raw: string | null): LawyerRequest[] {
  try {
    return JSON.parse(raw || "[]");
  } catch (error) {
    console.warn("Unable to read stored requests", error);
    return [];
  }
}

function notify(): void {
  listeners.forEach((listener) => listener());
}

/** First-ever visit: the key has never been written, so seed it with sample lawyers. */
function ensureSeeded(): void {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null || raw === "[]") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedLawyerRequests));
  }
}

export function loadRequests(): LawyerRequest[] {
  if (typeof window === "undefined") return [];
  ensureSeeded();
  return parse(localStorage.getItem(STORAGE_KEY));
}

export function saveRequests(requests: LawyerRequest[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  notify();
}

export function addRequest(request: LawyerRequest): void {
  const requests = loadRequests();
  requests.push(request);
  saveRequests(requests);
}

export function updateRequestStatus(id: string, status: RequestStatus): void {
  const requests = loadRequests();
  const nextRequests = requests.map((request) =>
    request.id === id ? { ...request, status } : request
  );
  saveRequests(nextRequests);
}

export function updateRequest(id: string, updates: Partial<LawyerRequest>): void {
  const requests = loadRequests();
  const nextRequests = requests.map((request) =>
    request.id === id ? { ...request, ...updates, id: request.id } : request
  );
  saveRequests(nextRequests);
}

export function deleteRequest(id: string): void {
  const requests = loadRequests();
  saveRequests(requests.filter((request) => request.id !== id));
}

/** For useSyncExternalStore: subscribes to same-tab writes and cross-tab `storage` events. */
export function subscribeRequests(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

/** For useSyncExternalStore: returns a cached reference unless the underlying data changed. */
export function getRequestsSnapshot(): LawyerRequest[] {
  if (typeof window === "undefined") return emptySnapshot;
  ensureSeeded();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = parse(raw);
  return cachedSnapshot;
}

export function getServerRequestsSnapshot(): LawyerRequest[] {
  return emptySnapshot;
}
