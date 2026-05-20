import { Link } from "@tanstack/react-router";
import { categories } from "../lib/data";

export function Footer() {
  return (
    <footer className="mt-24 border-t-4 border-double border-foreground bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <h3 className="headline text-4xl">SubdaySarthak</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A Sarthak Mehra publication. Investigative storytelling for the post-feed generation.
            Printed daily on the internet.
          </p>
          <form className="mt-6 flex border-2 border-foreground">
            <input
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-3 py-2 outline-none font-mono text-sm"
            />
            <button className="bg-foreground text-background px-4 kicker">Subscribe</button>
          </form>
        </div>
        <div>
          <h4 className="kicker mb-3">Sections</h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-breaking">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="kicker mb-3">The Paper</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-breaking">About</Link></li>
            <li><Link to="/contact" className="hover:text-breaking">Contact</Link></li>
            <li><Link to="/community" className="hover:text-breaking">Community</Link></li>
            <li><Link to="/videos" className="hover:text-breaking">Videos</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap justify-between gap-2 kicker text-[10px] text-muted-foreground">
          <span>© 2026 SubdaySarthak. Printed on the internet.</span>
          <span>Vol. XII · Issue 142 · All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
