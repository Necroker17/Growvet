"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import type { ReactNode } from "react";

/**
 * El sistema responde al desplazamiento: se inclina según la velocidad del
 * scroll y siempre vuelve a asentarse en reposo. Nunca gira en continuo —
 * el movimiento lo produce la persona, y el spring lo devuelve al orden.
 */
export default function ScrollTilt({
  children,
  className,
  maxTilt = 12,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 200, damping: 40, mass: 0.8 });
  const rotate = useTransform(smooth, [-2400, 2400], [-maxTilt, maxTilt], { clamp: true });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} style={{ rotate }}>
      {children}
    </motion.div>
  );
}
