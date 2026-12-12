import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, Gift, Home, Lock, Settings } from "lucide-react";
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
                  "rounded-full border border-white/70 bg-blush/20 px-4 py-2 text-[0.82rem] tracking-[-0.01em] text-ink-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-22px_rgba(74,10,29,0.5)] backdrop-blur-xl transition-colors hover:bg-blush/45 hover:text-ink",
                  isActive &&
                    "border-rose-soft/35 bg-blush/60 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_-20px_rgba(194,0,95,0.4)]",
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-blush/20 text-ink-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-22px_rgba(74,10,29,0.5)] backdrop-blur-xl transition-colors hover:bg-blush/50 hover:text-ink"
          >
            <Settings className="h-[1.05rem] w-[1.05rem]" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={lockDevice}
            aria-label="Lock this device"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-blush/20 text-ink-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-22px_rgba(74,10,29,0.5)] backdrop-blur-xl transition-colors hover:bg-blush/50 hover:text-ink"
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
                  "flex flex-col items-center gap-1 rounded-full border border-white/60 bg-blush/15 py-1.5 text-[0.6rem] tracking-[0.04em] text-ink-muted backdrop-blur-xl transition-colors",
                  isActive &&
                    "border-rose-soft/35 bg-blush/60 text-rose-deep shadow-soft",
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
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduce) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 380);
    return () => window.clearTimeout(timer);
  }, [pathname, reduce]);

  return null;
}

function PageTransition() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion() ?? false;

  if (reduce) return <>{outlet}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -28 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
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
          <PageTransition />
        </main>
        <Footer />
        <MobileNav />
      </div>
    </>
  );
}
