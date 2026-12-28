# Plan de diseño v3 — Portafolio López Rengifo

## Por qué la v2 se vio antigua (rechazo del usuario, 2026-12-28)
Serif liviana con cursiva dorada, fondo crema «papel», filete dorado desplazado alrededor de la foto, píldoras con borde, índices «01 —». Es el recurso «revista académica» de 2018-2021, y varias de esas piezas están en `rechazos.md` (marcos, píldoras de borde).

## Base (todo lo demás son injertos)
Base: **monochrome-display-studio** (paquete medido de la skill: letra condensada gigante en mayúsculas, rejillas de líneas finas, casi sin sombras, un solo gesto de scroll) adaptada a la **paleta clara y viva del logo** (regla Percy v2: la paleta sale de la marca, no de la referencia).
Injerto 1: **monumental-caps-hero** → nombre gigante detrás del retrato, fotos grandes sin tinte.
Injerto 2: **webflow-motion-effects** → revelado al desplazarse, marquesina.
Referencias vistas en vivo antes: annie-keeney (retrato a sangre), pioneer-portfolio (palabra enorme condensada, índices), scholrr (campo de color pleno). La búsqueda automática de Webflow devolvió 0 candidatos hoy; no se pudo ampliar.

## Tokens
- Verde UNCP plano y dominante: #0d8062 (el #0f8a6a medido, un 5 % más hondo para que el texto blanco pase 4,5:1). Tinta #09130f. Hueso #f2f3ee. Dorado #e8a317 (marquesina, subrayados, años). Naranja #e2622b (Licenciatura, años de libros).
- Letras: Archivo (variable, ancho 62–125, para titulares en mayúsculas condensadas), Inter Tight (texto), JetBrains Mono (etiquetas). Sin serif.
- Un solo easing `cubic-bezier(.22,.8,.24,1)`, una sola gutter `--g`, un solo revelado `[data-r]`.

## Gesto firmado (uno solo)
Portada: «LÓPEZ» y «RENGIFO» gigantes detrás del retrato recortado; al desplazarse se separan hacia los lados y dejan ver el retrato completo. Con movimiento reducido: quietos.

## Estructura
1. Cabecera mínima fija (nombre + enlaces en mono + barra de progreso dorada de la página).
2. Portada verde plena: nombre gigante, retrato, frase, 2 botones, cifras en rejilla de líneas finas.
3. Marquesina dorada con los temas de trabajo.
4. Campus: franja a sangre con las 3 fotos reales de la UNCP (sin tinte), créditos debajo.
5. Biblioteca (hueso): título gigante, filtros como texto subrayado, estante de libros.
6. Proyectos: filas con el periodo en letra gigante; al pasar el cursor la fila se inunda de verde.
7. Tesis: tabla ligera, grado con cuadrito de color.
8. Trayectoria (tinta): años grandes en dorado, temas como texto corrido, logos en fichas blancas.
9. Formación y libros: numerales grandes.
10. Pie gigante: «LÓPEZ RENGIFO» a todo el ancho en verde sobre tinta.

## Se omite a propósito
Serif, cursivas, píldoras de borde, marcos, filetes desplazados, degradados, sombras de tarjeta, fondo crema, tinte sobre fotos.

## Conservado
Todo el JS original (biblioteca, lector de libros, tesis, trayectoria, edición), los datos y las fotos con sus créditos de Wikimedia.
