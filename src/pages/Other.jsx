import { Link } from "react-router-dom";
import Fleet from "../components/Fleet.jsx";
import { useLang } from "../i18n.jsx";
import { CARS, NEWS, bg } from "../data.js";

const VALUES = [
  ["100 % malgache", "Guides, personnel et propriétaires sont tous d’origine malgache."],
  ["Deux langues", "Notre équipe parle français et anglais."],
  ["Expérience", "Des années à accompagner les voyageurs sur l’île."],
];

export function Location() {
  const { t } = useLang();
  return (
    <section>
      <h2>{t("Location de voitures et de bus")}</h2>
      <Fleet cars={CARS} />
    </section>
  );
}

export function About() {
  const { t } = useLang();
  return (
    <section className="about">
      <div className="about-photo" style={bg("03/circuit4.jpg")} aria-hidden="true" />
      <div>
        <h2>{t("Une équipe d’ici")}</h2>
        <p className="lead">{t("Madagascar Touring vous aide à préparer votre voyage à Madagascar.")}</p>
        <ul>
          {VALUES.map(([h, p]) => (
            <li key={h}>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function News() {
  const { t } = useLang();
  return (
    <section>
      <h2>{t("Actualités")}</h2>
      {NEWS.map(([title, text]) => (
        <article className="row" key={title}>
          <div>
            <h3>{t(title)}</h3>
            <p>{t(text)}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Legal() {
  const { t } = useLang();
  return (
    <section>
      <h2>{t("Mentions légales")}</h2>
      <p>{t("À compléter : raison sociale, numéros d’immatriculation, hébergeur, conditions de vente.")}</p>
    </section>
  );
}

export function NotFound() {
  const { t } = useLang();
  return (
    <section>
      <h2>{t("Page introuvable")}</h2>
      <Link className="btn" to="/">
        {t("Retour à l’accueil")}
      </Link>
    </section>
  );
}
