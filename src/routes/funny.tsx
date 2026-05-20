import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { funnyTopics } from "../lib/data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/funny")({ component: FunnyPage });

const extras = [
  ...funnyTopics,
  { id: "f7", title: "Therapist Charges Extra For Being 'Honestly Right'", tag: "WELLNESS", reactions: "6.4k 🛋️" },
  { id: "f8", title: "Stock Photo Man Awarded Lifetime Achievement Honor", tag: "MEDIA", reactions: "11.8k 📸" },
  { id: "f9", title: "Group Project Survivor Writes Tell-All Memoir", tag: "BOOKS", reactions: "7.2k 📚" },
];

export default function FunnyPage() { return <FunnyPageInner/>; }
function FunnyPageInner() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <span className="kicker text-breaking">The Funny Pages</span>
        <StaggerHeadline text="Almost News." className="text-7xl md:text-[10rem] leading-[0.85] mt-2" />
        <p className="mt-4 max-w-2xl text-muted-foreground font-serif italic">
          A digest of internet absurdity, written in newspaper voice. Half satire, half just Tuesday.
        </p>

        {/* Big headline block */}
        <Reveal className="mt-12 border-y-4 border-double border-foreground py-10 text-center">
          <span className="kicker text-breaking">SATIRE · EXCLUSIVE</span>
          <h2 className="headline text-5xl md:text-8xl mt-3 leading-[0.9]">
            "Just One More Scroll," Says Nation, Three Hours Later.
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            In a sweeping investigation, our reporters confirmed what readers already knew but refused to admit.
          </p>
        </Reveal>

        {/* Meme-news grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {extras.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1 : -1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
              className="border-2 border-foreground bg-card p-6 shadow-[6px_6px_0_0_var(--color-foreground)]"
            >
              <span className="kicker text-breaking">{f.tag}</span>
              <h3 className="headline text-2xl mt-2 leading-tight">{f.title}</h3>
              <div className="mt-4 border-t border-foreground/40 pt-3 flex items-center justify-between">
                <span className="font-mono text-xs">{f.reactions}</span>
                <span className="kicker text-muted-foreground">FILED UNDER · DISCOURSE</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Editor strip */}
        <Reveal className="mt-16 bg-foreground text-background p-10 text-center">
          <span className="kicker text-breaking">A Note From The Funny Desk</span>
          <p className="mt-3 headline text-3xl md:text-4xl">Laughter is journalism with the safety off.</p>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
