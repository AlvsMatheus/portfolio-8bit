import { useTranslation } from "react-i18next";
import { useTheme } from "../../contexts/ThemeContext";

const links = ["home", "projects", "skills", "about", "contact", "footer"];

const colors = {
  projects: { retro: "#f3e3fd", professional: "#3c112e", ink: "#fbcfe8" },
  skills: { retro: "#38bdf8", professional: "#221a51", ink: "#c7d2fe" },
  about: { retro: "#b69af7", professional: "#341954", ink: "#ddd6fe" },
  contact: { retro: "#6ee7b7", professional: "#0b392f", ink: "#bbf7d0" },
};

const NavBar = ({ activePage }) => {
  const { t } = useTranslation();
  const { is8Bit } = useTheme();
  const visible = Object.hasOwn(colors, activePage);
  const palette = colors[activePage] ?? (activePage === "footer" ? colors.contact : colors.projects);

  return (
    <nav
      className="section-nav"
      aria-label={t("navbar.navigation")}
      inert={!visible}
      data-nav-visible={visible ? "" : undefined}
      style={{
        "--section-nav-surface": is8Bit ? palette.retro : palette.professional,
        "--section-nav-ink": is8Bit ? "#140b24" : palette.ink,
      }}
    >
      {links.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className="linknav relative"
          aria-current={activePage === id ? "location" : undefined}
        >
          {t(id === "footer" && is8Bit ? "navbar.retroFooter" : `navbar.${id}`)}
        </a>
      ))}
    </nav>
  );
};

export default NavBar;
