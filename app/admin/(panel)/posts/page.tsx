import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { requireUser } from "@/lib/session";
import { button, card } from "../../ui";

export default async function Posts() {
  await requireUser();
  const posts = await getAllPosts();
  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-3xl">Articles</h1>
        <Link href="/admin/posts/new" className={button}>New article</Link>
      </div>
      {posts.length === 0 && <p>No articles yet.</p>}
      <ul className="grid gap-3">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/admin/posts/${post.id}`} className={`${card} flex justify-between gap-4 hover:underline`}>
              <span className="font-semibold">{post.title}</span>
              <span>{post.published ? "Published" : "Draft"}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
