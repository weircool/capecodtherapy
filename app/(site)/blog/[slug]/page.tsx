import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import Decorated from "@/app/components/Decorated";
import JsonLd from "@/app/components/JsonLd";
import SiteHeader from "@/app/components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/app/site";
import { buttonsFrom, getHome } from "@/lib/content";
import { getPublishedPost } from "@/lib/posts";

// Posts are added from the admin, so pages render when first requested.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);
  if (!post) return {};
  const title = post.seo_title || `${post.title} | ${SITE_NAME}`;
  const description = post.seo_description || post.excerpt;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title, description, type: "article", url: `/blog/${post.slug}`, images: post.image ? [post.image] : [] },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();
  const { contactLabel, contactLink } = buttonsFrom(await getHome());

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: `${SITE_URL}/blog/${post.slug}`,
          ...(post.image && { image: post.image }),
          publisher: { "@type": "Organization", name: SITE_NAME },
        }}
      />
      <SiteHeader />
      <main>
        <Decorated as="div" spot="blog.post">
        <div className="mx-auto w-full max-w-3xl px-6 py-10 md:px-10 md:py-16">
        <Link href="/blog" className="underline underline-offset-4">All articles</Link>
        <article>
          <h1 className="mt-4 text-[2.25rem] md:text-[3.25rem]">{post.title}</h1>
          <p className="mt-3 text-base">{post.published_on}</p>
          {post.image && (
            <Image src={post.image} alt="" width={1200} height={675} preload sizes="(min-width: 768px) 690px, 100vw" className="mt-6 aspect-video w-full rounded-2xl object-cover" />
          )}
          <div className="post mt-8">
            <Markdown>{post.body}</Markdown>
          </div>
        </article>
        <p className="mt-12">
          <Link href={contactLink} className="inline-block rounded-full bg-coral px-10 py-4 font-semibold text-white hover:bg-coral-deep">
            {contactLabel}
          </Link>
        </p>
        </div>
        </Decorated>
      </main>
    </>
  );
}
