import ArrowLeft from "../components/ui/ArrowLeft.jsx";
import ArrowRight from "../components/ui/ArrowRight.jsx";
import InfiniteSkills from "../components/skills/InfiniteSkills.jsx";
import SkillsOverview from "../components/skills/SkillsOverview.jsx";
import { arrows } from "../constants/index.jsx";
import { useScroll } from "../contexts/Scroll.context.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";
import { Trans, useTranslation } from "react-i18next";

const Skills = () => {
  const { projectsRef, aboutRef } = useScroll();
  const { is8Bit } = useTheme();
  const { t } = useTranslation();

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate h-full">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10
          ${is8Bit
            ? "bg-[url('/backgrounds/pacman-game.gif')] bg-cover bg-center brightness-20 motion-reduce:bg-none"
            : "bg-linear-to-b from-[#070715] via-[#0b0c1d] to-indigo-950"}`}
      />

      <div className="h-full overflow-y-auto overscroll-y-contain px-4 py-6 sm:px-8 md:px-16 lg:px-24 lg:pt-22">
        <div className="mx-auto flex min-h-full max-w-5xl flex-col">
          <div className="my-auto grid gap-5">
            <h1
              id="skills-title"
              data-page-reveal
              className={`min-w-0 wrap-anywhere text-center ${is8Bit
                ? "text-xl leading-relaxed text-white sm:text-3xl lg:text-4xl"
                : "text-4xl uppercase tracking-wide text-indigo-200 sm:text-5xl"}`}
            >
              {is8Bit ? (
                <Trans
                  t={t}
                  i18nKey="retro.titles.skills"
                  components={{ accent: <span className="text-[var(--color-blue)]" /> }}
                />
              ) : t("titles.skills")}
            </h1>

            <InfiniteSkills />
            <SkillsOverview />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <div className="pointer-events-auto">
          <ArrowLeft refBack={projectsRef} img={arrows.left} />
          <ArrowRight refNext={aboutRef} img={arrows.right} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
