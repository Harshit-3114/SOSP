"use client";

import {
  motion,
  type Transition,
  type UseInViewOptions,
  useInView,
  useReducedMotion,
  type Variant,
} from "framer-motion";
import { type ReactNode, useRef, useState, useEffect } from "react";

export type ScrollRevealProps = {
  children: ReactNode;
  variants?: {
    hidden: Variant;
    visible: Variant;
  };
  transition?: Transition;
  viewOptions?: UseInViewOptions;
  as?: React.ElementType;
  once?: boolean;
};

const defaultVariants = {
  hidden: { opacity: 0, transform: "translateY(16px)" },
  visible: { opacity: 1, transform: "translateY(0px)" },
};

export function ScrollReveal({
  children,
  variants = defaultVariants,
  transition,
  viewOptions,
  as = "div",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, viewOptions);
  const [isClient, setIsClient] = useState(false);
  const [isViewed, setIsViewed] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const MotionComponent = motion[as as keyof typeof motion] as typeof motion.div;

  // SSR: always visible (no opacity:0 in static HTML)
  // Client: hidden until scrolled into view, then animated visible
  const animateState = reduce ? "visible" : isClient ? (isInView || isViewed ? "visible" : "hidden") : "visible";
  const initialState = reduce ? "visible" : isClient ? "hidden" : undefined;

  return (
    <MotionComponent
      animate={animateState}
      initial={initialState}
      onAnimationComplete={() => {
        if (once) setIsViewed(true);
      }}
      ref={ref}
      transition={reduce ? { duration: 0 } : transition ?? { duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      variants={variants}
    >
      {children}
    </MotionComponent>
  );
}
