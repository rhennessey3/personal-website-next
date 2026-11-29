"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedText, Spotlight, FloatingElement } from "@/components/ui/aceternity";
import type { ImageUrlBuilder } from '@sanity/image-url/lib/types/builder';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { hero, proofPoints, resumeRequestHref, workedWith } from "@/content/profile";

interface HeroSectionProps {
  profileImage: SanityImageSource | null;
  loadingImage: boolean;
  urlFor: (source: SanityImageSource) => ImageUrlBuilder;
}

export function HeroSection({ profileImage, loadingImage, urlFor }: HeroSectionProps) {
  return (
    <section className="pt-[90px] pb-12">
      <div className="flex flex-col md:flex-row gap-8 items-center w-full">
        <div className="flex-1 space-y-6">
          <AnimatedText
            text={hero.headline}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
          />
          <p className="text-2xl font-semibold text-neutral-800 dark:text-neutral-100 max-w-2xl">
            {hero.tagline}
          </p>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl">
            {hero.subline}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Spotlight className="rounded-lg">
              <Button asChild size="lg">
                <Link href="/thinking?filter=case-studies">View My Work</Link>
              </Button>
            </Spotlight>
            <Spotlight className="rounded-lg">
              <Button variant="outline" asChild size="lg">
                <a href={resumeRequestHref}>Request my resume</a>
              </Button>
            </Spotlight>
            <Spotlight className="rounded-lg">
              <Button variant="outline" asChild size="lg">
                <Link href="/about">About Me</Link>
              </Button>
            </Spotlight>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <FloatingElement amplitude={15} frequency={0.6}>
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center overflow-hidden">
              {loadingImage ? (
                <span className="text-xl text-neutral-500">Loading...</span>
              ) : profileImage ? (
                <img
                  src={urlFor(profileImage).width(640).height(640).fit('crop').url()}
                  alt="Rick Hennessey"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xl text-neutral-500">Profile Image</span>
              )}
            </div>
          </FloatingElement>
        </div>
      </div>

      {/* Proof bar: real results, one line each */}
      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {proofPoints.map((point) => (
          <div
            key={point.value}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 p-4"
          >
            <p className="text-2xl md:text-3xl font-bold tracking-tight">{point.value}</p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{point.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
        <span className="font-semibold text-neutral-700 dark:text-neutral-300">Worked with: </span>
        {workedWith.join(" · ")}
      </p>
    </section>
  );
}
