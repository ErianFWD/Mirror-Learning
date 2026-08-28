import { Link } from "react-router-dom";
import symbolLogo from "../assets/imgs/ChatGPT Image 28 ago 2026, 01_37_35 p.m. (2).png";
import { useLanguage } from "../hooks/useLanguage";

export default function Home() {
  const { t } = useLanguage();
  const tools = Object.values(t.home.tools);

  return (
    <div className="page home-page">
      <section className="home-hero page-container">
        <div className="hero-copy">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.title}</h1>
          <p className="hero-intro">{t.home.intro}</p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" to="/study">
              {t.home.start}
            </Link>
            <span className="open-access-note">{t.home.openAccess}</span>
          </div>
        </div>

        <div className="hero-reflection" aria-hidden="true">
          <div className="reflection-figure">
            <img src={symbolLogo} alt="" />
          </div>
          <div className="editorial-note">
            <span>01</span>
            <p>Mirror Learning</p>
          </div>
        </div>
      </section>

      <section className="tools-section page-container" aria-labelledby="tools-title">
        <div className="section-heading">
          <span className="section-index">02</span>
          <div>
            <h2 id="tools-title">{t.home.toolsTitle}</h2>
            <p>{t.home.toolsIntro}</p>
          </div>
        </div>

        <div className="tool-grid">
          {tools.map((tool, index) => (
            <article className="tool-card" key={tool.title}>
              <span className="tool-number">0{index + 1}</span>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
