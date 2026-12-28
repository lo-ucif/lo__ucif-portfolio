import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO, SPRING_INTERACTIVE } from "@/constants/motion";
import { useLanguage } from "@/store/LanguageContext";

type ScrollIndicatorProps = {
  targetId?: string;
  label: string;
  isReady?: boolean;
  className?: string;
};

export function ScrollIndicator({
  targetId = "projects",
  label,
  isReady = true,
  className = "",
}: ScrollIndicatorProps) {
  const { language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const isArabic = language === "ar";

  const handleClick = () => {
    if (!/^[a-zA-Z0-9_-]{1,64}$/.test(targetId)) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${targetId}`);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={label}
      initial={{ opacity: 0, y: 12 }}
      animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.58 }}
      whileHover={{ y: 2, transition: SPRING_INTERACTIVE }}
      whileTap={{ scale: 0.96, transition: SPRING_INTERACTIVE }}
      className={`group flex cursor-pointer flex-col items-center gap-2.5 bg-transparent p-2 outline-none focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#5197ff]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161513] ${className}`}
    >
      {/* Mouse capsule outline with animated scroll wheel */}
      <span
        aria-hidden="true"
        className="relative flex h-[38px] w-[24px] justify-center rounded-full border-[1.75px] border-white/50 pt-[7px] transition-colors duration-300 group-hover:border-white/90"
      >
        <motion.span
          className="h-[7px] w-[3px] rounded-full bg-white/80 transition-colors duration-300 group-hover:bg-white"
          animate={
            shouldReduceMotion
              ? { y: 0, opacity: 0.9 }
              : { y: [0, 10, 10], opacity: [0.95, 0.95, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 1.85,
                  times: [0, 0.65, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      </span>

      {/* Label underneath */}
      <span
        className={`font-['Inter'] font-medium text-white/55 transition-colors duration-300 group-hover:text-white/90 ${
          isArabic
            ? "text-[12px] tracking-normal"
            : "text-[10px] sm:text-[11px] uppercase tracking-[0.22em]"
        }`}
      >
        {label}
      </span>
    </motion.button>
  );
}
