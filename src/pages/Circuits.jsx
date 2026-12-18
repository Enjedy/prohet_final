import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import Filters from "../components/Filters.jsx";
import { CIRCUITS, slug } from "../data.js";

export default function Circuits() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const theme = params.get("theme") || "";
  const region = params.get("region") || "";
  const found = CIRCUITS.filter(([, th, r]) => (!theme || th === theme) && (!region || r === region));

  return (
    <section>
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

      {found.map(([name, th, r]) => (
        <div className="row" key={name}>
          <div>
            <h3>{t(name)}</h3>
            <p>
              {t(th)}, {t("région")} {t(r)}
            </p>
          </div>
          <Link className="btn" to={`/circuits/${slug(name)}`}>
            {t("Voir le circuit")}
          </Link>
        </div>
      ))}

      {!found.length && (
        <p>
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
