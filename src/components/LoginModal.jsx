import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../hooks/useLanguage";
import { validateEmail } from "../utils/validators";
import Modal from "./Modal";

const initialForm = { email: "", password: "" };

export default function LoginModal({ open, onClose }) {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setErrors({});
    }
  }, [open]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!validateEmail(form.email)) nextErrors.email = t.auth.invalidEmail;
    if (form.password.length < 6) nextErrors.password = t.auth.invalidPassword;

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    login(form);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.auth.title}
      closeLabel={t.common.close}
      className="login-modal"
    >
      <p className="modal-message">{t.auth.intro}</p>
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="login-email">{t.auth.email}</label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder={t.auth.emailPlaceholder}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
          />
          {errors.email && (
            <span className="form-error" id="login-email-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="login-password">{t.auth.password}</label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder={t.auth.passwordPlaceholder}
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
          />
          {errors.password && (
            <span className="form-error" id="login-password-error">
              {errors.password}
            </span>
          )}
        </div>

        <div className="demo-notice">
          <p>{t.auth.demoNotice}</p>
          <p>{t.auth.adminHint}</p>
        </div>

        <div className="modal-actions">
          <button className="button button-secondary" type="button" onClick={onClose}>
            {t.auth.cancel}
          </button>
          <button className="button button-primary" type="submit">
            {t.auth.submit}
          </button>
        </div>
      </form>
    </Modal>
  );
}
