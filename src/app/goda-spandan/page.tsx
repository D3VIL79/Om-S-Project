import type { Metadata } from "next";
import ProjectDetailTemplate from "@/components/ProjectDetailTemplate";
import { GODA_SPANDAN_DATA } from "@/data/projectsData";

export const metadata: Metadata = {
  title: GODA_SPANDAN_DATA.pageTitle,
  description:
    "Goda Spandan by Patil Group — Ongoing 4BHK luxury riverfront apartments near Someshwar Temple, Gangapur Road, Nashik.",
};

export default function GodaSpandanPage() {
  return <ProjectDetailTemplate project={GODA_SPANDAN_DATA} />;
}
