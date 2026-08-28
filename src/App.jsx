import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import { useLanguage } from "./hooks/useLanguage";
import Admin from "./pages/Admin";
import History from "./pages/History";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Study from "./pages/Study";

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="app-shell">
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/study" element={<Study />} />
          <Route path="/history" element={<History />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="page-container">
          <span>Mirror Learning</span>
          <p>{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}
