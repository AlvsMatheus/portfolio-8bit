import { createContext, useContext, useRef } from "react";

const ScrollContext = createContext(null);

export function ScrollProvider({ children }) {
  const headerRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const footerRef = useRef(null);

  const scrollTo = (ref) => {
    if (ref?.current) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ref.current.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  return (
    <ScrollContext.Provider
      value={{
        headerRef,
        projectsRef,
        skillsRef,
        aboutRef,
        contactRef,
        footerRef,
        scrollTo,
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
}

export const useScroll = () => useContext(ScrollContext);
