export type Language = "am" | "en";

export const LANGUAGES: Record<Language, string> = {
  am: "አማርኛ",
  en: "English",
};

export const translations: Record<Language, Record<string, string>> = {
  am: {
    directory: "ሊክስንግተን እና ተባባሪዎች",
    findLawyer: "ተረጋገጠ ጠበቅ ያግኙ",
    directory_nav: "ዱ ረክተሪ",
    contacts_nav: "ዋና ስልክ",
    reviews_nav: "ግምገማዎች",
    profile_nav: "ቅጁ",
    topRated: "ከፍተኛ ደረጃ",
    newest: "ነጋዴ",
    mostReviews: "አብዛኛዎቹ ግምገማዎች",
    allSpecialties: "ሁሉም ስፌቶች",
    language: "ቋንቋ",
  },
  en: {
    directory: "Lexington & Associates",
    findLawyer: "Find a Verified Lawyer",
    directory_nav: "Directory",
    contacts_nav: "Contacts",
    reviews_nav: "Reviews",
    profile_nav: "Profile",
    topRated: "Top Rated",
    newest: "Newest",
    mostReviews: "Most Reviews",
    allSpecialties: "All Specialties",
    language: "Language",
  },
  
};

export const t = (key: string, lang: Language): string => {
  return translations[lang][key as keyof typeof translations.am] || key;
};
