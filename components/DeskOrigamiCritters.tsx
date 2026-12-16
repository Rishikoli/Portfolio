"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { OrigamiBeetleSvg, OrigamiLadybugSvg } from "./OrigamiSpecimens";

const SECTION_ORDER = [
  "hero",
  "explorer",
  "compass",
  "expeditions",
  "blueprints",
  "interview",
  "credentials",
  "correspondence",
] as const;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function headingFromDelta(dx: number, dy: number, fallbackDeg: number): number {
  if (Math.hypot(dx, dy) < 2) return fallbackDeg;
  return (Math.atan2(dx, -dy) * 180) / Math.PI;
}

interface LegRig {
  selector: string;
  origin: string;
  angle: number;
}

const LADYBUG_TRIPOD_A: LegRig[] = [
  { selector: "#leg-left-front", origin: "184 207", angle: 26 },
  { selector: "#leg-right-middle", origin: "339 286", angle: 26 },
  { selector: "#leg-left-hind", origin: "175 356", angle: 24 },
];

const LADYBUG_TRIPOD_B: LegRig[] = [
  { selector: "#leg-right-front", origin: "316 207", angle: -26 },
  { selector: "#leg-left-middle", origin: "161 286", angle: -26 },
  { selector: "#leg-right-hind", origin: "325 356", angle: -24 },
];

const BEETLE_TRIPOD_A: LegRig[] = [
  { selector: "#beetle-leg-left-front", origin: "207 180", angle: 24 },
  { selector: "#beetle-leg-right-middle", origin: "295 228", angle: 24 },
  { selector: "#beetle-leg-left-hind", origin: "207 272", angle: 22 },
];

const BEETLE_TRIPOD_B: LegRig[] = [
  { selector: "#beetle-leg-right-front", origin: "293 180", angle: -24 },
  { selector: "#beetle-leg-left-middle", origin: "205 228", angle: -24 },
  { selector: "#beetle-leg-right-hind", origin: "293 272", angle: -22 },
];

function swingTripodLegs(
  container: HTMLElement,
  tripodA: LegRig[],
  tripodB: LegRig[],
  duration: number,
  repeats: number
) {
  tripodA.forEach(({ selector, origin, angle }) => {
    const el = container.querySelector(selector);
    if (!el) return;
    gsap.fromTo(
      el,
      { rotation: -angle * 0.6, svgOrigin: origin },
      {
        rotation: angle,
        svgOrigin: origin,
        duration,
        repeat: repeats,
        yoyo: true,
        ease: "sine.inOut",
        onComplete: () => {
          gsap.to(el, { rotation: 0, svgOrigin: origin, duration: 0.14 });
        },
      }
    );
  });

  tripodB.forEach(({ selector, origin, angle }) => {
    const el = container.querySelector(selector);
    if (!el) return;
    gsap.fromTo(
      el,
      { rotation: -angle * 0.6, svgOrigin: origin },
      {
        rotation: angle,
        svgOrigin: origin,
        duration,
        repeat: repeats,
        yoyo: true,
        ease: "sine.inOut",
        onComplete: () => {
          gsap.to(el, { rotation: 0, svgOrigin: origin, duration: 0.14 });
        },
      }
    );
  });
}

function resolveLadybugTarget(perchId: string): {
  x: number;
  y: number;
  restDeg: number;
} {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  if (perchId === "hero" && vw < 1024) {
    const mobileHero = document.querySelector('[data-moth-perch="hero-mobile"]');
    if (mobileHero) {
      const mRect = mobileHero.getBoundingClientRect();
      return {
        x: clamp(mRect.right - 30, 42, vw - 42),
        y: clamp(mRect.top + 22, 84, vh - 68),
        restDeg: -16,
      };
    }
  }

  const el = document.querySelector(`[data-moth-perch="${perchId}"]`);
  if (!el) {
    return { x: vw - 110, y: 165, restDeg: -16 };
  }

  const rect = el.getBoundingClientRect();
  if (perchId === "hero") {
    return {
      x: clamp(rect.right - 22, 44, vw - 44),
      y: clamp(rect.bottom - 10, 90, vh - 70),
      restDeg: -18,
    };
  }

  if (perchId === "sketchbook") {
    return {
      x: clamp(rect.left + 64, 44, vw - 44),
      y: clamp(rect.top + 28, 84, vh - 70),
      restDeg: -12,
    };
  }

  if (perchId === "credentials") {
    return {
      x: clamp(rect.left + 30, 38, vw - 44),
      y: clamp(rect.top + 4, 76, vh - 70),
      restDeg: 14,
    };
  }

  return {
    x: clamp(rect.right - 22, 38, vw - 42),
    y: clamp(rect.top + 6, 76, vh - 70),
    restDeg: -16,
  };
}

