// Tras `ng build`, crea dist/.../browser/index.html: la página raíz del sitio
// cuando se publica como estático (Cloudflare). Redirige al idioma del navegador,
// igual que hace el servidor SSR de Angular con Accept-Language.
import { writeFileSync, existsSync } from 'node:fs';

const browserDir = 'dist/ArmySpain_Frontend/browser';
if (!existsSync(`${browserDir}/es-ES`)) {
  console.error(`postbuild: no existe ${browserDir}/es-ES. ¿Ha fallado ng build?`);
  process.exit(1);
}

const html = `<!doctype html>
<html lang="es-ES">
<head>
  <meta charset="utf-8">
  <title>ARMY España</title>
  <meta name="robots" content="noindex">
  <script>
    // Gana el primer idioma del navegador que sea inglés o español; si no hay ninguno, español.
    var langs = navigator.languages || [navigator.language || ''];
    var target = '/es-ES/';
    for (var i = 0; i < langs.length; i++) {
      if (/^en\\b/i.test(langs[i])) { target = '/en-GB/'; break; }
      if (/^es\\b/i.test(langs[i])) { break; }
    }
    location.replace(target);
  </script>
  <noscript><meta http-equiv="refresh" content="0; url=/es-ES/"></noscript>
  <link rel="alternate" hreflang="es-ES" href="/es-ES/">
  <link rel="alternate" hreflang="en-GB" href="/en-GB/">
</head>
<body>
  <p><a href="/es-ES/">Español</a> · <a href="/en-GB/">English</a></p>
</body>
</html>
`;

writeFileSync(`${browserDir}/index.html`, html);
console.log(`postbuild: creado ${browserDir}/index.html`);
