import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { OrganicTag } from "@/components/OrganicTag";
import { Reveal } from "@/components/Reveal";
import { blogPosts } from "@/data/blog";
import { pageHead, jsonLd, breadcrumbJsonLd, SITE_URL, abs } from "@/lib/seo";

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
      ...pageHead({
        title: `${post.title} | Successo`.slice(0, 60),
        description: post.excerpt.slice(0, 158),
        path: `/blog/${post.slug}`,
        type: "article",
        image: post.image,
      }),
      scripts: [
        breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          about: post.crop,
          articleSection: post.category,
          image: abs(post.image),
          url: `${SITE_URL}/blog/${post.slug}`,
          inLanguage: "es-GT",
          author: { "@type": "Organization", name: post.authors ?? "Agroindustrias Successo" },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  return (
    <article className="bg-background pb-14">
      <div className="relative aspect-[16/7] w-full overflow-hidden">
        <img
          src={post.image}
          alt=""
          className="h-full w-full scale-105 object-cover transition-transform duration-[1200ms]"
          width={1100}
          height={688}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bark/70 via-bark/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-10">
            <OrganicTag tone="dark">{post.category}</OrganicTag>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {post.title}
            </h1>
            {post.authors && (
              <p className="mt-3 text-sm text-white/90">{post.authors}</p>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-earth hover:text-leaf-deep">
          <ArrowLeft className="h-4 w-4" /> Volver al blog
        </Link>
        {post.takeaways && post.takeaways.length > 0 && (
          <Reveal className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {post.takeaways.map((t: string) => (
              <div
                key={t}
                className="border-l-[3px] border-leaf bg-cream p-4 text-sm font-medium text-bark [border-radius:2px_18px_2px_18px]"
              >
                <Check className="mb-2 h-4 w-4 text-leaf-deep" />
                {t}
              </div>
            ))}
          </Reveal>
        )}
        <div className="mt-8 space-y-6 text-base leading-relaxed text-bark">
          {post.body.map((p: string, i: number) => (
            <Reveal as="p" key={i} delay={i * 60}>
              {p}
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}