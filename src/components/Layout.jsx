import { Link, NavLink } from "react-router-dom";
import { useLang, LangSwitch } from "../i18n.jsx";
import { TEL, MAIL } from "../data.js";

const LINKS = [
  ["/", "Accueil"],
  ["/circuits", "Circuits"],
  ["/location", "Location"],
  ["/actualites", "Actualités"],
  ["/a-propos", "À propos"],
  ["/contact", "Contact"],
];

export default function Layout({ children }) {
  const { t } = useLang();

  return (
    <div className="mt">
      <header>
        <Link className="logo" to="/">
          Madagascar Touring
        </Link>
        <nav>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {t(label)}
            </NavLink>
          ))}
        </nav>
        <LangSwitch />
      </header>

      <main>{children}</main>

      <footer>
        <div className="foot-cta">
          <p>{t("Madagascar, à votre rythme")}</p>
          <a
            className="btn"
            href={`https://wa.me/${TEL.slice(1)}`}
            target="_blank"
            rel="noreferrer"
          >
            {t("Écrire sur WhatsApp")}
          </a>
        </div>

        <div className="foot-cols">
          <address>
            <Link className="logo" to="/">
              Madagascar Touring company
            </Link>
          </address>

          <nav aria-label="Footer">
            {LINKS.map(([to, label]) => (
              <Link key={to} to={to}>
                {t(label)}
              </Link>
            ))}
          </nav>

          <div>
            <a href={`tel:${TEL}`}>+261 34 85 009 82</a>
            <a href="tel:+261348699090">{t("Urgences")} +261 34 86 990 90</a>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </div>
        </div>

        <div className="foot-end">
          <span>© {new Date().getFullYear()} Madagascar Touring</span>
          <Link to="/mentions-legales">{t("Mentions légales")}</Link>
        </div>
      </footer>
    </div>
  );
}
