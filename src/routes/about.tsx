import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";

export const Route = createFileRoute("/about")({ component: AboutPage });

const team = [
  { name: "Sarthak Mehra", role: "Editor-in-Chief", bio: "Founded SubdaySarthak in his bedroom. Now writes from a slightly larger room." },
  { name: "Ira Khanna", role: "Tech Editor", bio: "Covers AI, broadcast, and the strange middle where they meet." },
  { name: "Devan Roy", role: "Internet Correspondent", bio: "Has read every comment section so you don't have to." },
  { name: "Naina Bhatt", role: "Culture Editor", bio: "Photo essays, midnight cities, and the people who run them." },
];

const stats = [
  { n: "2.4M", l: "Monthly readers" },
  { n: "142", l: "Editions printed" },
  { n: "63", l: "Investigations" },
  { n: "1", l: "Editor with too much coffee" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <span className="kicker text-breaking">Masthead</span>
        <StaggerHeadline text="About The Paper." className="text-6xl md:text-[7rem] leading-[0.88] mt-2" />

        <Reveal className="mt-10 grid md:grid-cols-2 gap-10">
          <div className="space-y-4 drop-cap text-lg leading-relaxed">
            <p>SubdaySarthak began as a Sunday newsletter and a stubborn idea: that the internet deserved a real newspaper, not a content farm. Six issues in, it had a thousand readers. Six months in, a million.</p>
            <p>Today, the paper covers what most outlets miss — the creator economy, internet culture, the strange new politics of the feed — with the slow, serious eye of investigative journalism and the language of someone who has spent too much time online.</p>
            <p>We don't chase trends. We watch them long enough to figure out what they are.</p>
          </div>
          <div className="border-2 border-foreground p-6 bg-vintage/30">
            <span className="kicker text-breaking">Our Mandate</span>
            <p className="mt-3 font-serif italic text-lg">"Stay with a story long enough to find what's underneath."</p>
            <p className="mt-4 text-sm text-muted-foreground">No SEO bait. No engagement farming. No three-line takes on five-paragraph stories.</p>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 border-y-4 border-double border-foreground py-8">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08} className="text-center">
              <p className="headline text-5xl md:text-6xl">{s.n}</p>
              <p className="kicker text-muted-foreground mt-1">{s.l}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="headline text-5xl mb-8 rule-double pb-3">The Newsroom</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="border-2 border-foreground p-6">
                  <span className="kicker text-breaking">{m.role}</span>
                  <h3 className="headline text-3xl mt-1">{m.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
