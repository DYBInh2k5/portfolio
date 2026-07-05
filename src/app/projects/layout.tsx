import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tất Cả Dự Án - Võ Duy Bình Portfolio",
  description: "Khám phá tất cả các dự án của Võ Duy Bình - từ AI/ML applications đến web platforms và automation tools.",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}