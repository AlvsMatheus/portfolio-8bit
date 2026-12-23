import gsap from "gsap";
import { useState, useRef, useEffect } from "react";
import { skills } from "../../constants/index";
import { Draggable } from "gsap/Draggable";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../contexts/ThemeContext";

gsap.registerPlugin(Draggable);

const animateEntrance = (element) => {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.fromTo(
    element,
    { scale: 0.5, opacity: 0, y: 100 },
    { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
  );
};

const InfiniteSkills = () => {
  const { is8Bit } = useTheme();
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const { t } = useTranslation();
  const cardRef = useRef(null);
  const trackRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const measureLoop = () => track.firstElementChild.offsetWidth;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setTrackX = gsap.quickSetter(track, "x", "px");
    const position = { x: 0 };

    // Draggable interrupts tweens on the track when a drag starts.
    const animation = gsap.fromTo(position, { x: 0 }, {
      x: () => -measureLoop(),
      duration: 54,
      ease: "none",
      repeat: -1,
      paused: motionPreference.matches,
      onUpdate: () => setTrackX(position.x),
    });

    animationRef.current = animation;

    const [drag] = Draggable.create(track, {
      type: "x",
      dragClickables: true,

      onPress() {
        animation.pause();
      },

      onRelease() {
        const width = measureLoop();
        const offset = gsap.utils.wrap(-width, 0, this.x);
        animation.progress(-offset / width);
        if (!motionPreference.matches) animation.resume();
      },

      onDrag() {
        setTrackX(gsap.utils.wrap(-measureLoop(), 0, this.x));
      },
    });

    const observer = new ResizeObserver(() => {
      const progress = animation.progress();
      animation.invalidate().progress(progress);
    });
    observer.observe(track);

    return () => {
      observer.disconnect();
      drag.kill();
      animation.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  }, []);

  const handleCardClick = (skill) => {
    animationRef.current?.pause();
    setSelectedSkill(skill);
    setIsFlipped(false);
  };

  const toggleFlip = () => {
    const nextState = !isFlipped;
    setIsFlipped(nextState);
    gsap.to(cardRef.current, {
      rotationY: nextState ? 180 : 0,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.8,
      ease: "power2.inOut",
    });
  };

  const closeModule = () => {
    setSelectedSkill(null);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animationRef.current?.resume();
    }
  };

  const handleEnter = (event) => {
    const card = event.currentTarget;
    gsap.to(card.querySelector(".skill-glow"), { opacity: 1, scale: 1.25, duration: 0.6 });
    gsap.to(card.querySelector(".skill-icon"), { y: -3, scale: 1.08, duration: 0.45 });
  };

  const handleLeave = (event) => {
    const card = event.currentTarget;
    gsap.to(card.querySelector(".skill-glow"), { opacity: 0, scale: 1, duration: 0.5 });
    gsap.to(card.querySelector(".skill-icon"), { y: 0, scale: 1, duration: 0.45 });
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5 });
  };

  const handleMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    gsap.to(card, {
      rotateY: (event.clientX - rect.left - rect.width / 2) / 14,
      rotateX: -(event.clientY - rect.top - rect.height / 2) / 14,
      transformPerspective: 700,
      duration: 0.5,
      overwrite: "auto",
    });
  };

  return (
    <div className="min-w-0">
      <div data-page-reveal="1" className="relative overflow-hidden rounded-md">
        <div ref={trackRef} className="flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
              {skills.map((skill) => (
                <button
                  key={skill.name}
                  type="button"
                  tabIndex={copy === 0 ? 0 : -1}
                  onClick={() => handleCardClick(skill)}
                  onMouseEnter={is8Bit ? undefined : handleEnter}
                  onMouseMove={is8Bit ? undefined : handleMove}
                  onMouseLeave={is8Bit ? undefined : handleLeave}
                  className={`skill-card relative flex h-29 w-29 shrink-0 cursor-grab flex-col items-center justify-center gap-3 overflow-hidden border px-2 active:cursor-grabbing sm:h-33 sm:w-36 lg:w-40
                    focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-cyan-200
                    ${is8Bit
                      ? "rounded-sm border-blue-400/30 bg-linear-to-b from-[#0e1b37] to-[#080e1e] text-cyan-100 hover:border-cyan-300/70"
                      : "rounded-xl border-indigo-400/25 bg-[#151630] text-indigo-100"}`}
                >
                  {is8Bit ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#819cf8_1px,transparent_1px),linear-gradient(90deg,#819cf8_1px,transparent_1px)] bg-size-[12px_12px] opacity-[0.07]"
                      />
                      <span aria-hidden="true" className="scanline pointer-events-none absolute left-0 h-8 w-full bg-linear-to-b from-cyan-400/20 to-transparent motion-reduce:hidden" />
                    </>
                  ) : (
                    <span className="skill-glow pointer-events-none absolute size-24 rounded-full bg-indigo-400/40 opacity-0 blur-3xl" />
                  )}

                  <img
                    src={skill.imgPath}
                    alt=""
                    draggable={false}
                    className="skill-icon pointer-events-none relative z-10 size-12 object-contain sm:size-14"
                  />
                  <span className={`pointer-events-none relative z-10 text-center ${is8Bit ? "text-[9px] leading-relaxed" : "text-sm"}`}>
                    {skill.name}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/*FOCUSED SECTION */}

      {selectedSkill && (
          <div className="skills-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">

            {is8Bit ? (
              <>
                {/* 8-BIT */}
                <button
                  onClick={closeModule}
                  className="absolute top-10 right-10 text-cyan-300 text-2xl
                    border border-cyan-400/40 w-10 h-10 flex items-center justify-center
                    rounded-lg hover:bg-cyan-400/10 transition-colors"
                >
                  X
                </button>

                <div
                  ref={animateEntrance}
                  onClick={toggleFlip}
                  className="perspective-1000 w-80 h-90 lg:w-96 lg:h-[500px] cursor-pointer"
                >
                  <div
                    ref={cardRef}
                    className="relative w-full h-full transition-transform duration-0 preserve-3d"
                  >
                    {/* Front side */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden
                        bg-gradient-to-b from-[#0c0620] to-black border-2 border-cyan-400/40
                        rounded-2xl flex flex-col items-center justify-center p-6"
                    >
                      {/* Textura de circuito */}
                      <div
                        className="absolute inset-0 opacity-[0.06] pointer-events-none"
                        style={{
                          backgroundImage:
                            "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      />

                      {["top-3 left-3 border-t-2 border-l-2", "top-3 right-3 border-t-2 border-r-2",
                        "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"
                      ].map((pos, i) => (
                        <span key={i} className={`absolute w-5 h-5 border-cyan-400 ${pos}`} />
                      ))}

                      <img src={selectedSkill.imgPath} alt={selectedSkill.name} className="w-1/3 relative z-10
                        drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                      <h3 className="text-cyan-300 text-center text-base uppercase tracking-widest mt-4 relative z-10">
                        {selectedSkill.name}
                      </h3>
                      <p className="text-indigo-300/80 mt-4 text-center text-xs leading-relaxed relative z-10">
                        {t("skills.howilearn")}
                      </p>
                    </div>

                    {/* Back side */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden
                        bg-gradient-to-b from-[#0c0620] to-black border-2 border-cyan-400/40
                        rounded-2xl flex flex-col items-center justify-center p-8 rotate-y-180"
                    >
                      <div
                        className="absolute inset-0 opacity-[0.06] pointer-events-none"
                        style={{
                          backgroundImage:
                            "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      />
                      <h3 className="text-cyan-300 uppercase tracking-widest text-sm mb-4 relative z-10">
                        {t("about.journey")}
                      </h3>
                      <p className="text-indigo-200 text-center text-[11px] lg:text-xs leading-relaxed overflow-y-auto relative z-10">
                        {t(selectedSkill.descriptionKey)}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/*  professional */}
                <button
                  onClick={closeModule}
                  className="absolute top-10 right-10 text-white/70 hover:text-white text-3xl
                    w-10 h-10 flex items-center justify-center rounded-full
                    hover:bg-white/10 transition-colors"
                >
                  &times;
                </button>

                <div
                  ref={animateEntrance}
                  onClick={toggleFlip}
                  className="perspective-1000 w-80 h-90 lg:w-96 lg:h-[500px] cursor-pointer"
                >
                  <div
                    ref={cardRef}
                    className="relative w-full h-full transition-transform duration-0 preserve-3d"
                  >
                    {/* Front side */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden
                        rounded-3xl border border-indigo-500/20
                        bg-gradient-to-b from-white/[0.06] to-white/[0.015] backdrop-blur-xl
                        shadow-[0_25px_60px_-15px_rgba(99,102,241,0.35)]
                        flex flex-col items-center justify-center p-8"
                    >
                      <div className="absolute w-40 h-40 rounded-full bg-indigo-500/30 blur-3xl pointer-events-none" />

                      <img src={selectedSkill.imgPath} alt={selectedSkill.name} className="w-1/3 relative z-10" />

                      <h3 className="relative z-10 text-2xl font-semibold tracking-tight mt-6
                        bg-gradient-to-r from-indigo-200 to-white bg-clip-text text-transparent">
                        {selectedSkill.name}
                      </h3>
                      <p className="relative z-10 text-indigo-300/70 mt-3 text-center text-sm">
                        {t("skills.howilearn")}
                      </p>
                    </div>

                    {/* Back side */}
                    <div
                      className="absolute inset-0 backface-hidden overflow-hidden
                        rounded-3xl border border-indigo-500/20
                        bg-gradient-to-b from-white/[0.06] to-white/[0.015] backdrop-blur-xl
                        shadow-[0_25px_60px_-15px_rgba(99,102,241,0.35)]
                        flex flex-col items-center justify-center p-8 rotate-y-180"
                    >
                      <h3 className="text-lg font-semibold tracking-tight mb-4
                        bg-gradient-to-r from-indigo-200 to-white bg-clip-text text-transparent">
                        {t("about.journey")}
                      </h3>
                      <p className="text-indigo-100/80 text-center text-sm leading-6">
                        {t(selectedSkill.descriptionKey)}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
    </div>
  );
};

export default InfiniteSkills;
