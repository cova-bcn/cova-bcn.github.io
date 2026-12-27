// Configuració de la web de Cova Ràdio.
// Omple aquests valors quan els tinguis. Si un valor és buit, la web ho mostra com a "pendent".
window.COVA = {
  // Adreça pública d'Owncast (HTTPS), sense barra final. Exemple: "https://radio.exemple.com"
  owncast: "https://covaserver.tail1df77e.ts.net",
  // Adreça del panell de gestió al servidor (on es posa la contrasenya). Només funciona amb Tailscale.
  // Si el repositori de GitHub és públic, millor deixar-ho buit i entrar al panell directament.
  panel: "http://100.116.138.64:8091",
  // Fitxer amb què sona, la graella i el compte enrere. El publica el servidor (pot ser una adreça completa;
  // en aquest cas el servidor ha d'enviar la capçalera Access-Control-Allow-Origin).
  data: "https://covaserver.tail1df77e.ts.net/data.json",
  // Minuts sense actualitzar a partir dels quals la informació es considera vella.
  staleMinutes: 30,
  links: {
    instagram: "",
    youtube: "https://www.youtube.com/@COVAbcn"
  }
};
