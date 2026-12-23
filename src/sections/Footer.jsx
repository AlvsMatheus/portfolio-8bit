import gsap from "gsap";
import Logo from "../components/ui/Logo";
import ArrowLeft from "../components/ui/ArrowLeft.jsx";
import Button from "../components/ui/Button.jsx";
import footerVideo from "../assets/videos/header.mp4";
import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { arrows, star, github, linkedin } from "../constants/index.jsx";
import { useScroll } from "../contexts/Scroll.context.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const moonRef = useRef(null);
  const [afterMoon, setAfterMoon] = useState(false);
  const { contactRef, headerRef } = useScroll();
  const { scrollTo } = useScroll();
  const { is8Bit } = useTheme();
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const handleClick = () => {
    scrollTo(headerRef);
  };

  useGSAP(() => {
    if (!moonRef.current) return;

    moonRef.current.addEventListener("click", () => {
      gsap.fromTo(
        moonRef.current,
        { scale: 1 },
        {
          scale: 1.2,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: "power1.inOut",
        },
      );
    });
  }, []);

  return (
    <section id="footer" className="overflow-hidden">
      {is8Bit ? (
        <div className="absolute inset-0 bg-violet-950 bg-cover bg-no-repeat bg-center md:bg-right lg:bg-center">
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute z-10 top-10 -left-260 w-1000 h-960 xl:w-1200 rounded-full bg-[url('/backgrounds/star-background.png')] bg-bottom" />
          <div
            ref={moonRef}
            onClick={() => setAfterMoon((prev) => !prev)}
            className={`absolute cursor-pointer z-10 xl:left-[10%]  lg:w-100 lg:h-100 bg-[url('/backgrounds/moon-8bit.png')] bg-cover bg-center
        ${afterMoon ? "xl:-bottom-[20%]" : "xl:top-[15%] "} transition-all duration-700 ease-in-out
      `}
          />
        </div>
      ) : (
        <>
          <video
            autoPlay
            loop
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover`}
          >
            <source src={footerVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/70" />
        </>
      )}

      <div className="flex flex-col md:flex-row relative z-10 w-full h-screen">
        <div className="child ps-10 flex-col">
          {/* left side md-lg*/}

          {is8Bit && <Logo img={star.purple} />}

          <div className="hidden md:block ">
            <ArrowLeft refBack={contactRef} img={arrows.left} />
          </div>
        </div>
        <div className="flex flex-col justify-evenly md:gap-20 lg:gap-0 h-full md:w-1/2 lg:pt-7 mt-40 md:mt-0">
          <div className="flex justify-center">
            <div data-page-reveal className="flex items-center flex-col">
              {is8Bit ? (
                <p className="text-3xl uppercase md:text-4xl lg:text-6xl xl:text-[80px] text-violet-700/90 whitespace-nowrap backdrop-blur-md bg-gray-950/60 p-5 rounded-3xl border-b border-white/20">
                  {t("footer.end")}
                </p>
              ) : (
                <p className="text-3xl md:text-4xl lg:text-[90px] text-pink-600 text-center p-5 rounded-3xl ">
                  {t("footer.thanks")}
                </p>
              )}
            </div>
          </div>

          <div data-page-reveal="1" className="flex flex-col w-full h-40 gap-10 text-center justify-center text-violet-700/70 backdrop-blur-md bg-gray/70 p-5 border-white/20">
            <div
              className={`flex flex-col gap-2  ${is8Bit ? "text-sm" : "text-2xl text-indigo-400 "}`}
            >
              <p>Matheus Alves</p>
              <p>
                {t("footer.rights")} © {year}
              </p>
            </div>

            <div className="flex justify-center gap-10 h-20 w-full">
              <a target="_blank" href="https://github.com/AlvsMatheus">
                <img
                  className="w-12 h-12 hover:scale-140 transition-all ease-in-out duration-200"
                  src={github}
                  alt="GitHub"
                />
              </a>
              <a
                target="_black"
                href="https://www.linkedin.com/in/alvmatheuus/"
              >
                <img
                  className="w-12 h-12 hover:scale-140 transition-all ease-in-out duration-200"
                  src={linkedin}
                  alt="LinkedIn"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="child flex justify-center items-end h-full w-full">
          {/* right side md-lg*/}

          <div data-page-reveal="2" className="hidden md:flex md:justify-end ">
            {is8Bit ? (
              <Button
                ref={headerRef}
                phrase={t("retro.backHomeHover")}
                phrasetwo={t("retro.backHome")}
              />
            ) : (
              <button
                onClick={handleClick}
                className="px-8 py-3 bg-pink-600 text-white font-extralight rounded-l-full shadow-xl hover:bg-pink-800 transition"
              >
                {t("footer.button")} 
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
