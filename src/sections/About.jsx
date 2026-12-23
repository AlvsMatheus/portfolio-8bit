import ArrowLeft from "../components/ui/ArrowLeft.jsx";
import ArrowRight from "../components/ui/ArrowRight.jsx";
import AboutTitle from "../components/about/AboutTitle.jsx";
import AboutExp from "../components/about/AboutExp.jsx";
import { arrows } from "../constants/index.jsx";
import { useScroll } from "../contexts/Scroll.context.jsx";

const About = () => {
  const { skillsRef, contactRef } = useScroll();

  return (
    <section id="about" aria-labelledby="about-name" className="about-section relative isolate h-full">
      <div className="about-backdrop absolute inset-0 -z-10" aria-hidden="true" />

      <div className="h-full overflow-y-auto overscroll-y-contain px-4 py-6 sm:px-8 md:px-16 lg:px-24 lg:pt-22">
        <div className="mx-auto flex min-h-full max-w-5xl flex-col">
          <div className="about-layout my-auto grid items-start gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-5">
            <AboutTitle />
            <AboutExp />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <div className="pointer-events-auto">
          <ArrowLeft refBack={skillsRef} img={arrows.left} />
          <ArrowRight refNext={contactRef} img={arrows.right} />
        </div>
      </div>
    </section>
  );
};

export default About;
