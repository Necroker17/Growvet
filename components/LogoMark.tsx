"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

export type LogoState = "chaos" | "orbital" | "modular";

const NAVY = "#15324A";
const PAPER = "#F4F7F5";
const SAGE = "#5E8B7E";
const TERRACOTA = "#E08A4B";

// 4 segmentos del círculo r=32 centrado en (50,50) — el círculo nunca se cierra
const ARC_PATHS = [
  "M 80.43 40.11 A 32 32 0 0 0 59.89 19.57",
  "M 40.11 19.57 A 32 32 0 0 0 19.57 40.11",
  "M 19.57 59.89 A 32 32 0 0 0 40.11 80.43",
  "M 59.89 80.43 A 32 32 0 0 0 80.43 59.89",
];

const SPRING = { type: "spring" as const, stiffness: 60, damping: 14 };

// Satélites: caos disperso → posición cardinal (Estado A) → módulo (Estado B).
// El terracota SIEMPRE al Este; en el Estado B su módulo se vuelve navy
// mientras el paciente (terracota) emerge al centro.
const SATELLITES = [
  { id: "norte", chaos: [30, 12], orbital: { c: [50, 18], fill: SAGE }, modular: { xy: [54, 14], fill: SAGE } },
  { id: "sur", chaos: [70, 88], orbital: { c: [50, 82], fill: SAGE }, modular: { xy: [14, 54], fill: SAGE } },
  { id: "oeste", chaos: [12, 72], orbital: { c: [18, 50], fill: NAVY }, modular: { xy: [14, 14], fill: NAVY } },
  { id: "este", chaos: [88, 24], orbital: { c: [82, 50], fill: TERRACOTA }, modular: { xy: [54, 54], fill: NAVY } },
] as const;

// Los 5 puntos restantes del caos convergen y se funden en el núcleo
const CHAOS_EXTRAS: ReadonlyArray<readonly [number, number]> = [
  [20, 40],
  [58, 6],
  [90, 58],
  [38, 90],
  [64, 34],
];

const arcVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  chaos: { pathLength: 0, opacity: 0 },
  orbital: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.9, delay: 0.9, ease: "easeInOut" },
      opacity: { duration: 0.01, delay: 0.9 },
    },
  },
  modular: {
    pathLength: 0,
    opacity: 0,
    transition: { pathLength: { duration: 0.6, ease: "easeIn" }, opacity: { duration: 0.6 } },
  },
};

type SatDef = (typeof SATELLITES)[number];

function satGroupVariants(sat: SatDef, index: number): Variants {
  const [chx, chy] = sat.chaos;
  const [ox, oy] = sat.orbital.c;
  const [mx, my] = sat.modular.xy;
  return {
    hidden: { x: chx - 4, y: chy - 4, opacity: 0 },
    chaos: {
      x: chx - 4,
      y: chy - 4,
      opacity: 1,
      transition: { opacity: { duration: 0.25, delay: index * 0.045 } },
    },
    orbital: { x: ox - 6.5, y: oy - 6.5, opacity: 1, transition: SPRING },
    modular: { x: mx, y: my, opacity: 1, transition: SPRING },
  };
}

function satRectVariants(sat: SatDef): Variants {
  return {
    hidden: { width: 8, height: 8, rx: 4, fill: NAVY },
    chaos: { width: 8, height: 8, rx: 4, fill: NAVY },
    orbital: {
      width: 13,
      height: 13,
      rx: 6.5,
      fill: sat.orbital.fill,
      transition: { ...SPRING, fill: { type: "tween", duration: 0.5 } },
    },
    modular: {
      width: 32,
      height: 32,
      rx: 9,
      fill: sat.modular.fill,
      transition: { ...SPRING, fill: { type: "tween", duration: 0.5 } },
    },
  };
}

function extraVariants([ex, ey]: readonly [number, number], index: number): Variants {
  return {
    hidden: { x: ex, y: ey, opacity: 0 },
    chaos: {
      x: ex,
      y: ey,
      opacity: 1,
      transition: { opacity: { duration: 0.25, delay: 0.18 + index * 0.045 } },
    },
    orbital: {
      x: 50,
      y: 50,
      opacity: 0,
      transition: { ...SPRING, opacity: { duration: 0.3, delay: 0.5 } },
    },
    modular: { opacity: 0, transition: { duration: 0.2 } },
  };
}

const coreGroupVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  chaos: { scale: 0, opacity: 0 },
  orbital: { scale: 1, opacity: 1, transition: { ...SPRING, delay: 0.35 } },
  modular: { scale: 9 / 13, opacity: 1, transition: SPRING },
};

