/* ============================================================
   CONFIGURATION DU CALENDRIER — c'est le seul fichier à éditer
   ------------------------------------------------------------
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
  subtitle: "Un nouveau dessin chaque jour — clique pour le découvrir",
  startDate: "2026-12-10", // 15 jours → du 10 au 24 décembre

  days: [
    {
      drawing: "images/dessins/etoile.png",
      title: "Le Pailletinator ✨",
      popup: "popups/day_1.md"
    },
    {
      drawing: "images/dessins/champignon.png",
      title: "Le puzzle volé 🧩",
      popup: "popups/day_2.md"
    },
    {
      drawing: "images/dessins/chat.png",
      title: "Au menu des oreilles 🎶",
      popup: "popups/day_3.md"
    },
    {
      drawing: "images/dessins/lune.png",
      title: "Jour 4",
      text: "<p>Texte du jour 4.</p>",
      images: []
    },
    {
      drawing: "images/dessins/fleur.png",
      title: "Jour 5",
      text: "<p>Texte du jour 5.</p>",
      images: []
    },
    {
      drawing: "images/dessins/potion.png",
      title: "Jour 6",
      text: "<p>Texte du jour 6.</p>",
      images: []
    },
    {
      drawing: "images/dessins/papillon.png",
      title: "Jour 7",
      text: "<p>Texte du jour 7.</p>",
      images: []
    },
    {
      drawing: "images/dessins/cristaux.png",
      title: "Jour 8",
      text: "<p>Texte du jour 8.</p>",
      images: []
    },
    {
      drawing: "images/dessins/grenouille.png",
      title: "Jour 9",
      text: "<p>Texte du jour 9.</p>",
      images: []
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
