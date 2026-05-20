import { Link } from "@tanstack/react-router";
import type { Article } from "../lib/data";
import { Reveal } from "./Reveal";

export function ArticleCard({ a, size = "md" }: { a: Article; size?: "sm" | "md" | "lg" }) {
  const titleSize =
    size === "lg" ? "text-4xl md:text-5xl" : size === "sm" ? "text-lg" : "text-2xl";
  return (
    <Reveal>
      <Link
        to="/article/$slug"
        params={{ slug: a.slug }}
        className="group block border-b border-foreground/30 pb-6"
      >
        {size !== "sm" && (
          <div className="overflow-hidden mb-4 border border-foreground/20">
            <img
              src={a.image}
              alt={a.title}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
          </div>
        )}
        <div className="flex items-center gap-2 mb-2">
          <span className="kicker text-breaking">{a.kicker}</span>
          <span className="text-muted-foreground text-[10px] font-mono">· {a.readTime} MIN READ</span>
        </div>
        <h3 className={`headline ${titleSize} group-hover:text-breaking transition-colors`}>{a.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{a.excerpt}</p>
        <p className="mt-3 kicker text-[10px] text-muted-foreground">
          By {a.author} · {a.date}
        </p>
      </Link>
    </Reveal>
  );
}
