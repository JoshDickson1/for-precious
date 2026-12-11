import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BookOpen, Gift, Home, Lock, Settings, Shield } from "lucide-react";
import { HeartMark } from "@/components/floral/HeartMark";
import { FruitStickerFooter } from "@/components/ui/fruit-sticker-footer";
import { features } from "@/config/features";
import { nav } from "@/config/site";
import { lock } from "@/lib/gate";
import { cn } from "@/lib/utils";

const mobileNav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/our-story", label: "Story", icon: BookOpen },
  { to: "/a-gift", label: "Gift", icon: Gift },
  { to: "/privacy", label: "Privacy", icon: Shield },
] as const;

function lockDevice() {
  lock();
  window.location.assign("/");
}

function Wordmark() {
  return (
    <Link
      to="/"
      className="group flex items-center rounded-full"
      aria-label="For Precious, home"
    >
      <HeartMark className="h-[2.15rem] w-[2.15rem] drop-shadow-[0_4px_7px_rgba(74,10,29,0.18)] transition-transform duration-700 ease-silk group-hover:-rotate-6 group-hover:scale-105" />
      <span className="sr-only">For Precious</span>
    </Link>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-full border border-transparent px-4 py-2 text-[0.82rem] tracking-[-0.01em] text-ink-muted transition-colors hover:bg-canvas/50 hover:text-ink hover:backdrop-blur-md",
                  isActive &&
                    "border-line/60 bg-canvas/55 text-ink shadow-soft backdrop-blur-md",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        {features.preferences ? (
          <Link
            to="/preferences"
            aria-label="Preferences"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush hover:text-ink"
          >
            <Settings className="h-[1.05rem] w-[1.05rem]" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={lockDevice}
            aria-label="Lock this device"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush hover:text-ink"
          >
            <Lock className="h-[1.05rem] w-[1.05rem]" />
          </button>
        )}
      </div>
    </header>
  );
}

function Footer() {
  return <FruitStickerFooter />;
}

function MobileNav() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");

    if (!hero) {
      setVisible(true);
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      setVisible(hero.getBoundingClientRect().bottom <= 0);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <nav
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-500 ease-silk md:hidden",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-[160%] opacity-0",
      )}
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      aria-label="Main"
      aria-hidden={!visible}
    >
      <ul className="flex items-center justify-between">
        {mobileNav.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.to === "/"}
              tabIndex={visible ? undefined : -1}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-1 rounded-full border border-transparent py-1.5 text-[0.6rem] tracking-[0.04em] text-ink-muted transition-colors",
                  isActive &&
                    "border-line/60 bg-canvas/55 text-rose-deep shadow-soft backdrop-blur-md",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className="h-[1.15rem] w-[1.15rem]"
                    strokeWidth={isActive ? 2 : 1.6}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Shell() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      <div className="relative z-10 flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-rose-deep focus:px-4 focus:py-2 focus:text-sm focus:text-on-accent"
        >
          Skip to content
        </a>
        <ScrollToTop />
        <Header />
        <main
          id="main"
          className={cn(
            "mx-auto w-full max-w-6xl flex-1 px-5 pb-28 pt-0 sm:px-8 md:pb-16",
            isHome && "-mt-16",
          )}
        >
          <Outlet />
        </main>
        <Footer />
        <MobileNav />
      </div>
    </>
  );
}
