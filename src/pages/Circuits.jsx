import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import Filters from "../components/Filters.jsx";
import { CIRCUITS, CIRCUIT_DESC, THEMES, bg } from "../data.js";

const themeImage = (theme) => THEMES.find(([name]) => name === theme)?.[2] || "03/circuit1.jpg";

export default function Circuits() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const theme = params.get("theme") || "";
  const region = params.get("region") || "";
  const found = CIRCUITS.filter(([, th, r]) => (!theme || th === theme) && (!region || r === region));

  return (
    <section className="circuits-page">
      <h2>{t("Nos circuits")}</h2>
      <div className="search">
        <Filters
          theme={theme}
          region={region}
          onChange={(nextTheme, nextRegion) => {
            const next = new URLSearchParams();
            if (nextTheme) next.set("theme", nextTheme);
            if (nextRegion) next.set("region", nextRegion);
            setParams(next);
          }}
        />
      </div>

      <div className="circuit-list">
        {found.map(([name, th, r, route]) => (
          <article className="circuit-card" key={name} tabIndex={0}>
            <div className="circuit-inner">
              <div className="circuit-face circuit-front" style={bg(themeImage(th))}>
                <div className="circuit-front-top">
                  <span className="tag">{t(th)}</span>
                  <span className="tag tag-soft">{t(r)}</span>
                </div>
                <div className="circuit-front-body">
                  <p className="circuit-kicker">Madagascar Touring</p>
                  <h3>{t(name)}</h3>
                </div>
              </div>

              <div className="circuit-face circuit-back">
                <div className="circuit-back-media" style={bg(themeImage(th))} aria-hidden="true" />
                <div className="circuit-back-content">
                  <p className="circuit-kicker">{t(th)} · {t(r)}</p>
                  <h3>{t(name)}</h3>
                  <p className="circuit-route-full"><strong>{t("Trajet")} :</strong> {route}</p>
                  <p className="circuit-desc">{t(CIRCUIT_DESC)}</p>
                  <div className="circuit-actions">
                    <Link
                      className="btn circuit-cta"
                      to={`/contact?sujet=${encodeURIComponent(t("Devis") + " : " + t(name))}`}
                    >
                      {t("Demander un devis")}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!found.length && (
        <p className="empty-state">
          {t("Aucun circuit pour ce choix.")}{" "}
          <Link to={`/contact?sujet=${encodeURIComponent(t("Circuit sur mesure"))}`}>
            {t("Demandez un circuit sur mesure")}
          </Link>
          .
        </p>
      )}
    </section>
  );
}
