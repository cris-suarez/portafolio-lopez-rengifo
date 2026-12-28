// Arma index.html = diseño nuevo (src/body.html + src/styles.css) + lector, comentarios y JS originales (respaldos/antes-rediseno).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const rd = (p) => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n");
const orig = rd("respaldos/antes-rediseno/index.original.html");

const must = (cond, msg) => { if (!cond) throw new Error("build: no se encontró " + msg); };
const slice = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); must(i >= 0 && j > i, `${a} … ${b}`); return s.slice(i, j); };

const readerCss = slice(orig, "/* Lector */", "/* Proyectos */");
const form = orig.match(/<form class="uploader"[\s\S]*?<\/form>/)?.[0]; must(form, "formulario de proyectos");
const dialog = orig.match(/<dialog class="reader"[\s\S]*?<\/dialog>/)?.[0]; must(dialog, "lector");

let js = orig.slice(orig.indexOf('<script src="datos.js"></script>'), orig.lastIndexOf("</body>"));
must(js.includes("datos.js"), "script del original");

const patch = (from, to) => { must(js.includes(from), from.slice(0, 60)); js = js.replace(from, to); };
patch(`return el("article", { class: "card" },
      media,
      el("div", { class: "top" }, el("span", { class: "kind", text: p.kind || "Otro" }), el("span", { class: "yr", text: p.years || "" })),
      el("h3"`, `return el("article", { class: "proj" },
      el("span", { class: "yr", text: p.years || "" }),
      el("div", { class: "pbody" }, media,
      el("h3"`);
patch(`"Cancelar")) : null,
      null);`, `"Cancelar")) : null),
      el("span", { class: "kind", text: p.kind || "Otro" }));`);
patch(`el("div", { class: "grid" }, projects().map(projCard))`, `el("div", { class: "projects" }, projects().map(projCard))`);
patch('el("span", { class: "who", text: `${who} · ${lv}` })', 'el("span", { class: "who" }, who, el("em", { class: "lv lv-" + lv[0].toLowerCase() }, lv))');
// Se quita la foto nocturna de la UNCP (no se veía bien)
js = js.replace(/\n\s*\{ id: "08512f98eb67d34646788551bea5ae97"[^\n]*\},/, "");
must(!js.includes("08512f98eb67d34646788551bea5ae97"), "foto nocturna");

const menu = `<script>
(() => {
  const root = document.documentElement, hero = document.getElementById("inicio"), bar = document.getElementById("top");
  const b = document.getElementById("burger"), m = document.getElementById("menu");
  const set = (o) => { m.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); };
  b.addEventListener("click", () => set(!m.classList.contains("open")));
  m.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  const rm = matchMedia("(prefers-reduced-motion: reduce)");
  let tick = false;
  function upd() {
    tick = false;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    if (!rm.matches) root.style.setProperty("--s", Math.min(1, y / (hero.offsetHeight * 0.75)).toFixed(3));
    root.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : "0");
    bar.classList.toggle("solid", y > 40);
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();
  const els = document.querySelectorAll("[data-r]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));
})();
</script>`;

const css = readerCss + "\n" + rd("src/styles.css") + "\n.pager input[type=\"range\"] { border: 0; padding: 0; }\n";
const body = rd("src/body.html").replace("{{FORM}}", form).replace("{{DIALOG}}", dialog);

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Carlos Fernando López Rengifo · Docente investigador en educación matemática, UNCP</title>
<meta name="description" content="Portafolio del Dr. Carlos Fernando López Rengifo, docente investigador de la Facultad de Educación de la UNCP: artículos y libros para leer, proyectos de investigación, 38 tesis asesoradas, trayectoria y formación.">
<meta name="theme-color" content="#0d8062">
<link rel="icon" href="assets/logos/uncp-escudo-web.png" type="image/png">
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add("js")</script>
<style>
${css}
</style>
</head>
<body>
${body}
${js}
${menu}
</body>
</html>
`;
writeFileSync(join(root, "index.html"), html);
console.log("index.html listo:", html.length, "bytes");
