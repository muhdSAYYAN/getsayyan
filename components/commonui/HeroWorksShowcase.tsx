"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allProjects } from "@/components/Constants/ProjectsData";

const AUTO_FLIP_MS = 3800;
const COVER_HOLD_MS = 2600;
const COVER_OPEN_MS = 950;
const TURN_DURATION_MS = 950;

const clientsList = [
  { name: "NIT Calicut", work: "Two-Phase Heat Transfer Lab" },
  { name: "QINT Group KSA", work: "MEP & Handover Portal" },
  { name: "SWA Diamonds", work: "Luxury E-Commerce Store" },
  { name: "Abate AS", work: "Clinical EMR Platform" },
  { name: "Vazhayil Natural", work: "Eco-Tech Storefront" },
  { name: "Chocolate POS", work: "Retail Billing System" },
  { name: "Velota", work: "Analytics Web Portal" },
];

export default function HeroWorksShowcase() {
  // Step 0 = Closed Hardcover Book Cover
  // Step 1 = First Open Spread ("Our Clients & Works")
  // Steps 2..8 = Full Double-Page Project Spreads (Projects 01..07)
  const totalSteps = allProjects.length + 2; // 9 steps (0..8)

  const [currentStep, setCurrentStep] = useState(0);
  const [restingStep, setRestingStep] = useState(1);
  const [turnJob, setTurnJob] = useState<{
    from: number;
    to: number;
    dir: "fwd" | "bwd";
  } | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // Direct DOM refs for 60/120fps zero-re-render diagonal page-peel updates
  const oldPageClipRef = useRef<HTMLDivElement>(null);
  const newPageClipRef = useRef<HTMLDivElement>(null);
  const curlFlapRef = useRef<HTMLDivElement>(null);
  const castShadowRef = useRef<HTMLDivElement>(null);

  const goToStep = useCallback(
    (rawTarget: number) => {
      if (turnJob) return;
      const target = ((rawTarget % totalSteps) + totalSteps) % totalSteps;
      if (target === currentStep) return;

      // Closing book back to Hardcover (target === 0)
      if (target === 0) {
        setCurrentStep(0);
        return;
      }

      // Opening Hardcover Book (currentStep === 0 -> target >= 1)
      if (currentStep === 0) {
        setRestingStep(target);
        setCurrentStep(target);
        return;
      }

      // Diagonal corner-peel page turn between open spreads (1..8)
      const dir: "fwd" | "bwd" = target > currentStep ? "fwd" : "bwd";
      setTurnJob({ from: currentStep, to: target, dir });
      setCurrentStep(target);
    },
    [currentStep, totalSteps, turnJob],
  );

  // Drive diagonal corner-peel directly on DOM refs via rAF (zero React re-renders per frame)
  useEffect(() => {
    if (!turnJob) return;

    const startTime = performance.now();

    const stepFrame = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / TURN_DURATION_MS);
      // Smooth natural human hand acceleration & deceleration
      const t =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

      const arch = Math.sin(t * Math.PI);
      const curlW = arch * 14; // % width of curved paper roll

      if (turnJob.dir === "fwd") {
        // Bottom-right corner leads top-right corner smoothly leftward (100% -> 0%)
        const bx = 100 - 100 * Math.pow(t, 0.78);
        const tx = 100 - 100 * Math.pow(t, 1.28);

        // Old right page stays visible up to the diagonal peel edge
        if (oldPageClipRef.current) {
          const rTop = Math.max(50, tx);
          const rBot = Math.max(50, bx);
          oldPageClipRef.current.style.clipPath = `polygon(50% 0%, ${rTop}% 0%, ${rBot}% 100%, 50% 100%)`;
        }

        // New left page sweeps smoothly across the left half behind the fold
        if (newPageClipRef.current) {
          const lTop = Math.min(50, tx);
          const lBot = Math.min(50, bx);
          newPageClipRef.current.style.clipPath = `polygon(${lTop}% 0%, 50% 0%, 50% 100%, ${lBot}% 100%)`;
        }

        // Curved paper flap + highlight ridge moving diagonally from bottom-right -> left
        if (curlFlapRef.current) {
          const fTopL = Math.max(0, tx - curlW);
          const fBotL = Math.max(0, bx - curlW);
          curlFlapRef.current.style.clipPath = `polygon(${fTopL}% 0%, ${tx}% 0%, ${bx}% 100%, ${fBotL}% 100%)`;
          curlFlapRef.current.style.opacity = arch > 0.01 ? "1" : "0";
        }

        // Soft cast shadow falling ahead of the curled fold onto the underlying page
        if (castShadowRef.current) {
          const sTopR = Math.min(100, tx + 5 * arch);
          const sBotR = Math.min(100, bx + 5 * arch);
          castShadowRef.current.style.clipPath = `polygon(${tx}% 0%, ${sTopR}% 0%, ${sBotR}% 100%, ${bx}% 100%)`;
          castShadowRef.current.style.opacity = `${arch * 0.55}`;
        }
      } else {
        // Backward turn: bottom-left corner leads top-left corner smoothly rightward (0% -> 100%)
        const bx = 100 * Math.pow(t, 0.78);
        const tx = 100 * Math.pow(t, 1.28);

        if (oldPageClipRef.current) {
          const lTop = Math.min(50, tx);
          const lBot = Math.min(50, bx);
          oldPageClipRef.current.style.clipPath = `polygon(${lTop}% 0%, 50% 0%, 50% 100%, ${lBot}% 100%)`;
        }

        if (newPageClipRef.current) {
          const rTop = Math.max(50, tx);
          const rBot = Math.max(50, bx);
          newPageClipRef.current.style.clipPath = `polygon(50% 0%, ${rTop}% 0%, ${rBot}% 100%, 50% 100%)`;
        }

        if (curlFlapRef.current) {
          const fTopR = Math.min(100, tx + curlW);
          const fBotR = Math.min(100, bx + curlW);
          curlFlapRef.current.style.clipPath = `polygon(${tx}% 0%, ${fTopR}% 0%, ${fBotR}% 100%, ${bx}% 100%)`;
          curlFlapRef.current.style.opacity = arch > 0.01 ? "1" : "0";
        }

        if (castShadowRef.current) {
          const sTopL = Math.max(0, tx - 5 * arch);
          const sBotL = Math.max(0, bx - 5 * arch);
          castShadowRef.current.style.clipPath = `polygon(${sTopL}% 0%, ${tx}% 0%, ${bx}% 100%, ${sBotL}% 100%)`;
          castShadowRef.current.style.opacity = `${arch * 0.55}`;
        }
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(stepFrame);
      } else {
        setRestingStep(turnJob.to);
        setTurnJob(null);
      }
    };

    rafRef.current = requestAnimationFrame(stepFrame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [turnJob]);

  // Automatic circulation (Hardcover -> Clients -> Projects 01..07 -> Close -> Repeat)
  useEffect(() => {
    if (isPaused || turnJob) return;
    const delay = currentStep === 0 ? COVER_HOLD_MS : AUTO_FLIP_MS;
    const timer = setTimeout(() => {
      goToStep(currentStep + 1 >= totalSteps ? 0 : currentStep + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [currentStep, isPaused, turnJob, totalSteps, goToStep]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 36) {
      if (dx < 0) goToStep(currentStep + 1);
      else goToStep(currentStep - 1);
    }
  };

  const renderSpread = (stepIdx: number) => {
    if (stepIdx <= 1) {
      return (
        <div className="w-full h-full flex">
          {/* Left Page: Clients Roster */}
          <div className="relative w-1/2 h-full bg-[#f5f3ee] text-[#141416] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
            <div className="space-y-1 text-left">
              <p className="text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.26em] text-neutral-500">
                Page 01 &bull; Clients
              </p>
              <h2 className="text-base sm:text-xl font-black tracking-tight text-neutral-950 leading-tight">
                Our Clients &amp; Works
              </h2>
            </div>

            <div className="space-y-1 my-1">
              {clientsList.map((item, i) => (
                <div
                  key={item.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToStep(i + 2);
                  }}
                  className="flex items-center justify-between py-1 border-b border-black/10 hover:border-black/45 cursor-pointer transition-colors group"
                >
                  <span className="text-[10px] sm:text-[11px] font-bold text-neutral-900 group-hover:translate-x-0.5 transition-transform">
                    {item.name}
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-mono text-neutral-500 truncate ml-2 hidden sm:inline">
                    {item.work}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-neutral-500 pt-1">
              <span>UAE &bull; KSA &bull; India</span>
              <span>01 / 08</span>
            </div>
          </div>

          {/* Right Page: Lookbook Overview */}
          <div className="relative w-1/2 h-full bg-[#ece9e1] text-[#141416] p-4 sm:p-6 flex flex-col justify-between overflow-hidden text-left">
            <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-500">
              <span>Index</span>
              <span>2023 — 2026</span>
            </div>

            <div className="space-y-2.5 my-auto">
              <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.24em] text-neutral-500">
                Selected Case Studies
              </p>
              <p className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950 leading-[1.1]">
                7 Production Systems Shipped.
              </p>
              <p className="text-[10px] sm:text-xs text-neutral-600 leading-relaxed">
                From NIT Calicut research portals and Saudi MEP platforms to luxury e-commerce and healthcare EMR.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/10 text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-neutral-600">
              <span>Slide corner to turn</span>
              <span>Next →</span>
            </div>
          </div>
        </div>
      );
    }

    const proj = allProjects[stepIdx - 2];
    if (!proj) return null;
    return (
      <div className="relative w-full h-full bg-[#0c0d10] overflow-hidden">
        <Image
          src={proj.img}
          alt={proj.alt}
          fill
          unoptimized
          loading="eager"
          decoding="async"
          className="object-cover object-center"
        />
      </div>
    );
  };

  const isClosed = currentStep === 0;
  const paperPagesLeft = Math.max(0, currentStep - 1);
  const paperPagesRight = Math.max(0, totalSteps - 1 - currentStep);
  const leftThickness = isClosed
    ? 0
    : Math.max(2, Math.round((paperPagesLeft / allProjects.length) * 6) + 2);
  const rightThickness = Math.max(
    3,
    Math.round((paperPagesRight / allProjects.length) * 7) + 3,
  );

  const activeProject = currentStep >= 2 ? allProjects[currentStep - 2] : null;

  return (
    <div
      className="relative w-full max-w-[620px] mx-auto select-none space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Hidden preloader so all 7 project images are decoded before flipping */}
      <div aria-hidden="true" className="hidden">
        {allProjects.map((p) => (
          <img key={p.id} src={p.img} alt="" decoding="async" />
        ))}
      </div>

      {/* Zero-blur static floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 left-4 right-4 h-12 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0) 72%)",
        }}
      />

      {/* Book Stage */}
      <div
        style={{
          willChange: "transform",
          transform: isClosed ? "translate3d(-25%, 0, 0)" : "translate3d(0, 0, 0)",
          transition: `transform ${COVER_OPEN_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
      >
        <div className="relative w-full aspect-[1.52/1]">
          {/* Left Hardcover Backboard */}
          <div
            aria-hidden="true"
            style={{
              opacity: isClosed ? 0 : 1,
              transition: "opacity 450ms ease",
            }}
            className="absolute inset-y-0 left-0 w-1/2 rounded-l-[7px] bg-[#14151a] border border-white/10 shadow-[0_24px_55px_rgba(0,0,0,0.85)] pointer-events-none"
          >
            <div
              style={{ width: `${leftThickness}px` }}
              className="absolute left-[3px] top-[5px] bottom-[5px] rounded-l-[3px] bg-[repeating-linear-gradient(to_right,#d8d5ce_0px,#d8d5ce_1px,#9d9991_1px,#9d9991_2px)] opacity-90"
            />
          </div>

          {/* Right Hardcover Backboard */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 rounded-r-[7px] bg-[#14151a] border border-white/10 shadow-[0_26px_65px_rgba(0,0,0,0.9)] pointer-events-none"
          >
            <div
              style={{ width: `${rightThickness}px` }}
              className="absolute right-[3px] top-[5px] bottom-[5px] rounded-r-[3px] bg-[repeating-linear-gradient(to_left,#eceae4_0px,#eceae4_1px,#b5b1a8_1px,#b5b1a8_2px)] opacity-95"
            />
            <div
              className="absolute -bottom-3.5 right-10 w-3 h-4 bg-gradient-to-b from-amber-700 to-amber-900 shadow-md"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
              }}
            />
          </div>

          {/* Open Paper Block (Pure 2D stacking context at zIndex 20 cleanly above Hardcover layers) */}
          <div
            style={{
              top: "5px",
              bottom: "5px",
              left: `${leftThickness + 3}px`,
              right: `${rightThickness + 3}px`,
              opacity: isClosed ? 0 : 1,
              transition: "opacity 250ms ease",
              zIndex: 20,
            }}
            className="absolute rounded-[3px] overflow-hidden bg-[#f5f3ee]"
          >
            {!turnJob ? (
              /* Resting State */
              <div className="relative w-full h-full">
                {renderSpread(restingStep)}
                <div
                  onClick={() => goToStep(currentStep - 1)}
                  className="absolute inset-y-0 left-0 w-1/2 cursor-pointer z-20"
                  title="Previous page"
                />
                <div
                  onClick={() => goToStep(currentStep + 1)}
                  className="absolute inset-y-0 right-0 w-1/2 cursor-pointer z-20"
                  title="Next page"
                />
              </div>
            ) : turnJob.dir === "fwd" ? (
              /* Forward Diagonal Corner-Peel: Bottom-right peels up & sweeps across to left */
              <div className="relative w-full h-full">
                {/* Underlying base: Left = Old Left Page, Right = New Right Page (uncovered as old right peels!) */}
                <div className="absolute inset-0">
                  <div
                    style={{ clipPath: "inset(0 50% 0 0)" }}
                    className="absolute inset-0"
                  >
                    {renderSpread(turnJob.from)}
                  </div>
                  <div
                    style={{ clipPath: "inset(0 0 0 50%)" }}
                    className="absolute inset-0"
                  >
                    {renderSpread(turnJob.to)}
                  </div>
                </div>

                {/* Old Right Page being peeled back diagonally */}
                <div
                  ref={oldPageClipRef}
                  style={{
                    clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)",
                  }}
                  className="absolute inset-0 z-10 pointer-events-none"
                >
                  {renderSpread(turnJob.from)}
                </div>

                {/* New Left Page sweeping across the left half behind the fold */}
                <div
                  ref={newPageClipRef}
                  style={{
                    clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
                  }}
                  className="absolute inset-0 z-20 pointer-events-none"
                >
                  {renderSpread(turnJob.to)}
                </div>

                {/* Cast Shadow ahead of diagonal fold onto uncovered new right page */}
                <div
                  ref={castShadowRef}
                  style={{
                    opacity: 0,
                    background:
                      "linear-gradient(108deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.22) 45%, transparent 100%)",
                  }}
                  className="absolute inset-0 z-[25] pointer-events-none"
                />

                {/* Curved Paper Fold Underside / Ridge (Sweeping Diagonal Corner Curl) */}
                <div
                  ref={curlFlapRef}
                  style={{
                    opacity: 0,
                    background:
                      "linear-gradient(106deg, rgba(16,16,20,0.35) 0%, rgba(235,232,224,0.92) 32%, rgba(255,255,255,0.98) 56%, rgba(190,185,176,0.92) 84%, rgba(0,0,0,0.45) 100%)",
                  }}
                  className="absolute inset-0 z-30 pointer-events-none"
                />
              </div>
            ) : (
              /* Backward Diagonal Corner-Peel: Bottom-left lifts & sweeps rightward */
              <div className="relative w-full h-full">
                <div className="absolute inset-0">
                  <div
                    style={{ clipPath: "inset(0 50% 0 0)" }}
                    className="absolute inset-0"
                  >
                    {renderSpread(turnJob.to)}
                  </div>
                  <div
                    style={{ clipPath: "inset(0 0 0 50%)" }}
                    className="absolute inset-0"
                  >
                    {renderSpread(turnJob.from)}
                  </div>
                </div>

                <div
                  ref={oldPageClipRef}
                  style={{
                    clipPath: "polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)",
                  }}
                  className="absolute inset-0 z-10 pointer-events-none"
                >
                  {renderSpread(turnJob.from)}
                </div>

                <div
                  ref={newPageClipRef}
                  style={{
                    clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
                  }}
                  className="absolute inset-0 z-20 pointer-events-none"
                >
                  {renderSpread(turnJob.to)}
                </div>

                <div
                  ref={castShadowRef}
                  style={{
                    opacity: 0,
                    background:
                      "linear-gradient(72deg, transparent 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0.6) 100%)",
                  }}
                  className="absolute inset-0 z-[25] pointer-events-none"
                />

                <div
                  ref={curlFlapRef}
                  style={{
                    opacity: 0,
                    background:
                      "linear-gradient(74deg, rgba(0,0,0,0.45) 0%, rgba(190,185,176,0.92) 16%, rgba(255,255,255,0.98) 44%, rgba(235,232,224,0.92) 68%, rgba(16,16,20,0.35) 100%)",
                  }}
                  className="absolute inset-0 z-30 pointer-events-none"
                />
              </div>
            )}

            {/* Realistic Book Spine Gutter Shading Across Center Seam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 z-40"
              style={{
                background:
                  "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.52) 49%, rgba(0,0,0,0.52) 51%, rgba(255,255,255,0.16) 62%, rgba(0,0,0,0) 100%)",
              }}
            />
          </div>

          {/* Dedicated Perspective Wrapper for Hardcover Front Cover Board (zIndex 40 when closed, drops to zIndex 10 behind pages when open) */}
          <div
            style={{
              perspective: "2200px",
              zIndex: isClosed ? 40 : 10,
              pointerEvents: isClosed ? "auto" : "none",
            }}
            className="absolute inset-0"
          >
          <div
            onClick={() => {
              if (isClosed) goToStep(1);
            }}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: "calc(50% - 4px)",
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              willChange: "transform",
              transform: isClosed
                ? "rotateY(0deg)"
                : "rotateY(-180deg)",
              transition: `transform ${COVER_OPEN_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
            className="cursor-pointer"
          >
            {/* Front Cover */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="absolute inset-0 rounded-r-[7px] overflow-hidden"
            >
              <div
                className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 sm:p-7 text-left"
                style={{
                  background:
                    "linear-gradient(135deg, #1b1c22 0%, #111216 48%, #0b0b0f 100%)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.14), inset -2px 0 8px rgba(0,0,0,0.6)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/75 via-black/30 to-transparent border-r border-white/10"
                />
                <div className="relative z-10 h-full border border-amber-200/20 rounded-[3px] p-4 sm:p-5 flex flex-col justify-between ml-2">
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.28em] text-amber-200/75">
                    <span>Portfolio Monograph</span>
                    <span>Vol. 2026</span>
                  </div>
                  <div className="space-y-2.5 my-auto">
                    <div className="w-8 h-[1px] bg-amber-200/50" />
                    <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.26em] text-neutral-400">
                      Selected Works
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-[1.08]">
                      OUR CLIENTS &amp; WORKS
                    </h2>
                    <p className="text-[10px] sm:text-xs text-neutral-400 leading-relaxed">
                      Production web platforms, research portals &amp; enterprise apps.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.22em] text-amber-200/70">
                    <span>Muhammed Sayyan E</span>
                    <span>Open →</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inside Hardcover Endpaper */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="absolute inset-0 bg-[#121318] rounded-l-[7px]"
            />
          </div>
          </div>
        </div>
      </div>

      {/* Headline & Actions Cleanly Below Book */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 pt-2 text-left">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-400">
            {currentStep === 0
              ? "Hardcover Monograph • Click to Open"
              : activeProject
                ? `Work ${activeProject.id} / 0${allProjects.length} • ${activeProject.category}`
                : "Page 01 / 08 • Client Roster"}
          </p>
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight truncate mt-0.5">
            {currentStep === 0
              ? "Portfolio Book — Our Clients & Works"
              : activeProject
                ? activeProject.title
                : "Our Clients & Selected Works"}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeProject ? (
            <>
              <Link
                href={`/case-studies/${activeProject.slug}`}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white text-black text-[10px] font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
              >
                Case Study
                <ArrowUpRight className="w-3 h-3" />
              </Link>
              {!!activeProject.projectlink && (
                <a
                  href={activeProject.projectlink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-white text-[10px] font-mono uppercase tracking-wider hover:bg-white/15 transition-colors"
                >
                  Live
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => goToStep(currentStep === 0 ? 1 : 2)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-white text-[10px] font-mono uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              {currentStep === 0 ? "Open Book →" : "View Works →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
