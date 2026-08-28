import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../hooks/useLanguage";

export default function Admin() {
  const { isAdmin } = useAuth();
  const { t } = useLanguage();

  if (!isAdmin) {
    return (
      <div className="page admin-page">
        <section className="page-container access-message">
          <span className="eyebrow">Mirror Learning</span>
          <h1>{t.admin.deniedTitle}</h1>
          <p>{t.admin.deniedText}</p>
          <Link className="button button-primary" to="/">
            {t.admin.back}
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page admin-page">
      <header className="admin-banner">
        <div className="page-container compact-intro">
          <span className="eyebrow">{t.admin.eyebrow}</span>
          <h1>{t.admin.title}</h1>
          <p>{t.admin.intro}</p>
        </div>
      </header>
      <section className="page-container admin-workspace">
        <div className="admin-sidebar" aria-hidden="true">
          <span>ML</span>
          <span className="admin-sidebar-line" />
        </div>
        <article className="admin-placeholder">
          <span className="panel-number">01</span>
          <h2>{t.admin.preparedTitle}</h2>
          <p>{t.admin.preparedText}</p>
        </article>
      </section>
    </div>
  );
}
