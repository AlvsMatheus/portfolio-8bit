import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./language-picker.css";

const languages = [
  { code: "en", name: "English" },
  { code: "pt", name: "Português" },
];

const LanguagePicker = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const pickerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionsId = useId();
  const activeCode = i18n.resolvedLanguage?.split("-")[0];
  const language = languages.find(({ code }) => code === activeCode) ?? languages[0];

  useEffect(() => {
    if (!open) return;

    const handleOutsidePress = (event) => {
      if (!pickerRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsidePress);
    return () => document.removeEventListener("pointerdown", handleOutsidePress);
  }, [open]);

  const closeAndFocusTrigger = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      closeAndFocusTrigger();
    }
  };

  const chooseLanguage = (code) => {
    if (code !== language.code) i18n.changeLanguage(code);
    closeAndFocusTrigger();
  };

  return (
    <div
      ref={pickerRef}
      className="language-picker"
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="language-trigger"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        aria-expanded={open}
        aria-controls={optionsId}
      >
        <span className="language-globe" aria-hidden="true" />
        <span className="sr-only">
          {t("header.language")}, <span lang={language.code}>{language.name}</span>
        </span>
        <span className="sm:hidden uppercase" aria-hidden="true">{language.code}</span>
        <span className="hidden sm:inline" aria-hidden="true">{language.name}</span>
        <span className="language-chevron" aria-hidden="true" />
      </button>

      <div
        id={optionsId}
        className="language-options"
        role="group"
        aria-label={t("header.language")}
        hidden={!open}
      >
        {languages.map(({ code, name }) => {
          const selected = code === language.code;

          return (
            <button
              key={code}
              type="button"
              className="language-option"
              lang={code}
              aria-pressed={selected}
              onClick={() => chooseLanguage(code)}
            >
              <span className="language-code" aria-hidden="true">{code}</span>
              <span>{name}</span>
              {selected && <span className="language-check" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LanguagePicker;
