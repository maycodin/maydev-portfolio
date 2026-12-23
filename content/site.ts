/**
 * Everything the site says lives in this file.
 *
 * A value of `null` means "still needed". While `draft` is true, those gaps
 * show up on the page as dashed notes. Set `draft` to false when the site is
 * ready: the notes disappear and search engines are allowed to index it.
 */
export const draft = true;

export const person = {
  name: "Abdulbaasit Mayokun",
  headline: "I manage a rural pharmacy and build health technology.",
  intro:
    "I work on software that gets affordable medicine and donated blood to the people who need them, and I make health content that helps people stay well in the first place.",
  github: "https://github.com/maycodin",
  instagram: null as string | null, // e.g. "https://www.instagram.com/yourhandle"
  linkedin: null as string | null,
  email: null as string | null,
  portrait: null as string | null, // e.g. "/images/portrait.jpg"
};

export const pharmacy = {
  name: "Exias Pharmacy",
  location: null as string | null,
  photo: null as string | null, // e.g. "/images/pharmacy.jpg"
  heading: "The only pharmacy in its community",
  body: [
    "I manage Exias Pharmacy, the single pharmacy serving a rural area. When it is the only one, being out of stock or out of date is not a small inconvenience for the people who depend on it.",
    "That is the view I bring to health technology. The products I work on deal with the same questions a pharmacy faces every day: what is on the shelf, who needs it, and how quickly the two can meet.",
  ],
};

export const prevention = {
  heading: "Prevention, explained on Instagram",
  body: "Not every health problem has to reach a pharmacy counter. On Instagram I make preventive public health content, so people can act early and look after themselves and their families.",
  posts: [] as { title: string; url: string; image: string }[],
};

export type Project = {
  slug: string;
  name: string;
  theme: "bvida" | "bloodlines";
  years: string;
  summary: string;
  role: string;
  problem: string;
  approach: string;
  listHeading: string;
  list: { title: string; text: string }[];
  contribution: string[];
  images: { src: string; alt: string; caption: string }[];
  code: string;
  live: string | null;
};

export const projects: Project[] = [
  {
    slug: "bvida",
    name: "Bvida",
    theme: "bvida",
    years: "2024",
    summary:
      "A marketplace where pharmacies sell short-dated medicines at a discount, so good stock reaches patients before it expires.",
    role: "Front-end development",
    problem:
      "Pharmacies lose money when medicine expires on the shelf, while patients nearby go without because the same medicine costs too much.",
    approach:
      "Bvida connects the two. Pharmacies, wholesalers, hospitals and manufacturers list quality medicines that are close to their expiry date, and patients buy them at much lower prices.",
    listHeading: "How medicine moves through Bvida",
    list: [
      { title: "Spot it early", text: "Expiry monitoring flags stock that is running short on time." },
      { title: "List it", text: "The pharmacy or distributor offers it at a reduced price." },
      { title: "Reach a patient", text: "Someone who needs the medicine buys it for less." },
      { title: "Waste less", text: "Stock that would have been written off is used, or donated to NGOs." },
    ],
    contribution: [
      "Started the first web build of the Bvida landing page.",
      "Contributed to the team's later front-end repository.",
    ],
    images: [
      {
        src: "/images/bvida-home.jpg",
        alt: "Bvida home page with a diagram linking distributors, hospitals and pharmacies to patients and NGOs",
        caption: "The Bvida home page, mapping who supplies and who benefits.",
      },
    ],
    code: "https://github.com/maycodin/Bvida",
    live: null,
  },
  {
    slug: "bloodlines",
    name: "BloodLines",
    theme: "bloodlines",
    years: "2026",
    summary:
      "A community network that connects patients who need blood with donors close by who can give it.",
    role: "Front-end development",
    problem:
      "When a patient needs blood, the hospital has to find a matching donor quickly. Too often that search depends on phone calls and luck.",
    approach:
      "BloodLines gives everyone in that chain a place in one system. Hospitals raise a request, nearby donors are alerted, and blood banks share what they have.",
    listHeading: "Four groups, one network",
    list: [
      { title: "Donors", text: "Register, receive alerts when their blood type is needed, and track their impact." },
      { title: "Bridgers", text: "Hospital professionals who raise the alert when a patient needs blood." },
      { title: "Blood banks", text: "Store tested blood and share inventory and shortages." },
      { title: "Pulse Leaders", text: "Volunteers who organise drives and teach people about donating." },
    ],
    contribution: [
      "Built the Bridger dashboard, where hospital staff post requests and see blood inventory.",
      "Built the Pulse Leader dashboard for volunteers who coordinate donations.",
      "Added sections of the public site, including testimonials and FAQs.",
    ],
    images: [
      {
        src: "/images/bloodlines-bridger.jpg",
        alt: "BloodLines Bridger dashboard with a button to post a blood request, fulfilment rate and monthly activity",
        caption: "The Bridger dashboard, shown with demo data.",
      },
      {
        src: "/images/bloodlines-pulse.jpg",
        alt: "BloodLines Pulse Leader dashboard with request totals, fulfilment rate and activity",
        caption: "The Pulse Leader dashboard, shown with demo data.",
      },
    ],
    code: "https://github.com/maycodin/Bloodlines-webapp",
    live: null,
  },
];
