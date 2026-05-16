import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ContainerScroll({
  titleComponent,
  children,
  dramatic = false,
  fromTop = false,
}) {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: fromTop ? ["start start", "end start"] : undefined,
  });

  const rotateBase = dramatic ? 20 : 12;
  const scaleTarget = dramatic
    ? isMobile
      ? 0.7
      : 1.05
    : isMobile
    ? 0.92
    : 0.96;
  const translateBase = dramatic ? -80 : -30;

  const rotateRange = fromTop ? [0, rotateBase] : [rotateBase, 0];
  const scaleRange = fromTop ? [1, scaleTarget] : [scaleTarget, 1];
  const translateRange = [0, translateBase];

  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const translate = useTransform(scrollYProgress, [0, 1], translateRange);

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%" }}>
      <div
        style={{
          width: "100%",
          position: "relative",
          perspective: "1000px",
        }}
      >
        {titleComponent && (
          <motion.div style={{ translateY: translate }}>
            {titleComponent}
          </motion.div>
        )}
        <motion.div style={{ rotateX: rotate, scale }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
