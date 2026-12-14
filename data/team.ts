import type { StaticImageData } from "next/image";
import manoj from "@/assets/photos/team/manoj.jpg";
import kalpana from "@/assets/photos/team/kalpana.jpg";
import washid from "@/assets/photos/team/washid.jpg";
import shakal from "@/assets/photos/team/shakal.jpg";
import kashmira from "@/assets/photos/team/kashmira.jpg";

export type Member = {
  name: string;
  role: string;
  credentials: string;
  photo: StaticImageData;
};

export const team: Member[] = [
  { name: "Dr. Manoj Singh", role: "Founder & Director", credentials: "Physiotherapist", photo: manoj },
  { name: "Dr. Kalpana Singh", role: "MD & CEO", credentials: "Physiotherapist", photo: kalpana },
  { name: "Dr. Washid Ansari", role: "Team Leader, Neurology", credentials: "Neuro physiotherapist", photo: washid },
  { name: "Dr. Shakal Dev Ganda", role: "Senior Physiotherapist & Team Leader, Neurology", credentials: "Physiotherapist", photo: shakal },
  { name: "Dr. Kashmira Dongardive", role: "Consultant Neuro Physiotherapist", credentials: "PT", photo: kashmira },
];
