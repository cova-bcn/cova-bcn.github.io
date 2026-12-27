# Cova Ràdio · web

Web estàtica de la ràdio 24 h. Es pot penjar tal qual a GitHub i publicar amb GitHub Pages o Cloudflare Pages.

## Fitxers

- `index.html`: la web pública. Reproductor a dalt, i a sota què sona, playing next, graella del dia, compte enrere i col·lectius.
- `aleatori.html`: el reproductor aleatori de YouTube amb els píxels (el que ja teníeu), amb un botó per tornar a la ràdio.
- `equipo.html`: la pàgina Qui som (la que ja teníeu), enllaçada des del menú de la pàgina principal.
- `admin.html`: botó d'àrea d'administradors. Porta al panell del servidor, que és on es demana la contrasenya.
- `config.js`: adreces que cal omplir (Owncast, panell, Instagram, YouTube).
- `data.json`: exemple del format. El servidor el substitueix cada vegada que canvia el set.

## Què falta per activar-la

1. L'adreça pública d'Owncast (HTTPS) a `config.js` → `owncast`.
2. L'adreça del panell a `config.js` → `panel`.
3. L'enllaç d'Instagram de la Cova (el de YouTube ja hi és).
4. Que el servidor publiqui `data.json` (o canviar `data` a `config.js` per l'adreça on el publiqui).

## Notes

- La reproducció automàtica: els navegadors només deixen començar sol un vídeo si està silenciat. L'espectador haurà de clicar per activar el so.
- Si `data.json` falla o fa més de 30 minuts que no s'actualitza, la web no s'inventa què sona: diu que la informació no està disponible.
- La contrasenya mai va dins d'aquesta web, perquè tothom pot llegir el codi d'una web estàtica. La comprova el panell del servidor.
