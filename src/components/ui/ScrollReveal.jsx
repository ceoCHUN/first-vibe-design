import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * ScrollReveal — 스크롤 진입 시 fade-up 애니메이션 래퍼
 * @param {number} delay - 딜레이 (초)
 * @param {object} variants - 커스텀 variants (선택)
 */
export default function ScrollReveal({
  children,
  delay = 0,
  className,
  variants = defaultVariants,
}) {
  const { ref, inView } = useInView({ threshold: 0.12, triggerOnce: true });

  const variantsWithDelay = {
    ...variants,
    visible: {
      ...variants.visible,
      transition: {
        ...variants.visible.transition,
        delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variantsWithDelay}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
