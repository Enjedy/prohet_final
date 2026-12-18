import { useLang } from "../i18n.jsx";
import { THEMES, REGIONS } from "../data.js";

export default function Filters({ theme, region, onChange }) {
  const { t } = useLang();
  return (
    <>
      <label>
        {t("Thème")}
        <select value={theme} onChange={(e) => onChange(e.target.value, region)}>
          <option value="">{t("Tous les thèmes")}</option>
          {THEMES.map(([name]) => (
            <option key={name} value={name}>
              {t(name)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t("Destination")}
        <select value={region} onChange={(e) => onChange(theme, e.target.value)}>
          <option value="">{t("Toute l’île")}</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {t(r)}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
