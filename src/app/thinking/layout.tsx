import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work and writing",
  description:
    "Case studies and articles by product manager Rick Hennessey on 0-to-1 products, logistics and fleet software, AI workflows and B2B SaaS.",
};

export default function ThinkingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
