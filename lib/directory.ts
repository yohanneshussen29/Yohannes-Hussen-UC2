import type { LawyerRequest, SortOption } from "./types";

export function getUniqueSpecialties(approvedLawyers: LawyerRequest[]): string[] {
  const specialties = new Set<string>();
  approvedLawyers.forEach((lawyer) => {
    if (lawyer.specialty) {
      specialties.add(lawyer.specialty);
    }
  });
  return Array.from(specialties).sort();
}

export function sortLawyers(lawyers: LawyerRequest[], sortBy: SortOption): LawyerRequest[] {
  switch (sortBy) {
    case "Newest":
      return [...lawyers].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    case "Top Rated":
      return [...lawyers].sort((a, b) => a.lawyerName.localeCompare(b.lawyerName));
    case "Relevance":
    default:
      return lawyers;
  }
}

export function filterLawyersBySpecialty(
  lawyers: LawyerRequest[],
  specialty: string
): LawyerRequest[] {
  if (!specialty) return lawyers;
  return lawyers.filter((lawyer) => lawyer.specialty === specialty);
}

export function filterLawyersBySearch(
  lawyers: LawyerRequest[],
  searchTerm: string
): LawyerRequest[] {
  const term = searchTerm.toLowerCase().trim();
  if (!term) return lawyers;
  return lawyers.filter((lawyer) => {
    const name = lawyer.lawyerName.toLowerCase();
    const specialty = lawyer.specialty.toLowerCase();
    return name.includes(term) || specialty.includes(term);
  });
}
