import type { Metadata } from "next";
import ProjectDetailTemplate from "@/components/ProjectDetailTemplate";
import { INDIRA_MAI_NAGAR_DATA } from "@/data/projectsData";

export const metadata: Metadata = {
  title: INDIRA_MAI_NAGAR_DATA.pageTitle,
  description:
    "Indira Mai Nagar by Patil Group (Since 1982) — Thoughtfully planned residential plots and community living in Tal. Shahada, Dist. Nandurbar.",
};

export default function IndiraMaiNagarPage() {
  return <ProjectDetailTemplate project={INDIRA_MAI_NAGAR_DATA} />;
}
