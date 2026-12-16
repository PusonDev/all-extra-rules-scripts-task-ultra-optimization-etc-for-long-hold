---
name: framer-motion-physics
description: Production motion engineering, two-way scroll reveals, floating header physics, and Apple-grade spring dynamics using Framer Motion.
---

# 🎬 Framer Motion Physics: Interaction & Scroll Choreography

This skill provides physics-based animation blueprints, two-way scroll triggers, and layout transitions that never drop frames or cause layout shifts.

## 1. Two-Way Scroll Reveal Physics (Usama Aslam Style)
When users scroll down, content smoothly animates in. When they scroll past or back up, it cleanly resets without jarring flicker:
```tsx
export const ScrollReveal = ({ children, direction = "up", delay = 0 }: ScrollRevealProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: "blur(6px)", scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{
        once: false, // Critical: Two-way re-trigger
        amount: 0.08, // Low threshold prevents accidental disappearing while reading
        margin: "-5% 0px -5% 0px",
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1], // Apple cubic bezier
      }}
    >
      {children}
    </motion.div>
  );
};
```

## 2. Floating Morphing Header Physics (Proactiv Style)
Navbar morphs seamlessly from full-width transparent at the page top to a compact frosted glass pill on scroll:
```tsx
const { scrollY } = useScroll();
const [isScrolled, setIsScrolled] = useState(false);

useMotionValueEvent(scrollY, "change", (latest) => {
  if (latest >= 50 && !isScrolled) setIsScrolled(true);
  else if (latest < 50 && isScrolled) setIsScrolled(false);
});

// Animate with layout spring
<motion.div
  layout
  transition={{ type: "spring", stiffness: 260, damping: 28 }}
  className={
    isScrolled
      ? "mt-4 w-[92%] max-w-4xl rounded-full border border-white/[0.12] bg-black/80 backdrop-blur-2xl px-5 py-2.5 shadow-2xl"
      : "w-full max-w-7xl px-6 py-5 bg-transparent border-b border-white/[0.04]"
  }
>
  {/* Content */}
</motion.div>
```

## 3. Standardized Spring Tokens
- **Micro-Taps:** `{ type: "spring", stiffness: 400, damping: 30 }` (`active:scale-[0.98]`)
- **Card Hover:** `{ type: "spring", stiffness: 300, damping: 20 }`
- **Modal Entry:** `{ type: "spring", stiffness: 260, damping: 24 }`
- **Hardware Scroll:** `useSpring(scrollYProgress, { stiffness: 140, damping: 24 })`