const coreFillVariants: Variants = {
  hidden: { fill: NAVY },
  chaos: { fill: NAVY },
  orbital: { fill: NAVY, transition: { type: "tween", duration: 0.4 } },
  modular: { fill: TERRACOTA, transition: { type: "tween", duration: 0.5 } },
};

function StaticLogo({
  state,
  className,
  label,
}: {
  state: "orbital" | "modular";
  className?: string;
  label: string;
}) {
  if (state === "modular") {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label={label}>
        <rect x="14" y="14" width="32" height="32" rx="9" fill={NAVY} />
        <rect x="54" y="14" width="32" height="32" rx="9" fill={SAGE} />
        <rect x="14" y="54" width="32" height="32" rx="9" fill={SAGE} />
        <rect x="54" y="54" width="32" height="32" rx="9" fill={NAVY} />
        <circle cx="50" cy="50" r="9" fill={TERRACOTA} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={label}>
      {ARC_PATHS.map((d) => (
        <path key={d} d={d} fill="none" stroke={NAVY} strokeWidth="5.5" strokeLinecap="round" />
      ))}
      <circle cx="50" cy="18" r="6.5" fill={SAGE} />
      <circle cx="50" cy="82" r="6.5" fill={SAGE} />
      <circle cx="18" cy="50" r="6.5" fill={NAVY} />
      <circle cx="82" cy="50" r="6.5" fill={TERRACOTA} />
      <circle cx="50" cy="50" r="13" fill={NAVY} />
    </svg>
  );
}

/**
 * Isotipo GrowVet. Recibe `state` y anima entre estados con Framer Motion.
 * - "chaos": 9 puntos dispersos (solo como punto de partida del hero)
 * - "orbital": Estado A — el logo corporativo
 * - "modular": Estado B — el framework del método
 * Los puntos se asientan, nunca giran: todo movimiento es tránsito entre estados.
 * Con prefers-reduced-motion se muestra el estado final estático.
 */
export default function LogoMark({
  state,
  initialState,
  className,
  label = "GrowVet — sistema orbital",
  pulse = false,
}: {
  state: LogoState;
  initialState?: LogoState | "hidden";
  className?: string;
  label?: string;
  pulse?: boolean;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <StaticLogo
        state={state === "chaos" ? "orbital" : state}
        className={className}
        label={label}
      />
    );
  }

  const initial = initialState ?? state;

  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={label}>
      {ARC_PATHS.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke={NAVY}
          strokeWidth="5.5"
          strokeLinecap="round"
          variants={arcVariants}
          initial={initial}
          animate={state}
        />
      ))}

      {CHAOS_EXTRAS.map((pos, i) => (
        <motion.g
          key={`extra-${pos.join("-")}`}
          variants={extraVariants(pos, i)}
          initial={initial}
          animate={state}
        >
          <circle r="4" fill={NAVY} />
        </motion.g>
      ))}

      {SATELLITES.map((sat, i) => (
        <motion.g
          key={sat.id}
          variants={satGroupVariants(sat, i)}
          initial={initial}
          animate={state}
        >
          <motion.g
            style={{ transformOrigin: "6.5px 6.5px" }}
            animate={
              pulse && state === "orbital" && sat.id === "este"
                ? { scale: [1, 1.08, 1] }
                : { scale: 1 }
            }
            transition={
              pulse && state === "orbital" && sat.id === "este"
                ? { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2.4 }
                : { duration: 0.2 }
            }
          >
            <motion.rect
              variants={satRectVariants(sat)}
              initial={initial}
              animate={state}
            />
          </motion.g>
        </motion.g>
      ))}

      <g transform="translate(50 50)">
        <motion.g variants={coreGroupVariants} initial={initial} animate={state}>
          <motion.circle r="13" variants={coreFillVariants} initial={initial} animate={state} />
        </motion.g>
      </g>
    </svg>
  );
}

/** Versión mínima del isotipo (núcleo + paciente) para el footer y usos ≤ 24px. */
export function LogoMinimal({
  className,
  onDark = false,
  label = "GrowVet",
}: {
  className?: string;
  onDark?: boolean;
  label?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={label}>
      <circle cx="42" cy="50" r="22" fill={onDark ? PAPER : NAVY} />
      <circle cx="82" cy="50" r="12" fill={TERRACOTA} />
    </svg>
  );
}

export { StaticLogo };
