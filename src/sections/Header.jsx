import Button from "../components/ui/Button";
import AnimatedWords from "../components/hero/AnimatedWords.jsx";
import { useScroll } from "../contexts/Scroll.context.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";
import headerVideo from "../assets/videos/header.mp4";
import LanguagePicker from "../components/header/LanguagePicker.jsx";
import ProfessionalWords from "../components/header/ProfessionalWords.jsx";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { scrollTo } = useScroll();
  const { projectsRef } = useScroll();
  const { is8Bit, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const handleClick = () => {
    scrollTo(projectsRef);
  };

  const backgroundStyle = is8Bit
    ? "bg-[url('/backgrounds/purple-house.gif')] bg-cover bg-no-repeat bg-center md:bg-right lg:bg-center"
    : " w-full h-full object-cover";

  const middleContentStyle = is8Bit
    ? "md:row-start-2 md:self-center flex max-md:flex-col gap-20 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8"
    : "md:row-start-2 md:self-center flex max-md:flex-col gap-20 md:gap-0 h-full  md:grid md:grid-cols-2 md:items-center";

  return (
    <header className="relative" id="home">
      {/* Fundo Condicional */}

      {is8Bit ? (
        <div className={`absolute inset-0 ${backgroundStyle}`}>
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ) : (
        <>
          <video
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 ${backgroundStyle}`}
          >
            <source src={headerVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/70" />
        </>
      )}

      {/* Container Principal com Estrutura Grid (Desktop) / Flex (Mobile) */}
      <div
        className={`flex flex-col ${is8Bit ? "max-md:justify-center" : "max-md:justify-center"} w-full min-h-screen px-10 md:pe-0 relative z-10 gap-80 md:gap-0 
                     md:grid md:grid-rows-[auto_1fr] md:p-10`}
      >
        {/* Toggle de Tema no Topo e Canto Direito absolute*/}
        <div className="flex flex-wrap items-center gap-3 md:gap-4 absolute z-20 top-20 left-6 right-6 md:left-10 md:right-auto md:top-10 lg:top-15 lg:left-20">
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-4 px-3 md:px-4 py-2 cursor-pointer text-white border-2 z-20 transition-colors duration-300
                       ${is8Bit ? "bg-purple-700 border-white text-[10px] max-[360px]:text-[9px] rounded-full" : "bg-transparent border-pink-500 rounded-full text-sm text-nowrap"}`}
          >
            {t(is8Bit ? "header.mainTheme" : "header.toggle")}
          </button>
          <LanguagePicker />
        </div>
        {/* Fim Toggle de Tema no Topo e Canto Direito */}

        {/* 2. MEIO: Conteúdo Principal (Centralizado Verticalmente) */}
        <div className={`${middleContentStyle}`}>
          {/* Título Condicional */}
          {is8Bit ? <AnimatedWords /> : <ProfessionalWords />}

          <div data-page-reveal="3" className="md:col-start-2 flex justify-end">
            {/* Botão Condicional (Desktop) */}
            <div className="hidden md:block">
              {is8Bit ? (
                <Button
                  phrase={t("retro.startHover")}
                  phrasetwo={t("retro.start")}
                  ref={projectsRef}
                />
              ) : (
                <button
                  onClick={handleClick}
                  className="px-8 py-3 bg-pink-600 text-white font-extralight cursor-pointer rounded-l-full hover:bg-pink-800 transition"
                >
                  {t("header.button")}
                </button>
              )}
            </div>

            {/* Botão Mobile (Mantido 8-bit, mas você deve criar a versão condicional aqui também) */}
            <div
              className={`md:hidden flex justify-center h-15 w-full ${!is8Bit && "items-center"}`}
            >
              {is8Bit ? (
                <div className="button-wrapper ">
                  <button
                    onClick={handleClick}
                    className="button-shine button-front"
                  >
                    {t("retro.start")}
                  </button>
                  <span
                    aria-hidden="true"
                    className="button-shine button-back pointer-events-none"
                  >
                    {t("retro.start")}
                  </span>
                </div>
              ) : (
                <button
                  onClick={handleClick}
                  className="p-2 rounded-3xl border-2 text-white border-pink-500 w-[50%]"
                >
                  {t("header.button")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
