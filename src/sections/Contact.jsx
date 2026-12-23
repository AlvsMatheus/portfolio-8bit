import { Trans, useTranslation } from "react-i18next";
import ContactForm from "../components/contact/ContactForm.jsx";
import ArrowLeft from "../components/ui/ArrowLeft.jsx";
import ArrowRight from "../components/ui/ArrowRight.jsx";
import { arrows } from "../constants/index.jsx";
import { useScroll } from "../contexts/Scroll.context.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";
import "../components/contact/contact.css";

const Contact = () => {
  const { aboutRef, footerRef } = useScroll();
  const { is8Bit } = useTheme();
  const { t } = useTranslation();

  const moveArtwork = (event) => {
    if (event.pointerType !== "mouse") return;

    const panel = event.currentTarget;
    const bounds = panel.getBoundingClientRect();
    panel.style.setProperty("--art-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 16}px`);
    panel.style.setProperty("--art-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 16}px`);
  };

  const resetArtwork = (event) => {
    event.currentTarget.style.removeProperty("--art-x");
    event.currentTarget.style.removeProperty("--art-y");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="contact-section relative isolate h-full"
    >
      <div className="contact-stage absolute inset-0 -z-10 overflow-hidden" aria-hidden="true" />

      <div className="h-full overflow-y-auto overscroll-y-contain px-4 py-6 sm:px-8 md:px-16 lg:px-24 lg:pt-22">
        <div className="mx-auto flex min-h-full max-w-4xl flex-col">
          <div className="my-auto">
            <h1 id="contact-title" className="contact-title section-title-rule mb-5 text-center uppercase">
              {is8Bit ? (
                <Trans
                  t={t}
                  i18nKey="retro.titles.contact"
                  components={{ accent: <span className="text-emerald-200" /> }}
                />
              ) : t("titles.contact")}
            </h1>

            <div className="contact-card grid md:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
              <ContactForm />

              <div
                className="contact-art"
                onPointerMove={moveArtwork}
                onPointerLeave={resetArtwork}
                aria-hidden="true"
              >
                <img
                  src={`${import.meta.env.BASE_URL}backgrounds/coffee.png`}
                  alt=""
                  width="827"
                  height="927"
                  className="contact-art-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <div className="pointer-events-auto">
          <ArrowLeft refBack={aboutRef} img={arrows.left} />
          <ArrowRight refNext={footerRef} img={arrows.right} />
        </div>
      </div>
    </section>
  );
};

export default Contact;
