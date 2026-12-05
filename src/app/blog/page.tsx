import type { Metadata } from "next";
import { BlogIndex } from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notas sobre desarrollo, seguridad y aprendizaje.",
};

export default function BlogPage() {
  return <BlogIndex />;
}
