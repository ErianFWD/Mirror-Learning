import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import headerLogo from "../assets/imgs/ChatGPT Image 28 ago 2026, 01_37_35 p.m. (1).png";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../hooks/useLanguage";
import ConfirmModal from "./ConfirmModal";
import LanguageSelector from "./LanguageSelector";
import LoginModal from "./LoginModal";

export default function Header() {
  const { session, isAuthenticated, isAdmin, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const navItems = [
    { to: "/", label: t.navigation.home, end: true },
    { to: "/study", label: t.navigation.study },
    { to: "/history", label: t.navigation.history },
  ];

  const handleLogout = () => {
    logout();
    setLogoutOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/" aria-label="Mirror Learning">
            <img src={headerLogo} alt="" />
          </NavLink>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`header-content ${menuOpen ? "is-open" : ""}`}>
            <nav
              id="main-navigation"
              className="main-navigation"
              aria-label={t.navigation.label}
            >
              {navItems.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                >
                  {label}
                </NavLink>
              ))}
              {isAdmin && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `admin-link${isActive ? " active" : ""}`
                  }
                >
                  {t.navigation.admin}
                </NavLink>
              )}
            </nav>

            <div className="header-actions">
              <LanguageSelector />
              {isAuthenticated ? (
                <div className="session-area">
                  <div className="session-identity">
                    <span className="session-name">{session.name}</span>
                    <span className={`role-badge ${isAdmin ? "role-admin" : ""}`}>
                      {isAdmin ? t.header.adminRole : t.header.studentRole}
                    </span>
                  </div>
                  <button
                    className="button button-quiet"
                    type="button"
                    onClick={() => setLogoutOpen(true)}
                  >
                    {t.header.logout}
                  </button>
                </div>
              ) : (
                <button
                  className="button button-secondary header-login"
                  type="button"
                  onClick={() => setLoginOpen(true)}
                >
                  {t.header.login}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <ConfirmModal
        open={logoutOpen}
        title={t.logout.title}
        message={t.logout.message}
        cancelLabel={t.logout.cancel}
        confirmLabel={t.logout.confirm}
        closeLabel={t.common.close}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
      />
    </>
  );
}
