import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import Filters from "../components/Filters.jsx";
import Fleet from "../components/Fleet.jsx";
import { About } from "./Other.jsx";
import Contact from "./Contact.jsx";
import { THEMES, CARS, bg } from "../data.js";

const SLIDES = ["03/Photo_101-500x704.jpg", "03/circuit1.jpg", "03/circuit2.jpg", "03/circuit4.jpg"];

function Hero({ children }) {
  const { t } = useLang();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setI((prev) => (prev + 1) % SLIDES.length), 5000);
    return () => clearTimeout(timer);
  }, [i]);

  return (
    <div className="hero">
      {SLIDES.map((img, n) => (
        <div key={img} className={n === i ? "slide on" : "slide"} style={bg(img)} aria-hidden="true" />
      ))}
      <div className="hero-content">
        <h1>{t("Madagascar, à votre rythme")}</h1>
        <p>{t("Circuits, navette et location de véhicules avec une équipe malgache.")}</p>
        {children}
        <div className="dots">
          {SLIDES.map((img, n) => (
            <button
              key={img}
              type="button"
              className={n === i ? "on" : ""}
              aria-label={`Image ${n + 1}`}
              aria-current={n === i}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Themes() {
  const { t } = useLang();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="next">
      <h2>{t("Choisissez votre façon de voyager")}</h2>
      <div ref={ref} className={seen ? "grid themes seen" : "grid themes"}>
        {THEMES.map(([name, text, img], n) => (
          <Link
            className="theme"
            style={{ "--delay": `${n * 120}ms` }}
            key={name}
            to={`/circuits?${new URLSearchParams({ theme: name })}`}
          >
            <span className="photo" style={bg(img)} aria-hidden="true" />
            <span className="go" aria-hidden="true">
              ↗
            </span>
            <h3>{t(name)}</h3>
            <span className="desc">{t(text)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLang();
  const [f, setF] = useState({ theme: "", region: "" });
  const navigate = useNavigate();

  return (
    <>
      <Hero>
        <div className="search">
          <Filters {...f} onChange={(theme, region) => setF({ theme, region })} />
          <button
            className="btn"
            onClick={() => {
              const params = new URLSearchParams();
              if (f.theme) params.set("theme", f.theme);
              if (f.region) params.set("region", f.region);
              navigate(`/circuits${params.toString() ? `?${params}` : ""}`);
            }}
          >
            {t("Trouver mon circuit")}
          </button>
          <Link className="btn ghost" to="/circuits">
            {t("Découvrir nos circuits")}
          </Link>
        </div>
      </Hero>
      <Themes />
      <About />
      <Contact />
    </>
  );
}
