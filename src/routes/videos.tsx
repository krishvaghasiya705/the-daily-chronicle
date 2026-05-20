import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { videos } from "../lib/data";
import { Play } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/videos")({ component: VideosPage });

function VideosPage() {
  const [hovered, setHovered] = useState<string | null>(null);
  const featured = videos[0];
  const trending = videos.slice(1, 4);
  const rest = videos.slice(4);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <span className="kicker text-breaking">The Reel Edition</span>
        <StaggerHeadline text="Videos." className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />

        {/* Featured */}
        <Reveal className="mt-12 grid lg:grid-cols-3 gap-6 border-b-2 border-foreground pb-10">
          <div className="lg:col-span-2 relative group cursor-pointer">
            <div className="relative overflow-hidden border-2 border-foreground">
              <img src={featured.thumbnail} alt={featured.title} className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-background border-2 border-foreground p-6 group-hover:scale-110 transition">
                  <Play size={32} fill="currentColor" />
                </div>
              </div>
              <div className="absolute top-3 left-3 kicker bg-breaking text-paper px-2 py-1">FEATURED</div>
              <div className="absolute bottom-3 right-3 bg-foreground text-background px-2 py-1 font-mono text-xs">{featured.duration}</div>
            </div>
          </div>
          <div>
            <h2 className="headline text-3xl">{featured.title}</h2>
            <p className="kicker text-muted-foreground mt-2">{featured.creator} · {featured.views} views</p>
            <p className="mt-4 text-sm leading-relaxed">A cinematic walk-through of how the next issue gets made — from morning ideation to print-deadline chaos.</p>
            <div className="mt-6 border-2 border-foreground p-4 bg-vintage/30">
              <span className="kicker">Creator Spotlight</span>
              <p className="mt-1 headline text-2xl">Sarthak Mehra</p>
              <p className="font-serif italic text-sm">"The camera is just a slower notepad."</p>
            </div>
          </div>
        </Reveal>

        {/* Trending */}
        <div className="mt-12">
          <div className="rule-double pb-3 mb-6 flex items-end justify-between">
            <h2 className="headline text-4xl">Trending This Week</h2>
            <span className="kicker text-muted-foreground">Updated hourly</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {trending.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.08}>
                <div
                  onMouseEnter={() => setHovered(v.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden border-2 border-foreground">
                    <img src={v.thumbnail} alt={v.title} className={`w-full aspect-video object-cover transition duration-700 ${hovered === v.id ? "scale-110 grayscale-0" : "grayscale"}`} />
                    <div className="absolute bottom-2 right-2 bg-foreground text-background px-2 py-0.5 font-mono text-[10px]">{v.duration}</div>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition flex items-center justify-center">
                      <Play className="opacity-0 group-hover:opacity-100 transition text-background" size={40} fill="currentColor" />
                    </div>
                  </div>
                  <h3 className="headline text-xl mt-3 group-hover:text-breaking transition">{v.title}</h3>
                  <p className="kicker text-muted-foreground mt-1">{v.views} views · {v.category}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* All videos */}
        <div className="mt-16">
          <h2 className="headline text-4xl mb-6 rule-double pb-3">All Episodes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((v) => (
              <Reveal key={v.id}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden border-2 border-foreground">
                    <img src={v.thumbnail} alt={v.title} className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition" />
                    <div className="absolute bottom-2 right-2 bg-foreground text-background px-2 py-0.5 font-mono text-[10px]">{v.duration}</div>
                  </div>
                  <h3 className="headline text-lg mt-3">{v.title}</h3>
                  <p className="kicker text-muted-foreground">{v.views} views</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
