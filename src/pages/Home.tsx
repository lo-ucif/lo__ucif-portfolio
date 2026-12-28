import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GithubIcon } from "@/constants/icons";
import { WHATSAPP_URL } from "@/constants/contact";
import myimg from "@/assets/profile.webp";
import { StatusBadge } from "@/components/StatusBadge";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { ServicesCard } from "@/features/services";
import { useAppReady } from "@/store/AppReadyContext";
import { useLanguage } from "@/store/LanguageContext";
import {
  EASE_OUT_EXPO,
  SPRING_INTERACTIVE,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
} from "@/constants/motion";

const loadExperienceSection = () => import("@/features/experience/components/ExperienceSection");
const loadProjectsSection = () =>
  import("@/features/projects/components/ProjectsSection").then((m) => ({
    default: m.ProjectsSection,
  }));
const loadCaseStudiesSection = () =>
  import("@/features/case-studies/components/CaseStudiesSection").then((m) => ({
    default: m.CaseStudiesSection,
  }));
const loadTechStackSection = () =>
  import("@/features/skills/components/TechStackSection").then((m) => ({
    default: m.TechStackSection,
  }));
const loadCertificatesSection = () => import("@/features/certificates/components/CertificatesSection");
const loadContactSection = () =>
  import("@/features/contact/components/ContactSection").then((m) => ({
    default: m.ContactSection,
  }));
const loadFloatingBubble = () => import("@/components/FloatingBubble");

const ExperienceSection = lazy(loadExperienceSection);
const ProjectsSection = lazy(loadProjectsSection);
const CaseStudiesSection = lazy(loadCaseStudiesSection);
const TechStackSection = lazy(loadTechStackSection);
const CertificatesSection = lazy(loadCertificatesSection);
const ContactSection = lazy(loadContactSection);
const FloatingBubble = lazy(loadFloatingBubble);