function resolveBeetleSpot(): {
  x: number;
  y: number;
  deg: number;
  visible: boolean;
  isDesktop: boolean;
} {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  if (vw >= 768) {
    const sketchbook = document.querySelector('[data-moth-perch="sketchbook"]');
    if (sketchbook) {
      const rect = sketchbook.getBoundingClientRect();
      return {
        x: clamp(rect.right - 92, vw - 105, vw - 46),
        y: clamp(rect.top + 56, 92, vh - 120),
        deg: -24,
        visible: rect.width > 0,
        isDesktop: true,
      };
    }
  }

  const mobileHero = document.querySelector('[data-moth-perch="hero-mobile"]');
  if (mobileHero) {
    const mRect = mobileHero.getBoundingClientRect();
    return {
      x: Math.max(36, mRect.left + 26),
      y: clamp(mRect.top + 12, 84, vh - 72),
      deg: 18,
      visible: mRect.bottom > 80 && mRect.top < vh - 20,
      isDesktop: false,
    };
  }

  return { x: vw - 60, y: 165, deg: -24, visible: true, isDesktop: vw >= 768 };
}

/** Pick a reading-safe local walk/flight waypoint along the current card edge. */
function pickPatrolWaypoint(
  perchId: string,
  stepIndex: number
): { dx: number; dy: number } {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  if (vw < 768) {
    const mobileSpots = [
      { dx: -18, dy: 4 },
      { dx: 0, dy: 0 },
      { dx: -38, dy: 2 },
    ];
    return mobileSpots[stepIndex % mobileSpots.length];
  }

  if (perchId === "hero") {
    const heroSpots = [
      { dx: -115, dy: 2 },
      { dx: -4, dy: -120 },
      { dx: -85, dy: 4 },
      { dx: 0, dy: 0 },
    ];
    return heroSpots[stepIndex % heroSpots.length];
  }

  if (perchId === "sketchbook") {
    const sbSpots = [
      { dx: 24, dy: 55 },
      { dx: 8, dy: 110 },
      { dx: 0, dy: 0 },
    ];
    return sbSpots[stepIndex % sbSpots.length];
  }

  if (perchId === "credentials") {
    const credSpots = [
      { dx: 95, dy: -2 },
      { dx: 2, dy: 70 },
      { dx: 0, dy: 0 },
    ];
    return credSpots[stepIndex % credSpots.length];
  }

  const edgeSpots = [
    { dx: -105, dy: 0 },
    { dx: 0, dy: 82 },
    { dx: -60, dy: 2 },
    { dx: 0, dy: 0 },
  ];
  return edgeSpots[stepIndex % edgeSpots.length];
}

interface DeskOrigamiCrittersProps {
  enabled?: boolean;
}

/**
 * Dual Origami Desk Specimen Companions:
 * 1. Origami Ladybug: Periodically patrols card edges on foot, spreads its vermilion wings to fly across the desk, and hops between sections on scroll.
 * 2. Origami Emerald Beetle: Rests on the Survey Sketchbook (desktop) / Hero corner (mobile) and performs slow periodic micro-patrols along the map edge.
 */
