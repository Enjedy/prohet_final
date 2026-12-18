export const IMG = "https://madagascartouring.com/wp-content/uploads/2019/";
export const TEL = "+261348500982";
export const MAIL = "madagascartouring@gmail.com";

export const THEMES = [
  ["Balnéaire et baleines", "Plages, farniente et observation des baleines.", "03/circuit1.jpg"],
  ["Aventure", "Descentes de rivières et pistes de l’Ouest.", "03/circuit2.jpg"],
  ["Trekking", "Marcher au rythme des villages et des massifs.", "03/circuit4.jpg"],
  ["Nature et découverte", "Lémuriens, forêts et paysages endémiques.", "03/Photo-circuit-nature-et-découverte-500x729.jpg"],
  ["Circuits spécialisés", "Photographie et autres voyages à thème.", "03/circuits-spécialisés-500x729.jpg"],
  ["Transit à Antananarivo", "Transferts et visites de la capitale.", "03/Photo_101-500x704.jpg"],
];

// Classement par thème et région à valider par l’agence
export const CIRCUITS = [
  ["La RN7 authentique", "Nature et découverte", "Sud", "Antananarivo → Antsirabe → Fianarantsoa → Tuléar"],
  ["Trekking le long de la RN7", "Trekking", "Sud", "Antsirabe → Ranomafana → Andringitra → Isalo"],
  ["Descente de la Tsiribihina", "Aventure", "Ouest", "Miandrivazo → Descente Tsiribihina → Morondava"],
  ["Descente de la Manambolo", "Aventure", "Ouest", "Morondava → Bekopaka → Gorges de la Manambolo"],
  ["Andasibe, au plus près de la nature", "Nature et découverte", "Est", "Antananarivo → Andasibe-Mantadia → Antananarivo"],
  ["L’Est verdoyant", "Nature et découverte", "Est", "Antananarivo → Andasibe → Tamatave → Canal des Pangalanes"],
  ["Ampefy, terre de volcans", "Nature et découverte", "Centre", "Antananarivo → Ampefy → Geysers d’Analavory"],
  ["Antananarivo, la ville des Mille", "Transit à Antananarivo", "Centre", "Visite d’Antananarivo et environs"],
  ["Est et Nord de Madagascar", "Balnéaire et baleines", "Nord", "Tamatave → Île Sainte-Marie → Côte Nord"],
  ["Voyage photo à Madagascar", "Circuits spécialisés", "Ouest", "Hauts plateaux → Ouest → Baobabs → Côte"],
];

export const CIRCUIT_DESC = "Des trajets bien organisés, des vues panoramiques et des étapes pensées pour vous faire vivre Madagascar en toute sérénité.";

export const CARS = [
  ["Peugeot 406", "Voiture légère", 5, "Toutes options"],
  ["Hyundai Terracan", "4×4", 7, "Toutes options"],
  ["Toyota LC HDJ100", "4×4", 9, "Toutes options"],
  ["Gazkar Gazelle", "4×4", 12, "4 roues motrices, climatisation"],
  ["Hyundai Grand Starex", "Minibus", 12, "Climatisation"],
  ["Bus Forland aménagé", "Bus 4×4", 18, "4 roues motrices, prise 220 V"],
  ["Hyundai County", "Bus", 25, "Climatisation"],
];

export const bg = (file) => {
  const base = file.replace(/-\d+x\d+(?=\.\w+$)/, "");
  const files = [...new Set([base, file])];
  return {
    backgroundImage: `${files.map((f) => `url("${IMG}${f}")`).join(", ")}, linear-gradient(160deg,#0f5c63,#a8452a)`,
  };
};

export const REGIONS = ["Nord", "Sud", "Est", "Ouest", "Centre"];

export const slug = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Actualités : exemples à remplacer
export const NEWS = [
  ["Exemple : saison des baleines", "Texte à rédiger par l’agence."],
  ["Exemple : navette des Tsingy", "Texte à rédiger par l’agence."],
];
