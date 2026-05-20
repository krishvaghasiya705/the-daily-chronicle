import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { PaperScene } from "../components/PaperScene";
import { ArticleCard } from "../components/ArticleCard";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { articles, categories, videos, funnyTopics, communityPosts } from "../lib/data";
import { Play, ArrowUpRight, Quote } from "lucide-react";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const featured = articles.filter((a) => a.featured);
  const lead = featured[0];
  const secondary = featured.slice(1, 3);
  const rest = articles.slice(3);

  return (
    <SiteLayout>
      {/* HERO MASTHEAD */}
      <section className="relative overflow-hidden border-b-4 border-double border-foreground">
        <PaperScene />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16">
          <div className="flex items-baseline justify-between border-b border-foreground/40 pb-3 mb-6">
            <span className="kicker">The Front Page</span>
            <span className="kicker hidden md:inline">Edition Nº 142</span>
            <span className="kicker text-breaking">All Stories, No Filler</span>
          </div>

          <StaggerHeadline
            text="ALL THE NEWS THAT'S FIT TO SCROLL."
            className="text-[14vw] md:text-[10vw] leading-[0.85] text-shadow-ink mb-8"
          />

          <div className="grid lg:grid-cols-12 gap-8 mt-12">
            {/* Lead story */}
            <Reveal className="lg:col-span-7">
              <Link to="/article/$slug" params={{ slug: lead.slug }} className="group block">
                <div className="overflow-hidden border-2 border-foreground">
                  <img
                    src={lead.image}
                    alt={lead.title}
                    className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <span className="kicker bg-breaking text-paper px-2 py-1">BREAKING</span>
                  <span className="kicker text-muted-foreground">{lead.kicker} · {lead.date}</span>
                </div>
                <h2 className="headline text-4xl md:text-6xl mt-3 group-hover:text-breaking transition-colors">
                  {lead.title}
                </h2>
                <p className="mt-4 text-base md:text-lg leading-relaxed max-w-2xl">{lead.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 kicker text-breaking">
                  Read the dispatch <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>

            {/* Sidebar stack */}
            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-foreground/30 lg:pl-8">
              {secondary.map((a) => (
                <ArticleCard key={a.slug} a={a} size="md" />
              ))}
              <Reveal className="border-2 border-foreground p-5 bg-vintage/30">
                <span className="kicker">Editor's Note</span>
                <p className="mt-2 font-serif italic text-sm leading-relaxed">
                  "We are not in the business of clicks. We are in the business of staying with a story
                  long enough to find what's underneath." — Sarthak
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <span className="kicker text-breaking">In Pictures, In Motion</span>
            <h2 className="headline text-5xl md:text-7xl mt-2">The Reel<br/>Edition.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Cinematic dispatches, video essays, and on-the-ground reporting from the
              SubdaySarthak studio. Watch the week in 4K.
            </p>
            <Link to="/videos" className="mt-6 inline-flex items-center gap-2 border-2 border-foreground px-5 py-2 kicker hover:bg-foreground hover:text-background transition">
              All videos <ArrowUpRight size={14} />
            </Link>
          </Reveal>
          <Reveal className="relative group cursor-pointer">
            <div className="relative overflow-hidden border-2 border-foreground">
              <img src={videos[0].thumbnail} alt={videos[0].title} className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-background border-2 border-foreground p-5 group-hover:scale-110 transition">
                  <Play fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-foreground text-background px-2 py-1 font-mono text-xs">{videos[0].duration}</div>
            </div>
            <p className="mt-3 headline text-2xl">{videos[0].title}</p>
            <p className="kicker text-muted-foreground mt-1">{videos[0].views} views · {videos[0].creator}</p>
          </Reveal>
        </div>
      </section>

      {/* FUNNY TOPICS */}
      <section className="border-b-2 border-foreground bg-vintage/20">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="kicker text-breaking">The Funny Pages</span>
              <h2 className="headline text-5xl md:text-6xl mt-1">Trending Absurdities</h2>
            </div>
            <Link to="/funny" className="kicker hidden md:inline-flex items-center gap-1 hover:text-breaking">See all <ArrowUpRight size={14} /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {funnyTopics.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.05}>
                <div className="border-2 border-foreground bg-background p-5 hover:-rotate-1 hover:translate-x-1 hover:translate-y-1 transition-transform">
                  <span className="kicker text-breaking">{f.tag}</span>
                  <h3 className="headline text-xl mt-2 leading-tight">{f.title}</h3>
                  <p className="mt-3 font-mono text-xs text-muted-foreground">{f.reactions}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY / VIRAL */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-3 gap-10">
          <Reveal>
            <span className="kicker">From the Square</span>
            <h2 className="headline text-5xl mt-1">The Community.</h2>
            <p className="mt-4 text-muted-foreground">
              Readers don't just read here. They argue, build, send tips, and occasionally
              break news themselves.
            </p>
            <Link to="/community" className="mt-5 inline-flex items-center gap-1 kicker text-breaking">Join the discussion <ArrowUpRight size={14} /></Link>
          </Reveal>
          <div className="lg:col-span-2 space-y-4">
            {communityPosts.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <div className="border-2 border-foreground p-5 flex gap-4">
                  <Quote className="shrink-0 text-breaking" />
                  <div>
                    <p className="font-serif italic">"{p.text}"</p>
                    <p className="mt-2 kicker text-muted-foreground">{p.user} · {p.likes} likes · {p.replies} replies</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL PICKS — newspaper columns */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="rule-double pb-4 mb-8">
            <span className="kicker text-breaking">Editor's Picks</span>
            <h2 className="headline text-5xl md:text-6xl">This Week, In Long Form.</h2>
          </div>
          <div className="md:columns-2 lg:columns-3 cols-news column-rule space-y-6">
            {rest.slice(0, 6).map((a) => (
              <div key={a.slug} className="break-inside-avoid">
                <ArticleCard a={a} size="md" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-b-2 border-foreground bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <span className="kicker text-breaking">Browse the Desks</span>
          <h2 className="headline text-5xl md:text-7xl mt-1 mb-8">Sections.</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-background/20">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.05}>
                <Link
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="group block bg-foreground p-8 hover:bg-breaking transition"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs">0{i + 1}</span>
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition" />
                  </div>
                  <h3 className="headline text-3xl mt-6">{c.name}</h3>
                  <p className="kicker mt-1 opacity-70">{c.count} stories</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST UPLOADS */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex items-end justify-between mb-8 rule-double pb-4">
            <h2 className="headline text-5xl">Latest Dispatches</h2>
            <Link to="/news" className="kicker hover:text-breaking">All news →</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 6).map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
