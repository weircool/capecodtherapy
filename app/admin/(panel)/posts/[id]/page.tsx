import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts";
import { requireUser } from "@/lib/session";
import { deletePost, savePost } from "../../../actions";
import Assistant from "../../../Assistant";
import ImagePicker from "../../../ImagePicker";
import { button, card, input, quiet, Saved } from "../../../ui";

export default async function EditPost({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  await requireUser();
  const { id } = await params;
  const post = id === "new" ? null : await getPostById(Number(id) || 0);
  if (id !== "new" && !post) notFound();
  const { saved, error } = (await searchParams) as { saved?: string; error?: string };

  return (
    <>
      <h1 className="mb-5 text-3xl">{post ? "Edit article" : "New article"}</h1>
      <Saved show={saved} error={error} />
      {post?.published && <p className="mb-4"><Link className="underline" href={`/blog/${post.slug}`}>View on site</Link></p>}
      <form key={post?.id ?? "new"} action={savePost.bind(null, post?.id ?? null)} className={`${card} grid gap-4`}>
        <label>Title<input className={input} name="title" defaultValue={post?.title} required /></label>
        <label>Web address (leave empty to make one from the title)<input className={input} name="slug" defaultValue={post?.slug} /></label>
        <label>Short summary<textarea className={input} name="excerpt" defaultValue={post?.excerpt} rows={2} /></label>
        <label>
          Article (leave a blank line between paragraphs; start a line with ## for a heading, - for a list)
          <textarea className={input} name="body" defaultValue={post?.body} rows={18} />
        </label>
        <Assistant />
        <ImagePicker name="image" value={post?.image ?? ""} generate />
        <details>
          <summary className="cursor-pointer underline">Search settings (optional)</summary>
          <label className="mt-3 block">Search title<input className={input} name="seo_title" defaultValue={post?.seo_title} /></label>
          <label className="mt-3 block">Search description<textarea className={input} name="seo_description" defaultValue={post?.seo_description} rows={2} /></label>
        </details>
        <label><input type="checkbox" name="published" defaultChecked={post?.published} /> Published (visible to everyone)</label>
        <div><button className={button}>Save</button></div>
      </form>
      {post && (
        <details className="mt-4">
          <summary className="cursor-pointer underline">Delete article</summary>
          <form action={deletePost.bind(null, post.id)} className="mt-2 flex flex-wrap items-center gap-3">
            <label><input type="checkbox" name="confirm" required /> Permanently delete</label>
            <button className={quiet}>Delete</button>
          </form>
        </details>
      )}
    </>
  );
}
