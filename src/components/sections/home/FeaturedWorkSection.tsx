import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { featuredWork } from "@/content/profile";

export function FeaturedWorkSection() {
  return (
    <section className="pb-16">
      <div className="flex items-end justify-between gap-4 mb-6">
        <h2 className="text-3xl font-bold">Featured work</h2>
        <Link
          href="/thinking?filter=case-studies"
          className="text-sm font-semibold underline underline-offset-4 hover:opacity-80"
        >
          All case studies
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredWork.map((study) => (
          <Card key={study.href} className="flex flex-col h-full">
            <CardHeader>
              <div className="text-sm text-neutral-500 dark:text-neutral-400 mb-2">{study.tag}</div>
              <CardTitle className="text-xl">{study.title}</CardTitle>
              <CardDescription>{study.summary}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button variant="outline" asChild>
                <Link href={study.href}>Read Case Study</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
