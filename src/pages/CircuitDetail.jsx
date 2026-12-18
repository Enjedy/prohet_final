import { Link, useParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { CIRCUITS, slug } from "../data.js";
import { NotFound } from "./Other.jsx";

export default function CircuitDetail() {
  const { t } = useLang();
  const { id } = useParams();
  const circuit = CIRCUITS.find(([name]) => slug(name) === id);

  if (!circuit) return <NotFound />;

  const [name, theme, region] = circuit;

  return (
    <section>
      <h2>{t(name)}</h2>
      <p>
        {t(theme)}, {t("région")} {t(region)}
      </p>
      <p>{t("Durée, itinéraire jour par jour, prestations et photos : à compléter par l’agence.")}</p>
      <Link className="btn" to={`/contact?sujet=${encodeURIComponent(t("Devis") + " : " + t(name))}`}>
        {t("Demander un devis")}
      </Link>
    </section>
  );
}
