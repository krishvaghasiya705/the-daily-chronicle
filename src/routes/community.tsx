import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { communityPosts } from "../lib/data";
import { useState } from "react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/community")({ component: CommunityPage });

const polls = [
  { q: "What should we investigate next?", opts: ["Creator burnout", "AI in newsrooms", "Group chat politics"], votes: [42, 31, 27] },
  { q: "Best format for long reads?", opts: ["Print PDF", "Audio narration", "Web essay"], votes: [22, 38, 40] },
];

const trending = [
  "Is parasocial actually that bad?",
  "Why every newsletter feels the same",
  "Defending the long video essay",
  "What we lost when feeds replaced front pages",
];

function CommunityPage() {
  const [voted, setVoted] = useState<Record<number, number | null>>({});
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <span className="kicker text-breaking">The Square</span>
        <StaggerHeadline text="Community." className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />

        <div className="mt-12 grid lg:grid-cols-3 gap-10">
          {/* Posts */}
          <div className="lg:col-span-2">
            <div className="rule-double pb-3 mb-6 flex justify-between items-end">
              <h2 className="headline text-3xl">Latest from Readers</h2>
              <button className="kicker border-2 border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition">Submit a tip</button>
            </div>
            <div className="space-y-6">
              {[...communityPosts, ...communityPosts].map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="border-l-4 border-breaking pl-5 py-2">
                    <p className="font-serif text-lg leading-relaxed">"{p.text}"</p>
                    <p className="mt-2 kicker text-muted-foreground">{p.user} · {p.likes + i * 7} likes · {p.replies} replies</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <h2 className="headline text-3xl rule-double pb-3 mb-6">Trending Discussions</h2>
              <ul className="space-y-3">
                {trending.map((t, i) => (
                  <Reveal key={t} delay={i * 0.06}>
                    <li className="border-2 border-foreground p-4 flex justify-between items-center hover:bg-foreground hover:text-background transition cursor-pointer">
                      <span className="headline text-xl">{t}</span>
                      <span className="font-mono text-xs">#{i + 1}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
            <div>
              <h3 className="kicker mb-3">Reader Polls</h3>
              <div className="space-y-6">
                {polls.map((p, i) => {
                  const total = p.votes.reduce((a, b) => a + b, 0);
                  return (
                    <div key={i} className="border-2 border-foreground p-4">
                      <p className="headline text-lg mb-3">{p.q}</p>
                      <div className="space-y-2">
                        {p.opts.map((opt, j) => {
                          const pct = Math.round((p.votes[j] / total) * 100);
                          const has = voted[i] === j;
                          return (
                            <button
                              key={j}
                              onClick={() => setVoted({ ...voted, [i]: j })}
                              className="w-full text-left relative overflow-hidden border border-foreground/40 px-3 py-2 font-mono text-xs hover:border-foreground"
                            >
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: voted[i] != null ? `${pct}%` : 0 }}
                                className={`absolute inset-y-0 left-0 ${has ? "bg-breaking/30" : "bg-foreground/10"}`}
                              />
                              <span className="relative flex justify-between">
                                <span>{opt}</span>
                                {voted[i] != null && <span>{pct}%</span>}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="border-2 border-foreground p-5 bg-vintage/30">
              <span className="kicker">Creator Interaction</span>
              <p className="mt-2 font-serif italic">"I read every reply. Even the ones at 3 AM."</p>
              <p className="kicker mt-3 text-breaking">— Sarthak</p>
            </div>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
