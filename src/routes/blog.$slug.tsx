import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Nota no encontrada · Successo" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} · Blog Successo` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  return (
    <article className="bg-background pb-24">
      <div className="relative aspect-[16/7] w-full overflow-hidden">
        <img src={post.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bark/70 via-bark/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-10">
            <div className="text-xs font-semibold uppercase tracking-widest text-[color:var(--leaf-soft)]">
              {post.category}
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {post.title}
            </h1>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-earth hover:text-leaf-deep">
          <ArrowLeft className="h-4 w-4" /> Volver al blog
        </Link>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-bark">
          {post.body.map((p: string, i: number) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}