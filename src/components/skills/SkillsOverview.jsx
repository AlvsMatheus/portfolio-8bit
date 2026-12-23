import { useTranslation } from "react-i18next";
import { useTheme } from "../../contexts/ThemeContext.jsx";

const technologies = {
  commerce: ["VTEX IO", "FastStore"],
  frontend: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "GSAP"],
  backend: ["Node.js", "Express", "REST", "GraphQL"],
  data: ["SQL", "MySQL", "MongoDB", "Firebase", "Firestore"],
  tools: ["Git", "GitHub", "Postman", "Figma"],
};

const SkillsOverview = () => {
  const { t } = useTranslation();
  const { is8Bit } = useTheme();

  return (
    <section aria-labelledby="skills-in-practice" data-page-reveal="2">
      <h2
        id="skills-in-practice"
        className={`mb-4 ${is8Bit ? "text-xs uppercase leading-relaxed text-cyan-200 sm:text-sm" : "text-2xl text-indigo-100"}`}
      >
        {t("skills.inPractice")}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(technologies).map(([area, stack]) => {
          const featured = area === "commerce";

          return (
            <article
              key={area}
              className={`grid min-w-0 content-start gap-2.5 border p-4
                ${featured ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:content-center lg:px-5" : ""}
                ${is8Bit
                  ? `shadow-[3px_3px_0_#14254a] ${featured ? "border-cyan-400/55 bg-linear-to-br from-[#102c47] to-[#0b1228]" : "border-blue-400/30 bg-[#0b1228]/95"}`
                  : `rounded-xl ${featured ? "border-indigo-400/45 bg-linear-to-br from-indigo-950 to-[#111126]" : "border-indigo-400/25 bg-[#111126]/90"}`}`}
            >
              <h3 className={is8Bit ? "text-[11px] leading-relaxed text-cyan-200" : "text-lg leading-snug text-indigo-100"}>
                {t(`skills.areas.${area}.title`)}
              </h3>
              <p className={`wrap-anywhere text-white ${is8Bit ? "text-[10px] leading-relaxed" : "text-sm leading-relaxed"}`}>
                {stack.join(" · ")}
              </p>
              <p className={is8Bit ? "text-[10px] leading-loose text-slate-300" : "text-sm leading-relaxed text-indigo-100/75"}>
                {t(`skills.areas.${area}.example`)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsOverview;
