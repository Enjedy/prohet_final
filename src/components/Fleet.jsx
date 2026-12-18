import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";

export default function Fleet({ cars }) {
  const { t } = useLang();
  return (
    <div className="grid">
      {cars.map(([name, type, seats, extra]) => (
        <article className="car" key={name}>
          <div className="car-top">
            <span className="tag">{t(type)}</span>
            <span className="seats">
              <b>{seats}</b> {t("places")}
            </span>
          </div>
          <h3>{name}</h3>
          <ul>
            <li>Diesel</li>
            <li>{t(extra)}</li>
          </ul>
          <Link
            className="btn"
            to={`/contact?sujet=${encodeURIComponent(t("Location") + " : " + name)}`}
          >
            {t("Demander ce véhicule")}
          </Link>
        </article>
      ))}
    </div>
  );
}
