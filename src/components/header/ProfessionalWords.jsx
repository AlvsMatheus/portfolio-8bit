import { useTranslation } from "react-i18next";

const ProfessionalWords = () => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-3 justify-center h-full w-full font-bold">
      <section className="mainwords flex flex-col gap-5 col-span-3 row-start-2">
        <h1 data-page-reveal className="text-white text-4xl lg:text-6xl prof-line-1">
          {t("professionalword.hi")}
        </h1>
        <h1 data-page-reveal="1" className="text-4xl lg:text-6xl text-pink-700 prof-line-2">
          {t("professionalword.matheus")}
        </h1>
        <h1 data-page-reveal="2" className="text-white text-4xl lg:text-6xl prof-line-3">
          {t("professionalword.dev")}
        </h1>
      </section>
      <section data-page-reveal="3" className="prof-welcome col-span-3 row-start-3 w-full">
        <p className="text-[18px] lg:text-3xl text-indigo-300 font-[100] text-nowrap mt-10 md:mt-0">
          {t("professionalword.welcome")}
        </p>
      </section>
    </div>
  );
};

export default ProfessionalWords;
