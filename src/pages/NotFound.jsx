import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="page">
      <section className="page-container access-message">
        <span className="eyebrow">404</span>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link className="button button-primary" to="/">
          {t.common.backHome}
        </Link>
      </section>
    </div>
  );
}
