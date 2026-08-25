import { useEffect, useState } from "react";
import { loadRequests, subscribeRequests } from "./storage";
import { seedLawyerRequests } from "./seedData";
import type { LawyerRequest } from "./types";

function getSeededRequests(requests: LawyerRequest[]): LawyerRequest[] {
  if (requests.length === 0) return seedLawyerRequests;
  const hasApproved = requests.some((request) => request.status === "approved");
  return hasApproved ? requests : seedLawyerRequests;
}

export function useRequests(): LawyerRequest[] {
  const [requests, setRequests] = useState<LawyerRequest[]>(seedLawyerRequests);

  useEffect(() => {
    function updateRequests(): void {
      const loaded = loadRequests();
      setRequests(getSeededRequests(loaded));
    }

    updateRequests();
    const unsubscribe = subscribeRequests(updateRequests);
    return unsubscribe;
  }, []);

  return requests;
}
