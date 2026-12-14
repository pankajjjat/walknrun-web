import process1 from "@/assets/photos/process-1.jpg";
import process2 from "@/assets/photos/process-2.jpg";
import process3 from "@/assets/photos/process-3.jpg";
import process4 from "@/assets/photos/process-4.jpg";

export const site = {
  name: "WalkNRun",
  legalName: "Walk N Run India",
  tagline: "Advance neuro rehabilitation & physiotherapy",
  description:
    "Multidisciplinary rehabilitation and physiotherapy centres in Gurugram, Noida and Bharatpur. Personalised, evidence-based care for neurological, orthopaedic and post-surgical recovery.",
  url: "https://walknrunindia.com",
  email: "info@walknrunindia.com",
  socials: {
    facebook: "https://www.facebook.com/DrManojGauriPhysio",
    instagram: "https://www.instagram.com/walk_n_run_india",
    youtube: "https://www.youtube.com/@manojsingh2884",
  },
};

export type Branch = {
  city: string;
  state: string;
  address: string;
  pin: string;
  phone: string;
  phoneHref: string;
  maps: string;
};

export const branches: Branch[] = [
  {
    city: "Gurugram",
    state: "Haryana",
    address: "262 P, Sector 52, opposite Artemis Hospital",
    pin: "122003",
    phone: "+91 92113 34887",
    phoneHref: "tel:+919211334887",
    maps: "https://maps.app.goo.gl/1qWWVuK8mHrQe6i47",
  },
  {
    city: "Noida",
    state: "Uttar Pradesh",
    address: "PKB 79-80, Sector 122, Parthala Chowk, near MD City Hospital",
    pin: "201316",
    phone: "+91 74287 48979",
    phoneHref: "tel:+917428748979",
    maps: "https://maps.app.goo.gl/LuSGhG5JrXCutzor5",
  },
  {
    city: "Bharatpur",
    state: "Rajasthan",
    address: "Near Arya Agencies, Circular Road",
    pin: "321001",
    phone: "+91 85598 26826",
    phoneHref: "tel:+918559826826",
    maps: "https://maps.app.goo.gl/kUJroCsHGbaGXKFJ7",
  },
];

export const stats = [
  { value: "21+", label: "Years of care", note: "Since 2004" },
  { value: "10,000+", label: "Lives transformed", note: "Recovery journeys" },
  { value: "3", label: "Centres across India", note: "Gurugram · Noida · Bharatpur" },
  { value: "5", label: "Specialist clinicians", note: "Multidisciplinary team" },
];

export const values = [
  {
    title: "Compassion",
    body: "Every recovery journey is personal, and we treat each patient with empathy, respect and understanding.",
  },
  {
    title: "Excellence",
    body: "High-quality rehabilitation through continuous learning, clinical expertise and best practices.",
  },
  {
    title: "Patient-centred care",
    body: "Treatment plans are tailored to each person's needs, goals and lifestyle.",
  },
  {
    title: "Integrity",
    body: "Honest communication, ethical practice and lasting relationships built on trust.",
  },
  {
    title: "Innovation",
    body: "Modern rehabilitation techniques and advanced technologies for better outcomes.",
  },
  {
    title: "Collaboration",
    body: "A multidisciplinary team working together across every stage of rehabilitation.",
  },
];

export const timeline = [
  { year: "2004", text: "Started Gauri Physiotherapy in our own residential space." },
  { year: "2005–06", text: "Opened our first commercial clinic for pain management." },
  { year: "2007–08", text: "Began outsourced physiotherapy services for leading hospitals across Rajasthan." },
  { year: "2008–09", text: "Second branch in Bharatpur, introducing Rajasthan's first Class 4 laser and Zimmer therapy equipment." },
  { year: "2014–15", text: "Established a dedicated paediatric care centre." },
  { year: "2017–18", text: "Introduced magnetic stimulation therapy in Bharatpur." },
  { year: "2018–19", text: "Organised our first national-level sports connect event in Delhi." },
  { year: "2019–20", text: "Established Rajasthan's first in-house rehabilitation facility for neurological patients." },
  { year: "2021–22", text: "Treated 5,000+ patients with remarkable recovery outcomes." },
  { year: "2023", text: "Opened the largest neuro rehabilitation centre of North India in Noida, with a 60+ in-patient facility." },
  { year: "2024–25", text: "Added advanced rehabilitation technologies: tilt tables, RhyMo, Emcella, cognitive and virtual rehabilitation." },
  { year: "2025", text: "Opened India's most advanced neuro rehabilitation centre in Sector 52, Gurugram." },
];

export const process = [
  {
    title: "Personalised assessment",
    body: "A detailed evaluation of movement, strength, function and goals with a rehabilitation specialist.",
    photo: process1,
  },
  {
    title: "Customised treatment protocols",
    body: "A plan built around your condition, lifestyle and what recovery means for you.",
    photo: process2,
  },
  {
    title: "Training & rehabilitation",
    body: "Structured therapy sessions combining manual techniques, exercise and technology-assisted rehab.",
    photo: process3,
  },
  {
    title: "Continuous monitoring",
    body: "Progress is measured and the plan adjusted, with support for families and caregivers.",
    photo: process4,
  },
];

export const whyUs = [
  {
    title: "Expert physiotherapists",
    body: "A multidisciplinary team of neuro physiotherapists, occupational therapists and rehabilitation specialists.",
  },
  {
    title: "A unique approach",
    body: "Evidence-based protocols adapted to each patient, not one-size-fits-all treatment.",
  },
  {
    title: "Highly rated care",
    body: "Decades of outcomes across orthopaedic, neurological and sports rehabilitation.",
  },
  {
    title: "Personalised support",
    body: "Individualised programmes with guidance for families and caregivers at every step.",
  },
];
