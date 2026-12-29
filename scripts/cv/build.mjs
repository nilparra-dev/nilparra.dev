/**
 * Builds the three CV PDFs in `public/cv/` from the texts below.
 * Needs a local Chrome: `node scripts/cv/build.mjs` (CHROME_PATH overrides it).
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const data = (path, type) => `data:${type};base64,${readFileSync(path).toString('base64')}`;
const font = (name) => data(join(here, `${name}.woff2`), 'font/woff2');

const LINKS = {
  opencyber: ['opencyber.tech', 'https://opencyber.tech/'],
  antevue: ['nilparra.dev/#projects/antevue', 'https://nilparra.dev/#projects/antevue'],
  site: ['github.com/nilparra-dev/nilparra.dev', 'https://github.com/nilparra-dev/nilparra.dev'],
  wooster: ['github.com/nilparra-dev/wooster', 'https://github.com/nilparra-dev/wooster'],
};

/** The texts go into the page as HTML, so an ampersand is written `&amp;`. */
const CVS = {
  es: {
    tagline: 'Ciberseguridad · Administración de sistemas · Linux',
    place: 'Blanes (Girona)',
    headings: ['Perfil', 'Experiencia', 'Formación', 'Proyectos personales', 'Conocimientos'],
    profile:
      'Hago prácticas de ciberseguridad y automatización en SERHS mientras curso segundo de ASIX. Me gusta entender cómo funcionan las cosas y encontrar el origen de los problemas. En mis proyectos personales administro un servidor Linux, automatizo tareas y desarrollo herramientas de código abierto.',
    jobs: [
      ['SERHS', 'Pineda de Mar', 'Becario en ciberseguridad y automatización', 'nov. 2026 – actualidad', [
        'Desarrollo de herramientas internas e integración con otras plataformas.',
        'Automatización de tareas con scripts.',
        'Monitorización de equipos y gestión de parches.',
        'Análisis de datos con Power BI.',
      ]],
      ['iDiomund, SL', 'Blanes', 'Técnico en prácticas', 'oct. 2024 – mar. 2025', [
        'Montaje, configuración y reparación de equipos.',
        'Gestión de pedidos y catálogo en el ERP Odoo.',
      ]],
    ],
    studies: [
      ['CFGS Administración de Sistemas Informáticos en Red (ASIX)', '2025 – 2027', 'Segundo curso, en curso'],
      ['CFGM Sistemas Microinformáticos y Redes (SMX)', '2023 – 2025', 'Completado'],
    ],
    projects: [
      ['OpenCyber', 'opencyber', 'Agente de terminal de código abierto para auditar webs y API con autorización. Es un fork de opencode que añade el archivo de pruebas, la revisión de hallazgos y los informes.'],
      ['Antevue', 'antevue', 'Proyecto personal que recoge datos de fútbol cada jornada en mi propio servidor Linux: Docker, PostgreSQL, tareas programadas con systemd y Airflow, y monitorización con Grafana.'],
      ['nilparra.dev', 'site', 'Mi web personal: un escritorio de Windows 95 en el navegador, hecho con React y TypeScript.'],
      ['Wooster', 'wooster', 'Herramienta de línea de comandos de código abierto en TypeScript que localiza VODs de Twitch, también ocultos, y devuelve una URL M3U8 reproducible. Publicada en npm.'],
    ],
    skills: [
      ['Sistemas', 'Linux (Debian, Ubuntu), Windows Server, systemd, Bash, PowerShell'],
      ['Redes', 'Cisco, Nginx, Apache'],
      ['Seguridad', 'pfSense, Wireshark, seguridad de aplicaciones web, Content-Security-Policy'],
      ['Infraestructura', 'Docker, Proxmox VE, VirtualBox, Ansible'],
      ['Automatización', 'GitHub Actions, Apache Airflow, Grafana, Git'],
      ['Bases de datos', 'PostgreSQL, MySQL, MariaDB'],
      ['Código', 'Python, TypeScript, React, FastAPI, Node.js, PHP; pytest, Vitest, Playwright'],
      ['Idiomas', 'Castellano: nativo · Catalán: nativo · Inglés: avanzado, en torno a un C1 (sin certificar)'],
    ],
    updated: 'Actualizado: diciembre de 2026',
  },
  ca: {
    tagline: 'Ciberseguretat · Administració de sistemes · Linux',
    place: 'Blanes (Girona)',
    headings: ['Perfil', 'Experiència', 'Formació', 'Projectes personals', 'Coneixements'],
    profile:
      'Faig pràctiques de ciberseguretat i automatització a SERHS mentre curso segon d’ASIX. M’agrada entendre com funcionen les coses i trobar l’origen dels problemes. En els meus projectes personals administro un servidor Linux, automatitzo tasques i desenvolupo eines de codi obert.',
    jobs: [
      ['SERHS', 'Pineda de Mar', 'Becari en ciberseguretat i automatització', 'nov. 2026 – actualitat', [
        'Desenvolupament d’eines internes i integració amb altres plataformes.',
        'Automatització de tasques amb scripts.',
        'Monitoratge d’equips i gestió de pedaços.',
        'Anàlisi de dades amb Power BI.',
      ]],
      ['iDiomund, SL', 'Blanes', 'Tècnic en pràctiques', 'oct. 2024 – març 2025', [
        'Muntatge, configuració i reparació d’equips.',
        'Gestió de comandes i catàleg a l’ERP Odoo.',
      ]],
    ],
    studies: [
      ['CFGS Administració de Sistemes Informàtics en Xarxa (ASIX)', '2025 – 2027', 'Segon curs, en curs'],
      ['CFGM Sistemes Microinformàtics i Xarxes (SMX)', '2023 – 2025', 'Completat'],
    ],
    projects: [
      ['OpenCyber', 'opencyber', 'Agent de terminal de codi obert per auditar webs i API amb autorització. És un fork d’opencode que hi afegeix l’arxiu de proves, la revisió de troballes i els informes.'],
      ['Antevue', 'antevue', 'Projecte personal que recull dades de futbol cada jornada al meu propi servidor Linux: Docker, PostgreSQL, tasques programades amb systemd i Airflow, i monitoratge amb Grafana.'],
      ['nilparra.dev', 'site', 'La meva web personal: un escriptori de Windows 95 al navegador, fet amb React i TypeScript.'],
      ['Wooster', 'wooster', 'Eina de línia d’ordres de codi obert en TypeScript que localitza VODs de Twitch, també els ocults, i retorna una URL M3U8 reproduïble. Publicada a npm.'],
    ],
    skills: [
      ['Sistemes', 'Linux (Debian, Ubuntu), Windows Server, systemd, Bash, PowerShell'],
      ['Xarxes', 'Cisco, Nginx, Apache'],
      ['Seguretat', 'pfSense, Wireshark, seguretat d’aplicacions web, Content-Security-Policy'],
      ['Infraestructura', 'Docker, Proxmox VE, VirtualBox, Ansible'],
      ['Automatització', 'GitHub Actions, Apache Airflow, Grafana, Git'],
      ['Bases de dades', 'PostgreSQL, MySQL, MariaDB'],
      ['Codi', 'Python, TypeScript, React, FastAPI, Node.js, PHP; pytest, Vitest, Playwright'],
      ['Idiomes', 'Castellà: nadiu · Català: nadiu · Anglès: avançat, al voltant d’un C1 (sense certificar)'],
    ],
    updated: 'Actualitzat: desembre del 2026',
  },
  en: {
    tagline: 'Cybersecurity · Systems administration · Linux',
    place: 'Blanes (Girona), Spain',
    headings: ['Profile', 'Experience', 'Education', 'Personal projects', 'Skills'],
    profile:
      'Cybersecurity and automation intern at SERHS and second-year ASIX student. I like understanding how systems work and tracing problems to their source. In my own projects, I manage a Linux server, automate tasks and develop open source tools.',
    jobs: [
      ['SERHS', 'Pineda de Mar', 'Cybersecurity &amp; Automation Intern', 'Nov 2026 – present', [
        'Internal tool development and integration with other platforms.',
        'Task automation with scripts.',
        'Endpoint monitoring and patch management.',
        'Data analysis with Power BI.',
      ]],
      ['iDiomund, SL', 'Blanes', 'Technician, work placement', 'Oct 2024 – Mar 2025', [
        'Computer assembly, configuration and repair.',
        'Order and catalogue management in the Odoo ERP.',
      ]],
    ],
    studies: [
      ['Higher vocational diploma in Networked Computer Systems Administration (ASIX)', '2025 – 2027', 'Second year, in progress'],
      ['Intermediate vocational diploma in Microcomputer Systems and Networks (SMX)', '2023 – 2025', 'Completed'],
    ],
    projects: [
      ['OpenCyber', 'opencyber', 'Open source terminal agent for authorized web and API security testing. A fork of opencode that adds an evidence archive, findings review and reports.'],
      ['Antevue', 'antevue', 'Side project that collects football data every matchday on my own Linux server: Docker, PostgreSQL, jobs scheduled with systemd and Airflow, and Grafana for monitoring.'],
      ['nilparra.dev', 'site', 'My personal site: a Windows 95 desktop that runs in the browser, built with React and TypeScript.'],
      ['Wooster', 'wooster', 'Open source command-line tool in TypeScript that finds Twitch VODs, hidden ones included, and returns a playable M3U8 URL. Published on npm.'],
    ],
    skills: [
      ['Systems', 'Linux (Debian, Ubuntu), Windows Server, systemd, Bash, PowerShell'],
      ['Networking', 'Cisco, Nginx, Apache'],
      ['Security', 'pfSense, Wireshark, web application security, Content-Security-Policy'],
      ['Infrastructure', 'Docker, Proxmox VE, VirtualBox, Ansible'],
      ['Automation', 'GitHub Actions, Apache Airflow, Grafana, Git'],
      ['Databases', 'PostgreSQL, MySQL, MariaDB'],
      ['Code', 'Python, TypeScript, React, FastAPI, Node.js, PHP; pytest, Vitest, Playwright'],
      ['Languages', 'Spanish: native · Catalan: native · English: advanced, around C1 (not certified)'],
    ],
    updated: 'Updated December 2026',
  },
};

