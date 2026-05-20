import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { ArticleCard } from "../components/ArticleCard";
import { searchArticles } from "../lib/data";
import { useState } from "react";
import { Search } from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/search")({
  component: SearchPage,
  validateSearch: z.object({ q: z.string().optional() }),
});

function SearchPage() {
  const { q: initialQ } = Route.useSearch();
  const [q, setQ] = useState(initialQ ?? "");
  const results = searchArticles(q);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <span className="kicker text-breaking">The Archive</span>
        <StaggerHeadline text="Search." className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />

        <Reveal className="mt-10 flex items-center gap-3 border-b-4 border-foreground pb-3">
          <Search />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type a story, a tag, a hunch…"
            className="flex-1 bg-transparent text-2xl md:text-4xl headline outline-none"
          />
          <span className="kicker text-muted-foreground">{results.length} hits</span>
        </Reveal>

        <div className="mt-10">
          {q.trim() === "" ? (
            <p className="font-serif italic text-muted-foreground">Start typing to search the archive.</p>
          ) : results.length === 0 ? (
            <div className="border-2 border-dashed border-foreground/40 p-10 text-center">
              <p className="headline text-3xl">No matches.</p>
              <p className="kicker mt-2 text-muted-foreground">The press doesn't have this story. Yet.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {results.map((a) => <ArticleCard key={a.slug} a={a} />)}
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
