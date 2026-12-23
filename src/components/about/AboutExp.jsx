import { useTranslation } from "react-i18next";

const experience = ["avanti", "freelance"];

const AboutExp = () => {
  const { t } = useTranslation();

  return (
    <section data-page-reveal="1" className="about-panel min-w-0 p-4 sm:p-5" aria-labelledby="about-experience">
      <h2 id="about-experience" className="about-heading mb-4">
        {t("about.experience.title")}
      </h2>
      <ol className="space-y-4">
        {experience.map((job) => (
          <li key={job} className="about-job relative border-l border-violet-400/30 pl-4">
            <h3 className="about-job-title">{t(`about.experience.${job}.name`)}</h3>
            <p className="about-detail mt-1.5">
              {t(`about.experience.${job}.role`)} · {t(`about.experience.${job}.period`)}
            </p>
            <p className="about-copy mt-2">{t(`about.experience.${job}.description`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default AboutExp;
