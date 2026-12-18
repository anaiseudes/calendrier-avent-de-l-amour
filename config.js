/* ============================================================
   CONFIGURATION DU CALENDRIER — c'est le seul fichier à éditer
   ------------------------------------------------------------
   - goatcounter : code du site GoatCounter pour compter les clics en production
   - startDate : jour 1 (format AAAA-MM-JJ). Un nouveau dessin
     se débloque chaque jour à minuit (heure locale du visiteur).
   - drawing   : image de la case (dans images/dessins/)
   - title     : titre de la popup
   - popup     : fichier Markdown de la popup (popups/day_N.md) — prioritaire
   - text      : (ancien format) texte HTML simple, utilisé si "popup" est absent
   - images    : (ancien format) liste d'images, utilisée si "popup" est absent
   ============================================================ */

window.CALENDAR_CONFIG = {
  title: "Calendrier de l'Avent",
  subtitle: "Entrez, entrez... Bienvenue dans le Pailletinator !",
  startDate: "2026-12-10", // 15 jours → du 10 au 24 décembre

  // Statistiques de clics (GoatCounter) : renseigne ici le "code" de ton site GoatCounter
  // (ex. "calendrier" pour https://calendrier.goatcounter.com). Vide = aucun suivi.
  goatcounter: "",

  days: [
    {
      drawing: "images/dessins/etoile.png",
      title: "Le Pailletinator",
      popup: "popups/day_1.md"
    },
    {
      drawing: "images/dessins/champignon.png",
      title: "Le puzzle volé",
      popup: "popups/day_2.md"
    },
    {
      drawing: "images/dessins/chat.png",
      title: "Au menu des oreilles",
      popup: "popups/day_3.md"
    },
    {
      drawing: "images/dessins/lune.png",
      title: "Venu d'au-delà d'Erna",
      popup: "popups/day_4.md"
    },
    {
      drawing: "images/dessins/fleur.png",
      title: "Sur grand écran",
      popup: "popups/day_5.md"
    },
    {
      drawing: "images/dessins/potion.png",
      title: "Il était une fois un manteau",
      popup: "popups/day_6.md"
    },
    {
      drawing: "images/dessins/papillon.png",
      title: "Un gros bisou baveux",
      popup: "popups/day_7.md"
    },
    {
      drawing: "images/dessins/cristaux.png",
      title: "Papilles, rassemblement !",
      popup: "popups/day_8.md"
    },
    {
      drawing: "images/dessins/grenouille.png",
      title: "Devinez lequel",
      popup: "popups/day_9.md"
    },
    {
      drawing: "images/dessins/livre.png",
      title: "Jour 10",
      text: "<p>Texte du jour 10.</p>",
      images: []
    },
    {
      drawing: "images/dessins/lavande.png",
      title: "Jour 11",
      text: "<p>Texte du jour 11.</p>",
      images: []
    },
    {
      drawing: "images/dessins/goute_eau.png",
      title: "Jour 12",
      text: "<p>Texte du jour 12.</p>",
      images: []
    },
    {
      drawing: "images/dessins/feuille.png",
      title: "Jour 13",
      text: "<p>Texte du jour 13.</p>",
      images: []
    },
    {
      drawing: "images/dessins/soleil.png",
      title: "Jour 14",
      text: "<p>Texte du jour 14.</p>",
      images: []
    },
    {
      drawing: "images/dessins/coeur.png",
      title: "Jour 15 — Joyeux Noël !",
      text: "<p>Le dernier jour. Un grand message final ici 🎄</p>",
      images: []
    }
  ]
};
