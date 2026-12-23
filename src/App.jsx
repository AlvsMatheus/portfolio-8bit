import { useEffect, useRef, useState } from "react";
import { useScroll } from "./contexts/Scroll.context";
import { useTheme } from "./contexts/ThemeContext";
import NavBar from "./components/ui/NavBar";
import Header from "./sections/Header";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  const { headerRef, projectsRef, skillsRef, aboutRef, contactRef, footerRef } =
    useScroll();
  const { theme } = useTheme();
  const mainRef = useRef(null);
  const [activePage, setActivePage] = useState("home");

  useEffect(() => {
    const root = mainRef.current;
    const observer = new IntersectionObserver((entries) => {
      const incomingPage = entries.find((entry) => entry.intersectionRatio >= 0.6);
      if (incomingPage) setActivePage(incomingPage.target.dataset.page);
    }, { root, threshold: 0.6 });

    root.querySelectorAll(":scope > [data-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

  const pages = [
    { id: "home", ref: headerRef, content: <Header /> },
    { id: "projects", ref: projectsRef, content: <Projects /> },
    { id: "skills", ref: skillsRef, content: <Skills /> },
    { id: "about", ref: aboutRef, content: <About /> },
    { id: "contact", ref: contactRef, content: <Contact /> },
    { id: "footer", ref: footerRef, content: <Footer /> },
  ];

  return (
    <main
      ref={mainRef}
      data-theme={theme}
      className="flex lg:overflow-hidden overflow-y-hidden snap-x snap-mandatory w-screen h-screen scroll-smooth motion-reduce:scroll-auto"
    >
      <NavBar activePage={activePage} />
      {pages.map(({ id, ref, content }) => (
        <section
          key={id}
          ref={ref}
          data-page={id}
          data-page-active={activePage === id ? "" : undefined}
          className={`section ${id === "footer" ? "overflow-hidden" : ""}`}
        >
          {content}
        </section>
      ))}
    </main>
  );
}

export default App;
