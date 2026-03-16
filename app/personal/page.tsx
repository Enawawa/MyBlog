import type { Metadata } from "next";
import CategoryLandingPage from "../components/CategoryLandingPage";
import { NAV_STRUCTURE } from "@/lib/navigation";

const category = NAV_STRUCTURE.personal;

export const metadata: Metadata = {
  title: category.seoTitle,
  description: category.seoDescription,
};

export default function PersonalPage() {
  return <CategoryLandingPage categoryKey="personal" />;
}
