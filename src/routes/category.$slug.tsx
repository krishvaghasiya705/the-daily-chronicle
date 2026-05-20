import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { ArticleCard } from "../components/ArticleCard";
import { categories, getByCategory, type Article } from "../lib/data";

type LoaderData = { cat: (typeof categories)[number]; items: Article[] };

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
  loader: ({ params }): LoaderData => {
    const cat = categories.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    return { cat, items: getByCategory(params.slug) };
  },
});

function CategoryPage() {
  const { cat, items } = Route.useLoaderData() as LoaderData;
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex gap-2 mb-3 kicker">
          <Link to="/" className="hover:text-breaking">Home</Link>
          <span>/</span>
          <Link to="/news" className="hover:text-breaking">News</Link>
          <span>/</span>
          <span className="text-breaking">{cat.name}</span>
        </div>
        <span className="kicker text-breaking">The {cat.name} Desk</span>
        <StaggerHeadline text={cat.name + "."} className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />
        <p className="kicker text-muted-foreground mt-3">{items.length} stories in this section · {cat.count} archived</p>

        <Reveal className="mt-10 flex gap-3 overflow-x-auto pb-3 border-b border-foreground/30">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className={`kicker shrink-0 border-2 px-3 py-1.5 ${c.slug === cat.slug ? "bg-foreground text-background border-foreground" : "border-foreground/40 hover:border-foreground"}`}
            >
              {c.name}
            </Link>
          ))}
        </Reveal>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.length === 0 ? (
            <p className="font-serif italic text-muted-foreground col-span-full">No stories yet. Check back next edition.</p>
          ) : (
            items.map((a) => <ArticleCard key={a.slug} a={a} />)
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
