import { Metadata } from "next";
import ResourcesContent from "./ResourcesContent";

export const metadata: Metadata = {
  title: "Tài nguyên",
  description: "Kho tài nguyên phong phú: Ebook, video, công cụ và template cho công việc và học tập.",
  openGraph: {
    title: "Tài nguyên | MultiHub",
    description: "Kho tài nguyên phong phú cho công việc và học tập.",
    type: "website",
  },
};

export default function ResourcesPage() {
  return <ResourcesContent />;
}
