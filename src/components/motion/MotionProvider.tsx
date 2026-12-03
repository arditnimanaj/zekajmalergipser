"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

// framer-motion's animation engine is downloaded after the page is shown,
// not as part of the initial JavaScript. Components use `m.*` (not `motion.*`).
const loadFeatures = () => import("./features").then((mod) => mod.default);

/** Lazy framer-motion features; reduced-motion preference respected. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