export default function DeskOrigamiCritters({
  enabled = true,
}: DeskOrigamiCrittersProps) {
  const [perchId, setPerchId] = useState<string>("hero");
  const [ladybugPulse, setLadybugPulse] = useState(0);
  const [beetlePulse, setBeetlePulse] = useState(0);

  const ladybugBtnRef = useRef<HTMLButtonElement>(null);
  const beetleBtnRef = useRef<HTMLButtonElement>(null);

  const ladybugPosRef = useRef<{ x: number; y: number; deg: number }>({
    x: 1100,
    y: 170,
    deg: -18,
  });
  const ladybugOffsetRef = useRef<{ dx: number; dy: number; deg: number }>({
    dx: 0,
    dy: 0,
    deg: -18,
  });
  const beetleOffsetRef = useRef<{ dx: number; dy: number; deg: number }>({
    dx: 0,
    dy: 0,
    deg: -24,
  });

  const isLadybugMovingRef = useRef(false);
  const isLadybugHoveredRef = useRef(false);
  const isBeetleMovingRef = useRef(false);
  const prevPerchRef = useRef<string>("hero");
  const perchIdRef = useRef<string>("hero");

  const applyLadybugTransform = useCallback(
    (x: number, y: number, deg: number, lift = 0) => {
      ladybugPosRef.current = { x, y, deg };
      const btn = ladybugBtnRef.current;
      if (!btn) return;

      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(1)}deg) scale(${(
        1 +
        lift * 0.14
      ).toFixed(3)})`;

      const shadow = btn.querySelector("#ladybug-shadow") as SVGGElement | null;
      if (shadow) {
        shadow.setAttribute(
          "transform",
          `translate(${(lift * 8).toFixed(1)}, ${(lift * 18).toFixed(
            1
          )}) scale(${(1 - lift * 0.16).toFixed(2)})`
        );
        shadow.style.opacity = `${(1 - lift * 0.45).toFixed(2)}`;
      }
    },
    []
  );

  const applyBeetleTransform = useCallback(
    (x: number, y: number, deg: number, visible: boolean) => {
      const btn = beetleBtnRef.current;
      if (!btn) return;
      btn.style.opacity = visible ? "1" : "0";
      btn.style.pointerEvents = visible ? "auto" : "none";
      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(1)}deg)`;
    },
    []
  );

  // Helper to animate Ladybug either walking along an edge OR flying with open wings
  const animateLadybugMove = useCallback(
    (
      destDx: number,
      destDy: number,
      mode: "walk" | "fly",
      targetPerchId: string
    ) => {
      const btn = ladybugBtnRef.current;
      if (!btn || isLadybugMovingRef.current) return;

      const leftWing = btn.querySelector("#left-wing");
      const rightWing = btn.querySelector("#right-wing");

      isLadybugMovingRef.current = true;
      const startPos = { ...ladybugPosRef.current };
      const startOffset = { ...ladybugOffsetRef.current };
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const proxy = { t: 0 };
      const sideCurve = mode === "fly" ? (Math.random() > 0.5 ? 28 : -28) : 0;
      const peakLift = mode === "fly" ? 54 : 0;

      const finishMove = () => {
        isLadybugMovingRef.current = false;
        const base = resolveLadybugTarget(targetPerchId);
        const finalX = clamp(base.x + destDx, 36, vw - 36);
        const finalY = clamp(base.y + destDy, 76, vh - 64);
        ladybugOffsetRef.current = {
          dx: destDx,
          dy: destDy,
          deg: base.restDeg,
        };
        applyLadybugTransform(finalX, finalY, base.restDeg, 0);
      };

      const updateArc = () => {
        const p = proxy.t;
        const base = resolveLadybugTarget(targetPerchId);
        const curDx = startOffset.dx + (destDx - startOffset.dx) * p;
        const curDy = startOffset.dy + (destDy - startOffset.dy) * p;
        const destX = clamp(base.x + destDx, 36, vw - 36);
        const destY = clamp(base.y + destDy, 76, vh - 64);

        const arcSin = mode === "fly" ? Math.sin(p * Math.PI) : 0;
        const x =
          startPos.x + (destX - startPos.x) * p + arcSin * sideCurve;
        const y =
          startPos.y + (destY - startPos.y) * p - arcSin * peakLift;

        const travelDeg = headingFromDelta(
          destX - startPos.x,
          destY - startPos.y,
          base.restDeg
        );
        const curDeg =
          p < 0.85
            ? travelDeg
            : travelDeg + (base.restDeg - travelDeg) * ((p - 0.85) / 0.15);

        ladybugOffsetRef.current = { dx: curDx, dy: curDy, deg: curDeg };
        applyLadybugTransform(x, y, curDeg, arcSin);
      };

      if (mode === "fly" && leftWing && rightWing) {
        const tl = gsap.timeline();
        // Beat 1: Spread both vermilion wing covers OUTWARD BEFORE takeoff
        // (In SVG coords, wings extend downward from y=162, so +deg opens left wing outward-left and -deg opens right wing outward-right)
        tl.to(leftWing, {
          rotation: 36,
          svgOrigin: "249 162",
          duration: 0.42,
          ease: "back.out(1.4)",
        })
          .to(
            rightWing,
            {
              rotation: -36,
              svgOrigin: "251 162",
              duration: 0.42,
              ease: "back.out(1.4)",
            },
            "<"
          )
          // Beat 2: Slow, unhurried curved flight with gentle mid-air wing flutter
          .add(() => {
            swingTripodLegs(btn, LADYBUG_TRIPOD_A, LADYBUG_TRIPOD_B, 0.14, 11);
          })
          .to(proxy, {
            t: 1,
            duration: 2.05,
            ease: "sine.inOut",
            onUpdate: updateArc,
          })
          .to(
            leftWing,
            {
              rotation: 44,
              svgOrigin: "249 162",
              duration: 0.18,
              repeat: 9,
              yoyo: true,
              ease: "sine.inOut",
            },
            "<"
          )
          .to(
            rightWing,
            {
              rotation: -44,
              svgOrigin: "251 162",
              duration: 0.18,
              repeat: 9,
              yoyo: true,
              ease: "sine.inOut",
            },
            "<"
          )
          // Beat 3: Soft touchdown, then fold wings closed cleanly
          .add(finishMove)
          .to(leftWing, {
            rotation: 0,
            svgOrigin: "249 162",
            duration: 0.36,
            ease: "power2.out",
          })
          .to(
            rightWing,
            {
              rotation: 0,
              svgOrigin: "251 162",
              duration: 0.36,
              ease: "power2.out",
            },
            "<"
          );
        return;
      }

      swingTripodLegs(btn, LADYBUG_TRIPOD_A, LADYBUG_TRIPOD_B, 0.13, 10);
      gsap.to(proxy, {
        t: 1,
        duration: 1.45,
        ease: "sine.inOut",
        onUpdate: updateArc,
        onComplete: finishMove,
      });
    },
    [applyLadybugTransform]
  );

  // Sync both specimens on scroll/resize
  useEffect(() => {
    perchIdRef.current = perchId;
  }, [perchId]);

  useEffect(() => {
    if (!enabled) return;

    const syncAtRest = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (!isLadybugMovingRef.current) {
        const target = resolveLadybugTarget(perchId);
        const off = ladybugOffsetRef.current;
        applyLadybugTransform(
          clamp(target.x + off.dx, 36, vw - 36),
          clamp(target.y + off.dy, 76, vh - 64),
          target.restDeg,
          0
        );
      }

      if (!isBeetleMovingRef.current) {
        const b = resolveBeetleSpot();
        const bOff = beetleOffsetRef.current;
        applyBeetleTransform(
          clamp(b.x + bOff.dx, 32, vw - 32),
          clamp(b.y + bOff.dy, 76, vh - 64),
          b.deg + bOff.deg,
          b.visible
        );
      }
    };

    const detectScrollPerch = () => {
      const y = window.scrollY;
      if (y < 140) {
        setPerchId((prev) => (prev === "sketchbook" ? "sketchbook" : "hero"));
        return;
      }

      let bestId: string = "hero";
      let bestDist = Infinity;
      const focusLine = window.innerHeight * 0.34;

      for (const id of SECTION_ORDER) {
        const el =
          id === "hero"
            ? document.getElementById("top")
            : document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 70 || rect.top > window.innerHeight * 0.85) continue;
        const dist = Math.abs(rect.top - focusLine);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      }
      setPerchId(bestId);
    };

    const onScroll = () => {
      detectScrollPerch();
      syncAtRest();
    };

    const onFlutterEvent = () => {
      setLadybugPulse((c) => c + 1);
    };

    syncAtRest();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncAtRest, { passive: true });
    window.addEventListener("moth-flutter", onFlutterEvent);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncAtRest);
      window.removeEventListener("moth-flutter", onFlutterEvent);
    };
  }, [enabled, perchId, applyLadybugTransform, applyBeetleTransform]);

  // Ladybug idle antenna twitch + section-jump / click flights
  useEffect(() => {
    if (!enabled || !ladybugBtnRef.current) return;

    const btn = ladybugBtnRef.current;
    const antL = btn.querySelector("#antenna-left");
    const antR = btn.querySelector("#antenna-right");
    const changedPerch = prevPerchRef.current !== perchId;
    prevPerchRef.current = perchId;

    const ctx = gsap.context(() => {
      if (antL) {
        gsap.to(antL, {
          rotation: -6,
          svgOrigin: "235 120",
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (antR) {
        gsap.to(antR, {
          rotation: 6,
          svgOrigin: "265 120",
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (!changedPerch && ladybugPulse === 0) {
        const dest = resolveLadybugTarget(perchId);
        ladybugOffsetRef.current = { dx: 0, dy: 0, deg: dest.restDeg };
        applyLadybugTransform(dest.x, dest.y, dest.restDeg, 0);
        return;
      }

      isLadybugMovingRef.current = false;
      animateLadybugMove(0, 0, "fly", perchId);
    }, ladybugBtnRef);

    return () => {
      isLadybugMovingRef.current = false;
      ctx.revert();
    };
  }, [enabled, perchId, ladybugPulse, applyLadybugTransform, animateLadybugMove]);

  // Option A: Autonomous Ladybug patrol (edge walks + occasional wing-open flights)
  useEffect(() => {
    if (!enabled) return;

    let timerId = 0;
    let stepCount = 0;

    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        if (
          !document.hidden &&
          !isLadybugHoveredRef.current &&
          !isLadybugMovingRef.current
        ) {
          stepCount += 1;
          const activePerch = perchIdRef.current;
          const wp = pickPatrolWaypoint(activePerch, stepCount);
          const shouldFly = stepCount % 3 === 0;
          animateLadybugMove(
            wp.dx,
            wp.dy,
            shouldFly ? "fly" : "walk",
            activePerch
          );
        }
        scheduleNext(4200 + Math.round(Math.random() * 2400));
      }, delayMs);
    };

    scheduleNext(1600);
    return () => window.clearTimeout(timerId);
  }, [enabled, animateLadybugMove]);

  // Bonus: Emerald Beetle idle feelers + autonomous slow micro-patrol + click scuttle
  useEffect(() => {
    if (!enabled || !beetleBtnRef.current) return;

    const btn = beetleBtnRef.current;
    const antL = btn.querySelector("#beetle-antenna-left");
    const antR = btn.querySelector("#beetle-antenna-right");

    let patrolTimer = 0;
    let beetleStep = 0;

    const runBeetlePatrol = (isClick = false) => {
      if (isBeetleMovingRef.current) return;
      const b = resolveBeetleSpot();
      if (!b.visible) return;

      isBeetleMovingRef.current = true;
      beetleStep += 1;

      const desktopSpots = [
        { dx: -10, dy: 34, deg: 14 },
        { dx: -4, dy: 68, deg: -8 },
        { dx: -14, dy: 26, deg: 22 },
        { dx: 0, dy: 0, deg: 0 },
      ];
      const mobileSpots = [
        { dx: 10, dy: 4, deg: 10 },
        { dx: 0, dy: 0, deg: 0 },
      ];

      const spots = b.isDesktop ? desktopSpots : mobileSpots;
      const next = spots[beetleStep % spots.length];
      const startOff = { ...beetleOffsetRef.current };
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      swingTripodLegs(
        btn,
        BEETLE_TRIPOD_A,
        BEETLE_TRIPOD_B,
        isClick ? 0.1 : 0.14,
        isClick ? 5 : 9
      );

      const proxy = { t: 0 };
      gsap.to(proxy, {
        t: 1,
        duration: isClick ? 0.65 : 1.45,
        ease: "sine.inOut",
        onUpdate: () => {
          const p = proxy.t;
          const curDx = startOff.dx + (next.dx - startOff.dx) * p;
          const curDy = startOff.dy + (next.dy - startOff.dy) * p;
          const curDeg = startOff.deg + (next.deg - startOff.deg) * p;
          beetleOffsetRef.current = { dx: curDx, dy: curDy, deg: curDeg };
          const liveSpot = resolveBeetleSpot();
          applyBeetleTransform(
            clamp(liveSpot.x + curDx, 32, vw - 32),
            clamp(liveSpot.y + curDy, 76, vh - 64),
            liveSpot.deg + curDeg,
            liveSpot.visible
          );
        },
        onComplete: () => {
          isBeetleMovingRef.current = false;
        },
      });
    };

    const ctx = gsap.context(() => {
      if (antL) {
        gsap.to(antL, {
          rotation: -6,
          svgOrigin: "238 115",
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (antR) {
        gsap.to(antR, {
          rotation: 6,
          svgOrigin: "262 115",
          duration: 2.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (beetlePulse > 0) {
        runBeetlePatrol(true);
      }
    }, beetleBtnRef);

    const scheduleBeetle = (delayMs: number) => {
      patrolTimer = window.setTimeout(() => {
        if (!document.hidden && !isBeetleMovingRef.current) {
          runBeetlePatrol(false);
        }
        scheduleBeetle(6500 + Math.round(Math.random() * 2500));
      }, delayMs);
    };
    scheduleBeetle(2600);

    return () => {
      isBeetleMovingRef.current = false;
      window.clearTimeout(patrolTimer);
      ctx.revert();
    };
  }, [enabled, beetlePulse, applyBeetleTransform]);

  return (
    <>
      {enabled && (
        <>
          {/* Specimen 1: Active Roaming & Flying Origami Ladybug */}
          <button
            ref={ladybugBtnRef}
            type="button"
            onClick={() => setLadybugPulse((c) => c + 1)}
            onMouseEnter={() => {
              isLadybugHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isLadybugHoveredRef.current = false;
            }}
            aria-label="Origami Ladybug desk companion (click to flutter)"
            title="Origami Ladybug — patrols edges & flies across the desk (click to flutter)"
            className="cursor-pointer fixed top-0 left-0 z-30 pointer-events-auto focus-visible:outline-2 focus-visible:outline-[#C24D33] rounded-full select-none group"
            style={{
              transform:
                "translate3d(1100px, 170px, 0) translate(-50%, -50%) rotate(-18deg)",
              willChange: "transform",
            }}
          >
            <OrigamiLadybugSvg className="w-[64px] h-[64px] overflow-visible transition-transform duration-200 group-hover:scale-110" />
          </button>

          {/* Specimen 2: Emerald & Brass Origami Beetle on Sketchbook / Hero Corner */}
          <button
            ref={beetleBtnRef}
            type="button"
            onClick={() => setBeetlePulse((c) => c + 1)}
            aria-label="Origami Beetle workbench specimen (click to scuttle)"
            title="Origami Emerald Beetle — patrols the Survey Sketchbook margin (click to scuttle)"
            className="cursor-pointer fixed top-0 left-0 z-20 pointer-events-auto focus-visible:outline-2 focus-visible:outline-[#B8924A] rounded-full select-none group transition-opacity duration-200"
            style={{
              transform:
                "translate3d(1340px, 165px, 0) translate(-50%, -50%) rotate(-24deg)",
              willChange: "transform",
            }}
          >
            <OrigamiBeetleSvg className="w-[68px] h-[68px] overflow-visible transition-transform duration-200 group-hover:scale-110" />
          </button>
        </>
      )}
    </>
  );
}