const CSS = `
@font-face { font-family: CvSerif; src: url(${font('source-serif-4-latin-wght-normal')}); font-weight: 200 900; }
@font-face { font-family: CvSerif; src: url(${font('source-serif-4-latin-wght-italic')}); font-weight: 200 900; font-style: italic; }
@font-face { font-family: CvSans; src: url(${font('source-sans-3-latin-wght-normal')}); font-weight: 200 900; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 210mm; padding: 32pt 54pt 0; font: 9.6pt/12.7pt CvSerif; color: #1c1d1f; }
a { color: #1d4e63; text-decoration: none; }
header { position: relative; }
header img { position: absolute; right: 0; top: 2pt; width: 64pt; height: 64pt; border-radius: 3pt; }
h1 { font-size: 24pt; line-height: 28pt; font-weight: 600; }
.tagline { font-size: 11pt; line-height: 15pt; font-style: italic; color: #5d6166; margin-bottom: 4pt; }
.contact, .meta, .status { font-family: CvSans; font-size: 8.8pt; color: #5d6166; }
.contact i { color: #c9ccd1; font-style: normal; padding: 0 5pt; }
h2 { font: 500 8.6pt/11pt CvSans; letter-spacing: .14em; text-transform: uppercase; color: #1d4e63; border-bottom: .75pt solid #c9ccd1; padding-bottom: 3pt; margin: 10.5pt 0 5.5pt; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
.row em { font-size: 9.6pt; }
.item + .item { margin-top: 5pt; }
ul { list-style: none; }
li { padding-left: 13pt; position: relative; }
li::before { content: '–'; position: absolute; left: 2pt; color: #5d6166; }
dl { display: grid; grid-template-columns: 90pt 1fr; row-gap: 1.6pt; }
dt { font-weight: 600; }
footer { text-align: right; font: 8pt/10pt CvSans; color: #5d6166; margin-top: 7pt; }
`;

