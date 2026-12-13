import Image from "next/image";
import Link from "next/link";
import Decorated from "@/app/components/Decorated";
import SiteHeader from "@/app/components/SiteHeader";
import { pageMetadata } from "@/lib/content";
import { getPublishedPosts } from "@/lib/posts";

export const generateMetadata = () => pageMetadata("/blog");

export default async function Blog() {
  const posts = await getPublishedPosts();
  return (
    <>
      <SiteHeader />
      <main>
        <Decorated as="div" spot="blog.list">
        <div className="mx-auto w-full max-w-3xl px-6 py-10 md:px-10 md:py-16">
        <h1 className="text-[2.25rem] md:text-[3.25rem]">Articles</h1>
        {posts.length === 0 && <p className="mt-6">New articles are on the way.</p>}
        <ul className="mt-8 divide-y divide-tide">
          {posts.map((post) => (
            <li key={post.id} className="py-8">
              <Link href={`/blog/${post.slug}`} className="group block">
                {post.image && (
                  <Image src={post.image} alt="" width={1200} height={675} sizes="(min-width: 768px) 690px, 100vw" className="mb-5 aspect-video w-full rounded-2xl object-cover" />
                )}
                <h2 className="text-2xl! group-hover:underline md:text-3xl!">{post.title}</h2>
                <p className="mt-2 text-base">{post.published_on}</p>
                <p className="mt-2">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
        </div>
        </Decorated>
      </main>
    </>
  );
}
