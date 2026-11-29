import { client } from "@/sanity/client";
import { PortableText, PortableTextReactComponents } from "@portabletext/react";
import imageUrlBuilder from '@sanity/image-url';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { aiInWork, contact, education, experience, resumeRequestHref, toolkit } from '@/content/profile';

export const metadata: Metadata = {
  title: "About",
  description:
    "Rick Hennessey's career in product management, from Wood-Mode and WANDR to founding Paragon Heavy and leading Fleet Insight Mobile at Penske, plus his tools and how he uses AI.",
};

// Force dynamic rendering for every request
export const dynamic = 'force-dynamic';

// Define the expected structure of the About Page content from Sanity
interface SanityAboutPage {
  _id: string;
  pageTitle?: string; // Optional title
  contentBody: any[]; // Portable Text content is required
}

// GROQ query to fetch the single 'aboutPage' document
const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  _id,
  pageTitle,
  contentBody
}`;

// Configure image URL builder
const builder = imageUrlBuilder(client);
function urlFor(source: any) {
  return builder.image(source);
}

// Async Server Component to fetch and render the About page content
export default async function AboutPage() {
  console.log('[AboutPage] Rendering started.'); // Log start

  const portableTextComponents: Partial<PortableTextReactComponents> = {
    types: {
        image: ({ value }) => {
            if (!value?.asset?._ref) return null;
            return (
                <div className="relative w-full h-96 my-4">
                    <Image
                        src={urlFor(value).width(1200).height(800).fit('max').auto('format').url()}
                        alt={value.alt || 'Image from content'}
                        layout="fill"
                        objectFit="contain"
                        className="rounded-lg"
                    />
                </div>
            );
        }
    },
    list: {
      bullet: ({ children }: { children?: React.ReactNode }) => <ul className="list-disc pl-5 space-y-2 my-4">{children}</ul>,
      number: ({ children }: { children?: React.ReactNode }) => <ol className="list-decimal pl-5 space-y-2 my-4">{children}</ol>,
    },
    listItem: {
      bullet: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
      number: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
    },
    block: {
      h1: ({ children }: { children?: React.ReactNode }) => <h1 className="text-4xl font-bold my-6">{children}</h1>,
      h2: ({ children }: { children?: React.ReactNode }) => <h2 className="text-3xl font-semibold my-5">{children}</h2>,
      h3: ({ children }: { children?: React.ReactNode }) => <h3 className="text-2xl font-semibold my-4">{children}</h3>,
      h4: ({ children }: { children?: React.ReactNode }) => <h4 className="text-xl font-semibold my-3">{children}</h4>,
      normal: ({ children }: { children?: React.ReactNode }) => <p className="mb-4">{children}</p>,
      blockquote: ({ children }: { children?: React.ReactNode }) => <blockquote className="border-l-4 pl-4 italic my-4 text-neutral-600 dark:text-neutral-400">{children}</blockquote>,
    },
  };

  let aboutData: SanityAboutPage | null = null;
  try {
    console.log('[AboutPage] Attempting to fetch data...'); // Log before fetch
    aboutData = await client.fetch<SanityAboutPage | null>(ABOUT_PAGE_QUERY, {});
    // Log fetched data (or lack thereof)
    console.log('[AboutPage] Data fetched:', aboutData ? `Found document ID: ${aboutData._id}` : 'No data returned from query.');
  } catch (error) {
    // Log any error during the fetch itself
    console.error('[AboutPage] Error fetching data from Sanity:', error);
  }

  console.log('[AboutPage] Data found, rendering content.'); // Log before render

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight border-b pb-4">
          About Rick
        </h1>
        <p className="text-xl text-neutral-700 dark:text-neutral-200">
          I&apos;m a product manager who builds operational B2B software: the tools people use to move
          freight, run fleets and get complex, regulated work done. I&apos;ve gone from digital projects at a
          national manufacturer to founding my own logistics platform and leading a fleet app at Penske
          Truck Leasing.
        </p>
        <p className="text-lg text-neutral-600 dark:text-neutral-300">
          I do my best work on messy, real-world workflows, where the job is to understand the operation
          first, cut out steps, and ship something people trust.{" "}
          <a href={resumeRequestHref} className="font-semibold underline underline-offset-4">Request my resume</a>
          {" "}and I&apos;ll send one tailored to your role, or{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-4">email me</a>.
        </p>
      </header>

      <section aria-labelledby="experience" className="space-y-6">
        <h2 id="experience" className="text-3xl font-semibold">Experience</h2>
        <ol className="relative border-l border-neutral-300 dark:border-neutral-700 space-y-8 pl-6">
          {experience.map((role) => (
            <li key={role.company + role.dates} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-neutral-900 dark:bg-neutral-100" aria-hidden="true" />
              <p className="text-sm text-neutral-500 dark:text-neutral-400">{role.dates}</p>
              <h3 className="text-xl font-semibold">{role.company}</h3>
              <p className="font-medium text-neutral-700 dark:text-neutral-300">{role.title}</p>
              <p className="mt-1 text-neutral-600 dark:text-neutral-300">{role.result}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ai" className="space-y-4">
        <h2 id="ai" className="text-3xl font-semibold">AI in my work</h2>
        <p className="text-neutral-700 dark:text-neutral-200">{aiInWork.intro}</p>
        <h3 className="text-xl font-semibold">How I use it every day</h3>
        <ul className="list-disc pl-5 space-y-2 text-neutral-700 dark:text-neutral-200">
          {aiInWork.daily.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <h3 className="text-xl font-semibold">AI products I&apos;ve shaped</h3>
        <ul className="space-y-3">
          {aiInWork.products.map((product) => (
            <li key={product.name} className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
              <p className="font-semibold">
                {product.href ? (
                  <Link href={product.href} className="underline underline-offset-4">{product.name}</Link>
                ) : product.name}
              </p>
              <p className="text-neutral-600 dark:text-neutral-300">{product.body}</p>
            </li>
          ))}
        </ul>
        <p className="text-neutral-600 dark:text-neutral-300">
          Code and experiments are on{" "}
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">GitHub</a>.
        </p>
      </section>

      <section aria-labelledby="toolkit" className="space-y-4">
        <h2 id="toolkit" className="text-3xl font-semibold">Toolkit</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-x-6 gap-y-3">
          {toolkit.map((row) => (
            <div key={row.group} className="contents">
              <dt className="font-semibold">{row.group}</dt>
              <dd className="text-neutral-600 dark:text-neutral-300">{row.items}</dd>
            </div>
          ))}
          <div className="contents">
            <dt className="font-semibold">Education</dt>
            <dd className="text-neutral-600 dark:text-neutral-300">
              {education.map((e) => (e.detail ? `${e.school}, ${e.detail}` : e.school)).join("; ")}
            </dd>
          </div>
        </dl>
      </section>

      {aboutData?.contentBody && aboutData.contentBody.length > 0 && (
        <section aria-labelledby="beyond" className="space-y-4">
          <h2 id="beyond" className="text-3xl font-semibold">Beyond work</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <PortableText value={aboutData.contentBody} components={portableTextComponents} />
          </div>
        </section>
      )}
    </div>
  );
}
