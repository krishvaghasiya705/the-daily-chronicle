import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { ArticleCard } from "../components/ArticleCard";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { articles, categories } from "../lib/data";
import { useState } from "react";

export const Route = createFileRoute("/news")({ component: NewsPage });

function NewsPage() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const filtered = articles.filter((a) => {
    const inCat = cat === "all" || a.category === cat;
    const inQ = !q || a.title.toLowerCase().includes(q.toLowerCase());
    return inCat && inQ;
  });
  const featured = articles.find((a) => a.featured)!;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <span className="kicker text-breaking">The News Desk</span>
        <StaggerHeadline text="Latest News." className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Reporting, dispatches, and field notes — refreshed throughout the day, archived forever.
        </p>

        {/* Breaking row */}
        <Reveal className="mt-10 border-y-2 border-double border-foreground py-4 flex flex-wrap items-center gap-4">
          <span className="kicker bg-breaking text-paper px-2 py-1">BREAKING</span>
          {articles.slice(0, 3).map((a) => (
            <Link key={a.slug} to="/article/$slug" params={{ slug: a.slug }} className="kicker hover:text-breaking">
              {a.title} <span className="text-breaking">●</span>
            </Link>
          ))}
        </Reveal>

        {/* Featured */}
        <Reveal className="mt-10 grid lg:grid-cols-2 gap-8 border-b-2 border-foreground pb-10">
          <Link to="/article/$slug" params={{ slug: featured.slug }} className="group">
            <img src={featured.image} alt={featured.title} className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 transition duration-700 border-2 border-foreground" />
          </Link>
          <div>
            <span className="kicker text-breaking">Lead Story</span>
            <h2 className="headline text-4xl md:text-6xl mt-2">{featured.title}</h2>
            <p className="mt-4 drop-cap text-base leading-relaxed">{featured.body[0]}</p>
            <Link to="/article/$slug" params={{ slug: featured.slug }} className="mt-5 inline-block kicker text-breaking">Continue reading →</Link>
          </div>
        </Reveal>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {["all", ...categories.map((c) => c.slug)].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`kicker border-2 px-3 py-1.5 transition ${cat === c ? "bg-foreground text-background border-foreground" : "border-foreground/40 hover:border-foreground"}`}
              >
                {c === "all" ? "All" : categories.find((x) => x.slug === c)?.name}
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter headlines…"
            className="border-b-2 border-foreground bg-transparent px-2 py-1 font-mono text-sm outline-none w-64"
          />
        </div>

        {/* Grid + sticky sidebar */}
        <div className="mt-10 grid lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3 grid md:grid-cols-2 gap-8">
            {filtered.map((a) => <ArticleCard key={a.slug} a={a} />)}
            {filtered.length === 0 && <p className="font-serif italic text-muted-foreground">No stories match. Try a different angle.</p>}
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start space-y-6 border-l-2 border-foreground/30 lg:pl-6">
            <div>
              <h3 className="headline text-2xl">Most Read</h3>
              <ol className="mt-3 space-y-3 list-decimal list-inside">
                {articles.slice(0, 5).map((a) => (
                  <li key={a.slug}>
                    <Link to="/article/$slug" params={{ slug: a.slug }} className="hover:text-breaking font-serif">{a.title}</Link>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-2 border-foreground p-4 bg-vintage/30">
              <span className="kicker">Newsletter</span>
              <p className="mt-2 font-serif italic text-sm">The Sunday Edit, in your inbox.</p>
              <input placeholder="email" className="mt-3 w-full border-b border-foreground bg-transparent py-1 font-mono text-sm outline-none" />
              <button className="mt-3 w-full bg-foreground text-background kicker py-2">Subscribe</button>
            </div>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
