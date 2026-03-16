import type { Metadata } from "next";
import CategoryLandingPage from "../components/CategoryLandingPage";
import { NAV_STRUCTURE } from "@/lib/navigation";

const category = NAV_STRUCTURE.tools;

export const metadata: Metadata = {
  title: category.seoTitle,
  description: category.seoDescription,
};

export default function ToolsPage() {
  return <CategoryLandingPage categoryKey="tools" />;
}