export default function Home() {
  const isReady = useAppReady();
  const { t } = useLanguage();
  const [isAvatarMorphing, setIsAvatarMorphing] = useState(() => !isReady);

  useEffect(() => {
    if (!isReady) return;
    const timer = window.setTimeout(() => setIsAvatarMorphing(false), 800);
    return () => window.clearTimeout(timer);
  }, [isReady]);

  // Prefetch below-the-fold sections silently while the loading screen plays
  useEffect(() => {
    const prefetchAll = () => {
      void loadExperienceSection();
      void loadProjectsSection();
      void loadCaseStudiesSection();
      void loadTechStackSection();
      void loadCertificatesSection();
      void loadContactSection();
      void loadFloatingBubble();
    };

    if (window.location.hash) {
      prefetchAll();
      return;
    }

    const timer = window.setTimeout(prefetchAll, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#161513] px-5 pb-0 pt-5 text-[#e1e1e1] sm:px-10 lg:px-20 min-[601px]:pt-30 max-[600px]:pt-22.5">
      <div className="flex flex-col min-h-screen gap-20 mx-auto">
        <main className="flex flex-col items-center gap-40 max-[600px]:gap-50">
          <section id="home" className="flex flex-col items-center gap-6.25 text-center scroll-mt-24">
            {isReady ? (
              <motion.div
                layoutId="hero-avatar"
                style={{ borderRadius: "50%" }}
                onLayoutAnimationComplete={() => setIsAvatarMorphing(false)}
                transition={{
                  layout: { duration: 0.72, ease: EASE_OUT_EXPO },
                }}
                className={`relative grid h-53.25 w-53.25 place-items-center overflow-hidden bg-[#262626] ${isAvatarMorphing ? "z-[10001]" : ""
                  }`}
              >
                <picture className="h-full w-full">
                  <source media="(max-width: 600px)" />
                  <motion.img
                    className="h-full w-full object-cover"
                    src={myimg}
                    alt="Ahmed Loucif"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 1.02 }}
                    transition={SPRING_SMOOTH}
                  />
                </picture>
              </motion.div>
            ) : (
              <div className="h-53.25 w-53.25 shrink-0" aria-hidden="true" />
            )}

            <div className="flex w-full flex-col items-center gap-2.5">
              <div className="flex flex-col items-center">
                <motion.div
                  className="font-['Itim'] text-[64px] text-white max-[600px]:w-82.5 max-[600px]:text-[48px]"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.52, ease: EASE_OUT_EXPO, delay: 0.24 }}
                >
                  <span className="block">{t.hero.name}</span>
                </motion.div>

                <motion.div
                  className="flex items-center gap-2.5 font-['Itim'] text-[26px] max-[600px]:text-[19.58px]"
                  initial={{ opacity: 0, y: 14 }}
                  animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  transition={{ duration: 0.48, ease: EASE_OUT_EXPO, delay: 0.3 }}
                >
                  <span className="text-[#a9a9a9]">
                    {t.hero.taglinePrefix}{t.hero.taglineConnector}
                    <span className="text-[#5197FF]">{t.hero.taglineHighlight}</span>
                  </span>
                </motion.div>
              </div>

              <motion.div
                initial="hidden"
                animate={isReady ? "visible" : "hidden"}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.94 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.45, ease: EASE_OUT_EXPO, delay: 0.36 },
                  },
                }}
                whileHover={{ scale: 1.07, transition: SPRING_INTERACTIVE }}
              >
                <StatusBadge />
              </motion.div>
            </div>

            <motion.p
              className="max-w-180 font-['Inter'] text-[16px] leading-[1.6] text-[#e1e1e1]"
              initial={{ opacity: 0, y: 14 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO, delay: 0.4 }}
            >
              {t.hero.roleSubtitle}
            </motion.p>
            <motion.div
              className="flex flex-wrap items-center justify-center gap-[16.76px]"
              initial={{ opacity: 0, y: 14 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO, delay: 0.48 }}
            >
              <motion.a
                className="rounded-[38.182px] border border-white bg-white px-[16.76px] py-[12.57px] font-['Inter'] text-[16.327px] text-[#161513] transition-colors duration-300 hover:bg-transparent hover:text-white"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_INTERACTIVE}
              >
                {t.hero.letsTalk}
              </motion.a>
              <motion.a
                className="flex items-center gap-[8.38px] rounded-[38.182px] border border-white px-[16.76px] py-[12.57px] font-['Inter'] text-[16.327px] text-white transition-colors duration-300 hover:bg-white hover:text-[#161513]"
                href="https://github.com/lo-ucif"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_INTERACTIVE}
              >
                GitHub
                <div>
                  <GithubIcon />
                </div>
              </motion.a>
            </motion.div>

            <ScrollIndicator
              targetId="projects"
              label={t.hero.exploreProjects}
              isReady={isReady}
              className="mt-4 sm:mt-6"
            />
          </section>

          <section
            id="about"
            className="flex flex-col items-center gap-7.5 text-center scroll-mt-24"
          >
            <motion.h2
              className="font-['Itim'] text-[36px] text-white"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              {t.about.title}
            </motion.h2>
            <motion.div
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2.5 py-1 font-['Itim'] text-[16px] text-[#D1D1D1] max-[600px]:px-0 max-[600px]:py-px max-[600px]:text-[13px]"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.03 }}
            >
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="h-4 w-4 text-[#5197ff] shrink-0 max-[600px]:h-3.5 max-[600px]:w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{t.hero.location}</span>
              </span>
              <span className="text-[#D1D1D1]/50" aria-hidden="true">·</span>
              <span>{t.hero.age}</span>
              <span className="text-[#D1D1D1]/50" aria-hidden="true">·</span>
              <span>{t.hero.lastUpdate}</span>
            </motion.div>
            <motion.p
              className="max-w-225 font-['Inter'] text-[17px] leading-[1.6] text-[#e1e1e1]"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.06 }}
            >
              {t.about.bio}
            </motion.p>

            {/* Services & Expertise Compact Card */}
            <ServicesCard />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <motion.a
                href="/Ahmed_Loucif_CV.pdf"
                download
                className="inline-block rounded-[38.182px] border border-white px-[16.76px] py-[12.57px] font-['Inter'] text-[16.327px] text-white transition-colors duration-300 hover:bg-white hover:text-[#161513]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_INTERACTIVE}
              >
                {t.about.downloadCV}
              </motion.a>
            </motion.div>
          </section>

          <Suspense fallback={null}>
            <ExperienceSection />
            <ProjectsSection />
            <CaseStudiesSection />
            <TechStackSection />
            <CertificatesSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <ContactSection />
        </Suspense>
      </div>
      {isReady && (
        <Suspense fallback={null}>
          <FloatingBubble
            items={[
              { label: t.floatingBubble.about, id: "about" },
              { label: t.floatingBubble.projects, id: "projects" },
              { label: t.floatingBubble.caseStudies, id: "case-studies" },
              { label: t.floatingBubble.contact, id: "contact" },
            ]}
          />
        </Suspense>
      )}
    </div>
  );
}
