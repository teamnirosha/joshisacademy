import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { site } from "@/content/site";

const campaign = {
  enabled: true,
  year: "2027–28",
  delayMs: 15_000,
  title: "Admissions Closing Soon!",
  motto: "Build Strong Concepts. Achieve Excellence.",
  course: "Science Coaching for Classes IX & X",
  boards: "CBSE | ICSE",
  description:
    "Secure your admission for the 2027–28 academic year with concept-focused learning, small batches and personal attention.",
  action: "Enquire Now →",
  dismiss: "Maybe Later",
};

const sessionKey = `joshis_admissions_${campaign.year}`;
const active = () => document.visibilityState === "visible" && document.hasFocus();

export function AdmissionAnnouncement({
  blocked,
  onEnquire,
}: {
  blocked: boolean;
  onEnquire: () => void;
}) {
  const [phase, setPhase] = useState<"waiting" | "ready" | "open" | "done">("waiting");
  const previousFocus = useRef<HTMLElement | null>(null);
  const requested = useRef(false);

  useEffect(() => {
    if (!campaign.enabled || phase !== "waiting") return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // Storage is optional. The mounted shell still remembers dismissal.
    }

    let remaining = campaign.delayMs;
    let started = 0;
    let timer: number | undefined;
    function pause() {
      if (timer === undefined) return;
      window.clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, remaining - (performance.now() - started));
    }
    function resume() {
      if (!active()) return pause();
      if (timer !== undefined) return;
      started = performance.now();
      timer = window.setTimeout(() => {
        pause();
        setPhase("ready");
      }, remaining);
    }

    document.addEventListener("visibilitychange", resume);
    window.addEventListener("focus", resume);
    window.addEventListener("blur", pause);
    resume();
    return () => {
      pause();
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("focus", resume);
      window.removeEventListener("blur", pause);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "ready" || blocked) return;
    // Gallery, video, playlist and enquiry dialogs may still be finishing their exits.
    const observer = new MutationObserver(showWhenFree);
    function showWhenFree() {
      if (!active()) return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"], dialog[open]')) {
        observer.observe(document.body, { childList: true, subtree: true });
        return;
      }
      observer.disconnect();
      previousFocus.current = document.activeElement as HTMLElement | null;
      setPhase("open");
    }
    document.addEventListener("visibilitychange", showWhenFree);
    window.addEventListener("focus", showWhenFree);
    showWhenFree();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", showWhenFree);
      window.removeEventListener("focus", showWhenFree);
    };
  }, [phase, blocked]);

  useEffect(() => {
    if (phase !== "open") return;
    try {
      sessionStorage.setItem(sessionKey, "shown");
    } catch {
      // Private browsing can disable storage.
    }
  }, [phase]);

  return (
    <Dialog.Root open={phase === "open"} onOpenChange={(open) => !open && setPhase("done")}>
      <Dialog.Portal>
        <Dialog.Overlay
          data-lenis-prevent
          className="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-[2px] motion-safe:animate-in motion-safe:fade-in duration-200"
        />
        <Dialog.Content
          data-lenis-prevent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            previousFocus.current?.focus({ preventScroll: true });
            if (requested.current) onEnquire();
          }}
          className="fixed left-1/2 top-1/2 z-[101] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-ivory/25 bg-ivory text-center text-ink shadow-2xl outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-200"
        >
          <div className="relative border-b border-amber-300/70 bg-[#0d0d14] bg-[radial-gradient(ellipse_at_top_right,var(--color-violet),transparent_75%)] px-5 py-5 text-white sm:px-8">
            <Dialog.Close
              aria-label="Close admission announcement"
              className="absolute right-2 top-2 grid size-11 cursor-pointer place-items-center rounded-md text-ivory/80 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              <X className="size-4" strokeWidth={1.75} />
            </Dialog.Close>
            <img
              src="/brand/logo.png"
              alt={site.name}
              width={52}
              height={52}
              className="mx-auto mb-3 rounded-full bg-ivory p-1"
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
              Academic Year {campaign.year}
            </p>
            <Dialog.Title className="mt-2 font-display text-[clamp(1.75rem,7.7vw,2.25rem)] leading-tight">
              {campaign.title}
            </Dialog.Title>
            <p className="mt-1.5 text-sm text-amber-200/95">{campaign.motto}</p>
          </div>
          <div className="px-5 pb-2 pt-5 sm:px-9">
            <p className="font-display text-xl sm:text-[22px]">{campaign.course}</p>
            <p className="mt-1 text-xs font-bold tracking-[0.16em] text-violet">
              {campaign.boards}
            </p>
            <Dialog.Description className="my-4 text-sm leading-relaxed text-ink/75">
              {campaign.description}
            </Dialog.Description>
            <Dialog.Close asChild>
              <Button
                className="w-full min-h-[48px] px-6 sm:px-8 bg-amber-400 hover:bg-amber-300 text-ink text-[14.5px] sm:text-[15.5px] normal-case tracking-normal font-semibold rounded-lg shadow-lg shadow-amber-400/20 active:scale-[0.98]"
                onClick={() => {
                  requested.current = true;
                }}
              >
                {campaign.action}
              </Button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <Button variant="linkDark" className="mt-1">
                {campaign.dismiss}
              </Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
