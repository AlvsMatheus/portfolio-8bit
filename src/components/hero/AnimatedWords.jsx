import { Trans, useTranslation } from "react-i18next";
import { words } from "../../constants/index.jsx";

const AnimatedWords = () => {
  const { t } = useTranslation();

  return (
    <div className="retro-hero">
      <h1 className="retro-hero-title" aria-label={t("header.title")}>
        <span className="retro-hero-words" aria-hidden="true">
          {[...words, words[0]].map(({ imgPath, textKey }, index) => (
            <span key={index} className="retro-hero-line">
              <img src={imgPath} alt="" />
              <span>
                <Trans
                  t={t}
                  i18nKey={textKey}
                  components={{ accent: <span className="text-purple-400" /> }}
                />
              </span>
            </span>
          ))}
        </span>
      </h1>
      <div className="retro-hero-bar" aria-hidden="true">
        <span className="retro-hero-fill" />
      </div>
    </div>
  );
};

export default AnimatedWords;
