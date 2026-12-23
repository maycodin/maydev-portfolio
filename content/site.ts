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
  headline: "I helped build a rural pharmacy. Now I build health technology.",
  intro:
    "I work on software that gets affordable medicine and donated blood to the people who need them, and I make health content that helps people stay well in the first place.",
  github: "https://github.com/maycodin",
  instagram: "https://www.instagram.com/maygrammm" as string | null,
  linkedin: "https://www.linkedin.com/in/abdulbaasit-mayokun-812643233" as string | null,
  email: "mayokun777@gmail.com" as string | null,
};

export const about = {
  heading: "Where medicine and software meet",
  photo: { src: "/images/abdulbaasit-seated.jpg", alt: "Abdulbaasit Mayokun seated in a wood-panelled lecture hall" },
  body: [
    "I am Abdulbaasit, from Nigeria. I learned what health care needs on the ground, setting up a pharmacy in a rural community. Now I work on software for the same kinds of problems.",
    "I help build Bvida, which gets medicine to people before it expires, and BloodLines, which connects hospitals with blood donors. I am a front-end developer on both, working alongside their teams.",
  ],
  education: {
    course: "MPhil in Population Health Sciences",
    place: "University of Cambridge, as a Commonwealth Scholar",
  },
};

export const pharmacy = {
  name: "Axias Pharmacy",
  url: "https://www.axiaspharmacy.com/",
  location: "Ayetoro, Ogun State, Nigeria",
  photo: { src: "/images/abdulbaasit-outdoors.jpg", alt: "Abdulbaasit Mayokun outdoors in a navy suit, holding a pair of glasses" },
  heading: "Building a rural pharmacy from scratch",
  body: [
    "I helped develop Axias Pharmacy from the very beginning. I was the person on the ground, turning a plan into a working pharmacy for a rural community.",
    "Axias now runs a hub and spoke telepharmacy network from Ayetoro. A main pharmacy supports smaller sites with remote consultations and delivery.",
  ],
  workHeading: "What I handled",
  work: [
    "Recruiting and training staff",
    "Medication handling",
    "Designing community health programmes",
    "Data collection and digital records",
  ],
  figure: { from: "40 km", to: "10 km", text: "The average journey to care, before and after, as reported by Axias." },
};

export const prevention = {
  heading: "Prevention, explained on Instagram",
  body: "Not every health problem has to reach a pharmacy counter. On Instagram I make preventive public health content, so people can act early and look after themselves and their families.",
  reel: {
    title: "Sleep is not a luxury",
    text: "A short reminder to put rest on the same level as work.",
    url: "https://www.instagram.com/reel/DMGLoGVI2xy/",
  },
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
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "bvida",
    name: "Bvida",
    theme: "bvida",
    years: "2024 to 2026",
    summary:
      "A marketplace where pharmacies sell short-dated medicines at a discount, so good stock reaches patients before it expires.",
    role: "Front-end development",
    problem:
      "Pharmacies lose money when medicine expires on the shelf, while patients nearby go without because the same medicine costs too much.",
    approach:
      "Bvida connects the two. Pharmacies and suppliers list good medicines that are close to their expiry date, and patients, pharmacies and hospitals buy them for less.",
    listHeading: "From shelf to patient",
    list: [
      { title: "List", text: "A seller adds short-dated stock with its price and time to expiry." },
      { title: "Find", text: "A buyer browses by category and sees the discount and the expiry clearly." },
      { title: "Check", text: "Medicines that need a prescription are labelled before checkout." },
      { title: "Order", text: "Prescription orders continue on WhatsApp with the details already filled in." },
    ],
    contribution: [
      "Built the shop, category and cart pages for the first version in 2024.",
      "Set up the Medusa.js store backend with another developer.",
      "Added the prescription checkout: clear labels across the shop, and a WhatsApp step with a pre-filled order.",
      "Added the hospital licence field for sellers, and the indications and dosage type fields for medicines.",
    ],
    images: [
      {
        src: "/images/bvida-shop.jpg",
        alt: "Bvida shop page listing discounted medicines by category, each with its price and months to expiry",
        caption: "The 2024 shop page I built, shown with sample products.",
      },
    ],
    links: [
      { label: "Open the 2024 shop demo", url: "https://bvida-frontend.vercel.app/Shop" },
      { label: "Bvida on MIT Solve", url: "https://solve.mit.edu/solutions/95713" },
      { label: "2024 code on GitHub", url: "https://github.com/DevboyFaari/Bvida-frontend" },
    ],
  },
  {
    slug: "bloodlines",
    name: "BloodLines",
    theme: "bloodlines",
    years: "2025 to 2026",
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
      "Set up the web app and built its landing page.",
      "Built the first version of the hospital dashboard, covering blood requests, inventory and activity.",
      "Built the volunteer leader dashboard, with donor search and analytics.",
      "Wrote the backend integration requirements, then connected the team's sign-up, login, email verification and password reset to the live backend.",
    ],
    images: [
      {
        src: "/images/bloodlines-bridger.jpg",
        alt: "BloodLines Bridger dashboard with a button to post a blood request, fulfilment rate and monthly activity",
        caption: "The first version of the hospital dashboard, shown with demo data.",
      },
      {
        src: "/images/bloodlines-pulse.jpg",
        alt: "BloodLines Pulse Leader dashboard with request totals, fulfilment rate and activity",
        caption: "The volunteer leader dashboard, shown with demo data.",
      },
    ],
    links: [
      { label: "BloodLines Health Foundation", url: "https://bloodlinesfoundation.org" },
      { label: "Web app code on GitHub", url: "https://github.com/maycodin/Bloodlines-webapp" },
    ],
  },
];