const row = (left, right) => `<div class="row">${left}<span class="meta">${right}</span></div>`;

function html(lang, cv) {
  const [profile, experience, education, projects, skills] = cv.headings;
  const dot = '<i>·</i>';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Nil Parra Luna, CV</title><style>${CSS}</style></head><body>
<header><img alt="" src="${data(join(root, 'public/profile/nil-parra.jpg'), 'image/jpeg')}">
<h1>Nil Parra Luna</h1><p class="tagline">${cv.tagline}</p>
<p class="contact">${cv.place}${dot}<a href="mailto:nil@nilparra.dev">nil@nilparra.dev</a>${dot}<a href="https://nilparra.dev/">nilparra.dev</a></p>
<p class="contact"><a href="https://github.com/nilparra-dev">github.com/nilparra-dev</a>${dot}<a href="https://www.linkedin.com/in/nilparra1">linkedin.com/in/nilparra1</a></p></header>
<h2>${profile}</h2><p>${cv.profile}</p>
<h2>${experience}</h2>${cv.jobs
    .map(([company, place, role, period, tasks]) =>
      `<div class="item">${row(`<strong>${company}</strong>`, place)}${row(`<em>${role}</em>`, period)}<ul>${tasks.map((task) => `<li>${task}</li>`).join('')}</ul></div>`)
    .join('')}
<h2>${education}</h2>${row('<strong>Institut Sa Palomera</strong>', 'Blanes')}${cv.studies
    .map(([title, period, status]) => `${row(`<em>${title}</em>`, period)}<p class="status">${status}</p>`)
    .join('')}
<h2>${projects}</h2>${cv.projects
    .map(([name, link, text]) => `<div class="item">${row(`<strong>${name}</strong>`, `<a href="${LINKS[link][1]}">${LINKS[link][0]}</a>`)}<p>${text}</p></div>`)
    .join('')}
<h2>${skills}</h2><dl>${cv.skills.map(([name, text]) => `<dt>${name}</dt><dd>${text}</dd>`).join('')}</dl>
<footer>${cv.updated}</footer></body></html>`;
}

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
try {
  for (const [lang, cv] of Object.entries(CVS)) {
    const page = await browser.newPage();
    await page.setContent(html(lang, cv));
    await page.evaluate(() => document.fonts.ready);
    // The CV is a one-page document: fail instead of publishing a second page.
    const height = await page.evaluate(() => document.body.getBoundingClientRect().height);
    if (height > 1122) throw new Error(`${lang}: the CV is ${Math.round(height)}px tall and one page holds 1122px`);
    await page.pdf({ path: join(root, `public/cv/nil-parra-cv-${lang}.pdf`), preferCSSPageSize: true, printBackground: true });
    console.log(`${lang}: ${Math.round(height)}px of 1122px`);
  }
} finally {
  await browser.close();
}
