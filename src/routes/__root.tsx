import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { ThemeProvider } from "../components/ThemeProvider";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 paper-grain">
      <span className="kicker text-breaking">Front Page Missing</span>
      <h1 className="headline text-[10rem] leading-none">404</h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-md text-center">
        This edition was never printed. The story may have been pulled, redacted, or simply never existed.
      </p>
      <Link to="/" className="mt-6 border-2 border-foreground px-5 py-2 kicker hover:bg-foreground hover:text-background transition">
        Return to Front Page
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="headline text-4xl">Stop the press.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something didn't print. Try again.</p>
        <div className="mt-6 flex gap-2 justify-center">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="border-2 border-foreground px-4 py-2 kicker"
          >Try again</button>
          <a href="/" className="border-2 border-foreground px-4 py-2 kicker">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SubdaySarthak — The Edition" },
      { name: "description", content: "A futuristic digital newspaper for Gen Z internet culture. Investigative storytelling, creator economy, and the discourse — printed daily on the internet." },
      { name: "author", content: "Sarthak Mehra" },
      { property: "og:title", content: "SubdaySarthak — The Edition" },
      { property: "og:description", content: "New York Times x Internet Meme Culture x Cinematic Creator Platform." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Outlet />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
