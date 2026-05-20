import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";
import { StaggerHeadline, Reveal } from "../components/Reveal";
import { useState } from "react";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <span className="kicker text-breaking">Letters to the Editor</span>
        <StaggerHeadline text="Get in Touch." className="text-6xl md:text-[7rem] leading-[0.88] mt-2" />

        <div className="mt-12 grid md:grid-cols-2 gap-10">
          <Reveal>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-4 border-2 border-foreground p-6"
            >
              {sent ? (
                <div className="text-center py-12">
                  <span className="kicker text-breaking">RECEIVED · STAMPED · FILED</span>
                  <p className="headline text-3xl mt-3">Your dispatch is in.</p>
                  <p className="font-serif italic mt-2 text-muted-foreground">We read every letter. Reply by next edition.</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="kicker block mb-1">Your Name</label>
                    <input required className="w-full bg-transparent border-b-2 border-foreground py-2 font-serif outline-none" />
                  </div>
                  <div>
                    <label className="kicker block mb-1">Email</label>
                    <input type="email" required className="w-full bg-transparent border-b-2 border-foreground py-2 font-mono text-sm outline-none" />
                  </div>
                  <div>
                    <label className="kicker block mb-1">Subject</label>
                    <select className="w-full bg-transparent border-b-2 border-foreground py-2 font-serif outline-none">
                      <option>News tip</option>
                      <option>Letter to the editor</option>
                      <option>Pitch / collaboration</option>
                      <option>Just saying hi</option>
                    </select>
                  </div>
                  <div>
                    <label className="kicker block mb-1">Message</label>
                    <textarea required rows={6} className="w-full bg-transparent border-2 border-foreground p-3 font-serif outline-none" />
                  </div>
                  <button className="w-full bg-foreground text-background kicker py-3 hover:bg-breaking transition">
                    Send to the Newsroom
                  </button>
                </>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6">
            <div>
              <span className="kicker text-breaking">The Newsroom</span>
              <h2 className="headline text-3xl mt-1">Where to find us.</h2>
            </div>
            <div className="border-b border-foreground/30 pb-4">
              <p className="kicker">News Tips</p>
              <p className="font-mono mt-1">tips@subdaysarthak.com</p>
            </div>
            <div className="border-b border-foreground/30 pb-4">
              <p className="kicker">Press / Partnerships</p>
              <p className="font-mono mt-1">press@subdaysarthak.com</p>
            </div>
            <div className="border-b border-foreground/30 pb-4">
              <p className="kicker">The Editor</p>
              <p className="font-mono mt-1">sarthak@subdaysarthak.com</p>
            </div>
            <div className="border-2 border-foreground p-5 bg-vintage/30">
              <p className="kicker">Office</p>
              <p className="mt-2 font-serif">
                The Print Room, Floor 3<br/>
                Hauz Khas Village<br/>
                New Delhi, 110016
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </SiteLayout>
  );
}
