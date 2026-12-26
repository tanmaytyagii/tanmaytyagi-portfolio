import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReactLenis } from 'lenis/react';
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

import { MotionConfig } from "framer-motion";
import { useMediaQuery } from "./hooks/use-media-query";

const App = () => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{
        // Self-drive the animation loop
        autoRaf: true,
        // Desktop / Laptop settings
        smoothWheel: !reducedMotion,
        duration: 1.2,
        // wheelMultiplier: 0.9 increases the "weight" by 10% (requires more physical movement)
        wheelMultiplier: 0.9,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        // Touch-only physics
        syncTouch: !reducedMotion,
        syncTouchLerp: 0.15,         // Subtle smooth trailing
        // touchMultiplier: 1.2 reduces the "weight" by 20% (moves further with less effort)
        touchMultiplier: 1.2,
        touchInertiaExponent: 1.55,  // Subtle dampening
      }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ReactLenis>
    </MotionConfig>
  );
};

export default App;