import { useSearchParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { MAIL, TEL } from "../data.js";

export default function Contact() {
  const { t } = useLang();
  const [params] = useSearchParams();
  const subject = params.get("sujet") || "";

  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const body = `${t("Nom")} : ${d.get("nom")}\n${t("E-mail")} : ${d.get("email")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(d.get("sujet"))}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="alt contact">
      <div className="contact-info">
        <h2>{t("Parlez-nous de votre voyage")}</h2>
        <p>{t("Réponse en français ou en anglais.")}</p>
        <dl>
          <dt>{t("Téléphone")}</dt>
          <dd>
            <a href={`tel:${TEL}`}>+261 34 85 009 82</a>
            <a href={`tel:${TEL}`}>+26 dfhdufhzldh</a>
            
          </dd>
          <dt>WhatsApp</dt>
          <dd>
            <a href={`https://wa.me/${TEL.slice(1)}`} target="_blank" rel="noreferrer">
              {t("Écrire sur WhatsApp")}
            </a>
          </dd>
          <dt>{t("E-mail")}</dt>
          <dd>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </dd>
          <dt>{t("Adresse")}</dt>
          <dd>Antananarivo, Madagascar</dd>
        </dl>
      </div>

      <form className="form" onSubmit={send} key={subject}>
        <label>
          {t("Nom")}
          <input name="nom" required />
        </label>
        <label>
          {t("E-mail")}
          <input name="email" type="email" required />
        </label>
        <label>
          {t("Sujet")}
          <input name="sujet" defaultValue={subject} required />
        </label>
        <label>
          {t("Message")}
          <textarea
            name="message"
            rows="5"
            placeholder={t("Dates, nombre de personnes, envies")}
            required
          />
        </label>
        <button className="btn" type="submit">
          {t("Préparer l’e-mail")}
        </button>
      </form>
    </section>
  );
}
