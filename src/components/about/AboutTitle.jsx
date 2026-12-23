import { useTranslation } from "react-i18next";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import { aboutImgs, pcImg } from "../../constants/index.jsx";

const AboutTitle = () => {
  const { is8Bit } = useTheme();
  const { t } = useTranslation();

  return (
    <div data-page-reveal className="about-panel overflow-hidden">
      <div className="about-portrait relative flex items-center gap-4 px-4 py-5 sm:px-6 lg:flex-col lg:items-start lg:py-7">
        <img
          src={is8Bit ? aboutImgs.me8bit : aboutImgs.me}
          alt=""
          className="about-avatar size-16 shrink-0 object-cover sm:size-20 lg:size-28"
        />
        <div className="relative min-w-0">
          <h1 id="about-name" className="about-name">Matheus Alves</h1>
          <p className="about-role mt-2">{t("about.position")}</p>
        </div>
        {is8Bit && (
          <img
            src={pcImg}
            alt=""
            className="pointer-events-none absolute right-4 top-5 hidden size-24 object-contain opacity-75 lg:block xl:right-6"
          />
        )}
      </div>

      <div className="space-y-4 p-4 sm:px-6 sm:py-5">
        <p className="about-copy">{t("about.text")}</p>
        <p className="about-detail border-t border-violet-400/20 pt-4">
          {t("about.education")}
        </p>
      </div>
    </div>
  );
};

export default AboutTitle;
