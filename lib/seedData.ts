import type { LawyerRequest } from "./types";

export const seedLawyerRequests: LawyerRequest[] = [
  {
    id: "seed-1",
    lawyerName: "Sarah Whitfield",
    lawyerEmail: "s.whitfield@whitfieldlaw.com",
    firmName: "Whitfield & Associates",
    specialty: "Corporate Law",
    requestMessage:
      "15 years advising mid-market companies on M&A, governance, and commercial contracts.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-01-05T09:30:00.000Z",
  },
  {
    id: "seed-2",
    lawyerName: "Marcus Chen",
    lawyerEmail: "marcus.chen@chenimmigration.com",
    firmName: "Chen Immigration Group",
    specialty: "Immigration Law",
    requestMessage:
      "Dedicated to family-based and employment visa petitions, with a 96% approval rate over the last five years.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-01-12T14:15:00.000Z",
  },
  {
    id: "seed-3",
    lawyerName: "Elena Rodriguez",
    lawyerEmail: "erodriguez@rodriguezfamilylaw.com",
    firmName: "Rodriguez Family Law",
    specialty: "Family Law",
    requestMessage:
      "Compassionate representation in divorce, custody, and adoption proceedings for over a decade.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-01-18T11:00:00.000Z",
  },
  {
    id: "seed-4",
    lawyerName: "David Okafor",
    lawyerEmail: "d.okafor@okaforcriminaldefense.com",
    firmName: "Okafor Criminal Defense",
    specialty: "Criminal Defense",
    requestMessage:
      "Former public defender now handling felony and misdemeanor defense with a focus on fair outcomes.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-01-22T08:45:00.000Z",
  },
  {
    id: "seed-5",
    lawyerName: "Priya Anand",
    lawyerEmail: "priya.anand@anandrealty.law",
    firmName: "Anand Real Estate Law",
    specialty: "Real Estate Law",
    requestMessage:
      "Specializing in residential and commercial closings, title disputes, and landlord-tenant matters.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-02-02T16:20:00.000Z",
  },
  {
    id: "seed-6",
    lawyerName: "James Falkner",
    lawyerEmail: "jfalkner@falknerip.com",
    firmName: "Falkner Intellectual Property",
    specialty: "Intellectual Property",
    requestMessage:
      "Registered patent attorney assisting startups with trademarks, patents, and licensing agreements.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-02-09T10:00:00.000Z",
  },
  {
    id: "seed-7",
    lawyerName: "Monica Reyes",
    lawyerEmail: "monica@reyesinjurylaw.com",
    firmName: "Reyes Injury Law",
    specialty: "Personal Injury",
    requestMessage:
      "Contingency-fee representation for car accident, slip-and-fall, and workplace injury victims.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-02-14T13:30:00.000Z",
  },
  {
    id: "seed-8",
    lawyerName: "Thomas Ng",
    lawyerEmail: "t.ng@ngemploymentlaw.com",
    firmName: "Ng Employment Law",
    specialty: "Employment Law",
    requestMessage:
      "Representing employees in wrongful termination, discrimination, and wage-and-hour disputes.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-02-20T09:00:00.000Z",
  },
  {
    id: "seed-9",
    lawyerName: "Catherine Ubel",
    lawyerEmail: "cubel@ubeltaxlaw.com",
    firmName: "Ubel Tax Law",
    specialty: "Tax Law",
    requestMessage:
      "CPA and attorney helping individuals and small businesses resolve IRS disputes and plan tax strategy.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-03-01T15:45:00.000Z",
  },
  {
    id: "seed-10",
    lawyerName: "Robert Halloway",
    lawyerEmail: "rhalloway@hallowaybankruptcy.com",
    firmName: "Halloway Bankruptcy Group",
    specialty: "Bankruptcy Law",
    requestMessage:
      "Guiding individuals and small businesses through Chapter 7 and Chapter 13 filings with clarity and care.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-03-08T12:10:00.000Z",
  },
  {
    id: "seed-11",
    lawyerName: "Grace Lindqvist",
    lawyerEmail: "grace@lindqvistestates.com",
    firmName: "Lindqvist Estate Planning",
    specialty: "Estate Planning",
    requestMessage:
      "Drafting wills, trusts, and powers of attorney tailored to each family's long-term goals.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-03-15T09:25:00.000Z",
  },
  {
    id: "seed-12",
    lawyerName: "Anthony Discepolo",
    lawyerEmail: "adiscepolo@discepololitigation.com",
    firmName: "Discepolo Civil Litigation",
    specialty: "Civil Litigation",
    requestMessage:
      "Trial-tested counsel for contract disputes, business torts, and complex civil claims.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-03-22T14:00:00.000Z",
  },
  {
    id: "seed-13",
    lawyerName: "Fatima Al-Sayed",
    lawyerEmail: "falsayed@alsayedenviro.com",
    firmName: "Al-Sayed Environmental Law",
    specialty: "Environmental Law",
    requestMessage:
      "Advising municipalities and developers on compliance with environmental regulations and permitting.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-03-29T10:50:00.000Z",
  },
  {
    id: "seed-14",
    lawyerName: "Kevin Marsh",
    lawyerEmail: "kmarsh@marshhealthlaw.com",
    firmName: "Marsh Health Care Law",
    specialty: "Health Care Law",
    requestMessage:
      "Counsel for physicians, clinics, and health systems on regulatory compliance and licensing matters.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-04-04T08:15:00.000Z",
  },
  {
    id: "seed-15",
    lawyerName: "Isabella Moreau",
    lawyerEmail: "imoreau@moreauentertainment.law",
    firmName: "Moreau Entertainment Law",
    specialty: "Entertainment Law",
    requestMessage:
      "Negotiating contracts and protecting intellectual property for musicians, actors, and independent studios.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-04-11T17:00:00.000Z",
  },
  {
    id: "seed-16",
    lawyerName: "Nathaniel Osei",
    lawyerEmail: "nosei@oseimaritime.com",
    firmName: "Osei Maritime Law",
    specialty: "Maritime Law",
    requestMessage:
      "Representing shipping companies and crew members in admiralty claims and cargo disputes.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "approved",
    createdAt: "2026-04-18T11:40:00.000Z",
  },
  {
    id: "seed-17",
    lawyerName: "Diane Kowalski",
    lawyerEmail: "dkowalski@kowalskisecurities.com",
    firmName: "Kowalski Securities Law",
    specialty: "Securities Law",
    requestMessage:
      "Guiding companies through SEC compliance, private placements, and securities litigation.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "pending",
    createdAt: "2026-06-20T09:00:00.000Z",
  },
  {
    id: "seed-18",
    lawyerName: "Samuel Iverson",
    lawyerEmail: "siverson@iversonhumanrights.org",
    firmName: "Iverson Human Rights Practice",
    specialty: "Human Rights Law",
    requestMessage:
      "Advocating for asylum seekers and civil rights plaintiffs in federal court.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "pending",
    createdAt: "2026-06-28T13:20:00.000Z",
  },
  {
    id: "seed-19",
    lawyerName: "Olivia Bennett",
    lawyerEmail: "obennett@bennettcorporate.com",
    firmName: "Bennett Corporate Advisors",
    specialty: "Corporate Law",
    requestMessage:
      "Recently relocated practice focused on venture financing and startup counsel.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "pending",
    createdAt: "2026-07-10T10:05:00.000Z",
  },
  {
    id: "seed-20",
    lawyerName: "Gregory Pham",
    lawyerEmail: "gpham@phamdefense.com",
    firmName: "Pham Defense Group",
    specialty: "Criminal Defense",
    requestMessage:
      "Application submitted with incomplete bar verification documentation.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "rejected",
    createdAt: "2026-05-15T09:00:00.000Z",
  },
  {
    id: "seed-21",
    lawyerName: "Heather Sloane",
    lawyerEmail: "hsloane@sloanetax.com",
    firmName: "Sloane Tax Advisory",
    specialty: "Tax Law",
    requestMessage:
      "Firm license could not be verified against the state bar registry at time of review.",
    documents: [
      { id: "seed-cv", name: "The Yohannes's CV.pdf", url: "/seed-documents/yohannes-cv.pdf" },
    ],
    status: "rejected",
    createdAt: "2026-05-22T15:30:00.000Z",
  },
];
