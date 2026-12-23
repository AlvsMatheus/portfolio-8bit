import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

const useContactForm = () => {
  const [status, setStatus] = useState("idle");
  const pending = useRef(false);
  const sending = status === "sending";

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    pending.current = true;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  };

  const handleChange = () => {
    if (!pending.current && status !== "idle") setStatus("idle");
  };

  return { status, sending, handleSubmit, handleChange };
};

export default useContactForm;
