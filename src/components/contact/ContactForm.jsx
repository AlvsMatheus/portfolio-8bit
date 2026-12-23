import { useTranslation } from "react-i18next";
import { arrows } from "../../constants";
import useContactForm from "../../hooks/useContactForm";

const ContactForm = () => {
  const { t } = useTranslation();

  const {
    status,
    handleSubmit
  } = useContactForm()
 
  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        if (!pending.current && status !== "idle") setStatus("idle");
      }}
      className="contact-form"
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="contact-form-title">
        {t("contactform.title")}
      </h2>

      <div className="contact-field">
        <input id="iname" name="name" type="text" autoComplete="name" placeholder=" " readOnly={sending} required />
        <label htmlFor="iname">{t("contactform.name")}</label>
      </div>

      <div className="contact-field">
        <input id="iemail" name="email" type="email" autoComplete="email" placeholder=" " readOnly={sending} required />
        <label htmlFor="iemail">{t("contactform.email")}</label>
      </div>

      <div className="contact-field">
        <textarea id="imessage" name="message" rows="3" placeholder=" " readOnly={sending} required />
        <label htmlFor="imessage">{t("contactform.message")}</label>
      </div>

      <button type="submit" disabled={sending} className="contact-submit">
        {t(sending ? "contactbutton.sending" : "contactbutton.send")}
        {sending ? (
          <span className="contact-spinner" aria-hidden="true" />
        ) : (
          <img src={arrows.right} width="18" height="18" alt="" />
        )}
      </button>

      <p role="status" className="contact-feedback" data-status={status}>
        {status === "sent" && t("contactbutton.sent")}
        {status === "error" && t("contactform.error")}
      </p>
    </form>
  );
};

export default ContactForm;
