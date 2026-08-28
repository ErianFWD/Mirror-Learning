import { useState } from "react";
import HistoryPanel from "../components/HistoryPanel";
import LoginModal from "../components/LoginModal";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../hooks/useLanguage";
import { useStudyHistory } from "../hooks/useStudyHistory";

export default function History() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { history } = useStudyHistory();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="page history-page">
      <header className="page-intro page-container compact-intro">
        <span className="eyebrow">{t.history.eyebrow}</span>
        <h1>{t.history.title}</h1>
        <p>{t.history.intro}</p>
      </header>

      <section className="page-container history-surface">
        {isAuthenticated ? (
          <HistoryPanel
            entries={history}
            emptyTitle={t.history.emptyTitle}
            emptyText={t.history.emptyText}
          />
        ) : (
          <div className="guest-card">
            <span className="guest-card-label">Mirror Learning</span>
            <h2>{t.history.guestTitle}</h2>
            <p>{t.history.guestText}</p>
            <button
              className="button button-primary"
              type="button"
              onClick={() => setLoginOpen(true)}
            >
              {t.history.login}
            </button>
          </div>
        )}
      </section>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
