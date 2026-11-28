import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Rick Hennessey, product manager: Penske Truck Leasing, Paragon Heavy, WANDR and Wood-Mode, with skills in logistics, fleet, AI, APIs and analytics.",
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
