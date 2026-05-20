import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { ArticleCard } from "../components/ArticleCard";
import { getArticle, articles, type Article } from "../lib/data";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/article/$slug")({
  component: ArticlePage,
  loader: ({ params }): Article => {
    const a = getArticle(params.slug);
    if (!a) throw notFound();
    return a;
  },
});

function ArticlePage() {
  const a = Route.useLoaderData() as Article;
  const related = articles.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 3);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sections = a.body.map((_, i) => `Part ${i + 1}`);

  return (
    <SiteLayout showTicker={false}>
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-foreground/10">
        <div className="h-full bg-breaking transition-all" style={{ width: `${progress}%` }} />
      </div>

      <article className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center gap-2 mb-6">
          <Link to="/news" className="kicker hover:text-breaking">← Back to news</Link>
          <span className="kicker text-muted-foreground">/</span>
          <Link to="/category/$slug" params={{ slug: a.category }} className="kicker text-breaking">{a.category.toUpperCase()}</Link>
        </div>

        <span className="kicker text-breaking">{a.kicker}</span>
        <StaggerHeadline text={a.title} className="text-5xl md:text-7xl lg:text-8xl leading-[0.92] mt-3" />

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-foreground py-4">
          <div>
            <p className="kicker">By</p>
            <p className="headline text-lg">{a.author}</p>
          </div>
          <div>
            <p className="kicker">Published</p>
            <p className="font-mono text-sm">{a.date}</p>
          </div>
          <div>
            <p className="kicker">Read</p>
            <p className="font-mono text-sm">{a.readTime} min</p>
          </div>
          <div className="ml-auto flex gap-2">
            {a.tags.map((t) => <span key={t} className="kicker border border-foreground px-2 py-1">#{t}</span>)}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <img src={a.image} alt={a.title} className="w-full aspect-[21/9] object-cover border-2 border-foreground" />
          <p className="mt-2 font-serif italic text-sm text-muted-foreground text-center">Photograph for SubdaySarthak · The Picture Desk</p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-4 gap-10">
          {/* TOC */}
          <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
            <p className="kicker mb-3">In This Story</p>
            <ul className="space-y-2 border-l-2 border-foreground/30 pl-3">
              {sections.map((s, i) => (
                <li key={i}>
                  <a href={`#part-${i}`} className="font-mono text-xs hover:text-breaking">{s}</a>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-2 border-foreground p-4">
              <p className="kicker">Share</p>
              <div className="mt-2 flex gap-2 font-mono text-xs">
                <button className="border px-2 py-1 hover:bg-foreground hover:text-background">TW</button>
                <button className="border px-2 py-1 hover:bg-foreground hover:text-background">FB</button>
                <button className="border px-2 py-1 hover:bg-foreground hover:text-background">LK</button>
              </div>
            </div>
          </aside>

          {/* Body */}
          <div className="lg:col-span-3">
            <div className="md:columns-2 cols-news column-rule space-y-6 font-serif text-lg leading-[1.8]">
              {a.body.map((p, i) => (
                <p key={i} id={`part-${i}`} className={`break-inside-avoid ${i === 0 ? "drop-cap" : ""}`}>{p}</p>
              ))}
            </div>

            <Reveal className="my-12 border-y-4 border-double border-foreground py-8 text-center">
              <span className="kicker text-breaking">Pull Quote</span>
              <p className="headline text-3xl md:text-5xl italic mt-3 leading-tight">"{a.excerpt}"</p>
              <p className="kicker mt-4">— {a.author}</p>
            </Reveal>

            <div className="grid grid-cols-2 gap-3">
              <img src={a.image} alt="" className="w-full aspect-[4/5] object-cover grayscale border border-foreground" />
              <img src={a.image.replace(/photo-\w+/, "photo-1514565131-fce0801e5785")} alt="" className="w-full aspect-[4/5] object-cover grayscale border border-foreground" />
            </div>

            <div className="mt-12 border-2 border-foreground p-6 bg-vintage/30">
              <p className="kicker text-breaking">About the Author</p>
              <p className="headline text-2xl mt-1">{a.author}</p>
              <p className="mt-2 text-sm font-serif">A correspondent at SubdaySarthak covering {a.category}. Reach them at {a.author.toLowerCase().split(" ")[0]}@subdaysarthak.com.</p>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-20 border-t-4 border-double border-foreground pt-10">
          <h2 className="headline text-4xl mb-6">Keep Reading</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((r) => <ArticleCard key={r.slug} a={r} />)}
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
