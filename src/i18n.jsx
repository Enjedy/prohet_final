import { createContext, useContext, useEffect, useState } from "react";

const EN = {
  "Accueil": "Home",
  "Circuits": "Tours",
  "Location": "Rental",
  "Actualités": "News",
  "À propos": "About",
  "Contact": "Contact",
  "Urgences": "Emergencies",
  "Mentions légales": "Legal notice",
  "Écrire sur WhatsApp": "Message us on WhatsApp",
  "Thème": "Theme",
  "Tous les thèmes": "All themes",
  "Destination": "Destination",
  "Toute l’île": "The whole island",
  "Nord": "North",
  "Sud": "South",
  "Est": "East",
  "Ouest": "West",
  "Centre": "Central",
  "région": "region",
  "places": "seats",
  "Voiture légère": "Sedan",
  "Toutes options": "Fully equipped",
  "4 roues motrices, climatisation": "Four-wheel drive, air conditioning",
  "Climatisation": "Air conditioning",
  "4 roues motrices, prise 220 V": "Four-wheel drive, 220 V socket",
  "Bus 4×4": "4×4 bus",
  "Demander ce véhicule": "Request this vehicle",
  "Nos circuits": "Our tours",
  "Voir le circuit": "View tour",
  "Aucun circuit pour ce choix.": "No tour matches this choice.",
  "Demandez un circuit sur mesure": "Ask for a tailor-made tour",
  "Circuit sur mesure": "Tailor-made tour",
  "Durée, itinéraire jour par jour, prestations et photos : à compléter par l’agence.": "Duration, daily itinerary, services and photos: to be completed by the agency.",
  "Demander un devis": "Request a quote",
  "Devis": "Quote",
  "Trajet": "Route",
  "Des trajets bien organisés, des vues panoramiques et des étapes pensées pour vous faire vivre Madagascar en toute sérénité.": "Well-organized routes, panoramic views and thoughtfully planned stops to help you experience Madagascar with peace of mind.",
  "Parlez-nous de votre voyage": "Tell us about your trip",
  "Réponse en français ou en anglais.": "We reply in French or English.",
  "Nom": "Name",
  "E-mail": "Email",
  "Sujet": "Subject",
  "Message": "Message",
  "Dates, nombre de personnes, envies": "Dates, group size, wishes",
  "Préparer l’e-mail": "Prepare email",
  "Téléphone": "Phone",
  "Adresse": "Address",
  "Madagascar, à votre rythme": "Madagascar, at your own pace",
  "Circuits, navette et location de véhicules avec une équipe malgache.": "Tours, shuttle and vehicle rental with a Malagasy team.",
  "Trouver mon circuit": "Find my tour",
  "Découvrir nos circuits": "Explore our tours",
  "Choisissez votre façon de voyager": "Choose your way to travel",
  "Balnéaire et baleines": "Beaches and whales",
  "Plages, farniente et observation des baleines.": "Beaches, relaxation and whale watching.",
  "Aventure": "Adventure",
  "Descentes de rivières et pistes de l’Ouest.": "River descents and western dirt tracks.",
  "Trekking": "Trekking",
  "Marcher au rythme des villages et des massifs.": "Walk among villages and mountains.",
  "Nature et découverte": "Nature and discovery",
  "Lémuriens, forêts et paysages endémiques.": "Lemurs, forests and endemic landscapes.",
  "Circuits spécialisés": "Special-interest tours",
  "Photographie et autres voyages à thème.": "Photography and other themed trips.",
  "Transit à Antananarivo": "Antananarivo stopover",
  "Transferts et visites de la capitale.": "Transfers and visits of the capital.",
  "La RN7 authentique": "The authentic RN7",
  "Trekking le long de la RN7": "Trekking along the RN7",
  "Descente de la Tsiribihina": "Tsiribihina river descent",
  "Descente de la Manambolo": "Manambolo river descent",
  "Andasibe, au plus près de la nature": "Andasibe, close to nature",
  "L’Est verdoyant": "The lush East",
  "Ampefy, terre de volcans": "Ampefy, land of volcanoes",
  "Antananarivo, la ville des Mille": "Antananarivo, city of the thousand",
  "Est et Nord de Madagascar": "East and North Madagascar",
  "Voyage photo à Madagascar": "Photo trip in Madagascar",
  "Navette des Tsingy": "Tsingy shuttle",
  "Liaison Morondava, Bekopaka, Morondava.": "Morondava to Bekopaka and back.",
  "Réserver la navette": "Book the shuttle",
  "Navette Tsingy": "Tsingy shuttle",
  "Nos véhicules": "Our vehicles",
  "Location de voitures et de bus": "Car and bus rental",
  "Une équipe d’ici": "A local team",
  "Madagascar Touring vous aide à préparer votre voyage à Madagascar.": "Madagascar Touring helps you plan your trip to Madagascar.",
  "100 % malgache": "100% Malagasy",
  "Guides, personnel et propriétaires sont tous d’origine malgache.": "Guides, staff and owners are all Malagasy.",
  "Deux langues": "Two languages",
  "Notre équipe parle français et anglais.": "Our team speaks French and English.",
  "Expérience": "Experience",
  "Des années à accompagner les voyageurs sur l’île.": "Years of guiding travellers around the island.",
  "Exemple : saison des baleines": "Example: whale season",
  "Exemple : navette des Tsingy": "Example: Tsingy shuttle",
  "Texte à rédiger par l’agence.": "Text to be written by the agency.",
  "À compléter : raison sociale, numéros d’immatriculation, hébergeur, conditions de vente.": "To be completed: company name, registration numbers, host, terms of sale.",
  "Page introuvable": "Page not found",
  "Retour à l’accueil": "Back to home"
};

const Ctx = createContext(null);

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = (s) => (lang === "en" ? EN[s] ?? s : s);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

const FLAGS = {
  fr: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#0055a4" d="M0 0h20v40H0z" />
      <path fill="#ef4135" d="M40 0h20v40H40z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="14" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
};

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="langs">
      {[
        ["fr", "Français"],
        ["en", "English"],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={label}
          title={label}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          <svg viewBox="0 0 60 40" aria-hidden="true">
            {FLAGS[code]}
          </svg>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
