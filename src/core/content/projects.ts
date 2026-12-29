/**
 * Projects shown in the portfolio window.
 *
 * Every string is localized; `logo` and the screenshots are paths inside
 * `public/` (for example `portfolio/my-app-1.png`) or files imported from the
 * virtual disk later on. `repo` states whether the code is public, closed or
 * absent, and `demoUrl` stays null when there is no public demo to link.
 */
import type { TechnologyId } from './technologies';
import type { Localized } from './types';

export interface ProjectScreenshot {
  /** Path inside `public/` of the image shown in the page. */
  src: string;
  /** Twice the resolution of `src`, for sharp screens and the image viewer. */
  full?: string;
  alt: Localized<string>;
}

/** Another place where the project is published, such as a package registry. */
export interface ProjectLink {
  id: string;
  /** Name of the site; brand names are not translated. */
  label: string;
  url: string;
}

/** How the source code of a project is published. */
export type ProjectRepo =
  | { kind: 'public'; url: string }
  /** Closed on purpose: the card states it instead of linking anywhere. */
  | { kind: 'closed'; note: Localized<string> }
  /** No public repository and no closed-source statement. */
  | { kind: 'none' };

export interface ProjectContent {
  id: string;
  slug: string;
  title: Localized<string>;
  summary: Localized<string>;
  /** Short claims shown above the technologies; the long text lives in `description`. */
  highlights: Localized<string[]>;
  /** Paragraphs shown behind the technical details disclosure; the long text. */
  description: Localized<string[]>;
  /** Path inside `public/` for the project mark shown in the list and the card. */
  logo: string;
  technologies: TechnologyId[];
  repo: ProjectRepo;
  /** Extra places to see the project, shown as "See on <label>" buttons. */
  links: ProjectLink[];
  demoUrl: string | null;
  screenshots: ProjectScreenshot[];
  year: string | null;
  /**
   * `placeholder` entries are shown with a visible "placeholder" badge so a
   * visitor never reads them as real work.
   */
  status: 'published' | 'placeholder';
}

export const PROJECTS: ProjectContent[] = [
  {
    id: 'opencyber',
    slug: 'opencyber',
    title: {
      es: 'OpenCyber',
      ca: 'OpenCyber',
      en: 'OpenCyber',
    },
    summary: {
      es: 'Agente de terminal de código abierto para auditar webs y API con autorización. Prueba una hipótesis cada vez y entrega un informe con las pruebas de cada fallo. Es un fork de opencode.',
      ca: 'Agent de terminal de codi obert per auditar webs i API amb autorització. Prova una hipòtesi cada vegada i lliura un informe amb les proves de cada error. És un fork d’opencode.',
      en: 'Open source terminal agent for authorized web and API security testing. It tests one hypothesis at a time and writes a report with the evidence for each finding. It is a fork of opencode.',
    },
    highlights: {
      es: [
        'Guarda cada petición y su respuesta, y las enlaza con el fallo que demuestran',
        'Un segundo agente revisa los hallazgos antes de darlos por confirmados',
        'Exporta el informe con los pasos para reproducir cada fallo y cómo corregirlo',
        'Modo assessment, que limita las pruebas a los objetivos autorizados',
        'Binarios para Linux y Windows, sin necesidad de instalar Kali ni Docker',
      ],
      ca: [
        'Desa cada petició i la seva resposta, i les enllaça amb l’error que demostren',
        'Un segon agent revisa les troballes abans de donar-les per confirmades',
        'Exporta l’informe amb els passos per reproduir cada error i com corregir-lo',
        'Mode assessment, que limita les proves als objectius autoritzats',
        'Binaris per a Linux i Windows, sense haver d’instal·lar Kali ni Docker',
      ],
      en: [
        'Stores each request with its response and links them to the finding they prove',
        'A second agent reviews findings before they are confirmed',
        'Exports a report with the steps to reproduce each finding and how to fix it',
        'Assessment mode, which limits testing to the authorized targets',
        'Binaries for Linux and Windows, with no need to install Kali or Docker',
      ],
    },
    description: {
      es: [
        'OpenCyber es un agente de terminal para pruebas de seguridad en webs y API propias o con permiso por escrito. Se le indica el objetivo, estudia la aplicación, prueba una hipótesis cada vez y redacta el informe.',
        'Parte de opencode, que aporta el agente, la interfaz de terminal y la conexión con los modelos. Sobre esa base añadí el registro del alcance, el archivo de pruebas en SQLite, las herramientas de auditoría, la revisión de hallazgos y la exportación de informes. El fork sigue las versiones de opencode.',
        'Por defecto arranca en modo libre, sin restricciones de alcance ni de permisos. El modo assessment las activa y pide aprobación antes de las pruebas intrusivas. Las tareas con Kali son opcionales y se ejecutan en contenedores Docker.',
      ],
      ca: [
        'OpenCyber és un agent de terminal per a proves de seguretat en webs i API pròpies o amb permís per escrit. Se li indica l’objectiu, estudia l’aplicació, prova una hipòtesi cada vegada i redacta l’informe.',
        'Parteix d’opencode, que aporta l’agent, la interfície de terminal i la connexió amb els models. Sobre aquesta base hi vaig afegir el registre de l’abast, l’arxiu de proves en SQLite, les eines d’auditoria, la revisió de troballes i l’exportació d’informes. El fork segueix les versions d’opencode.',
        'Per defecte arrenca en mode lliure, sense restriccions d’abast ni de permisos. El mode assessment les activa i demana aprovació abans de les proves intrusives. Les tasques amb Kali són opcionals i s’executen en contenidors Docker.',
      ],
      en: [
        'OpenCyber is a terminal agent for security testing of web apps and APIs you own or have written permission to test. Give it a target and it maps the application, tests one hypothesis at a time and writes the report.',
        'It is built on opencode, which provides the agent, the terminal interface and the connection to the models. On top of that I added scope records, an evidence archive in SQLite, assessment tools, findings review and report export. The fork follows opencode releases.',
        'It starts in free mode by default, with no scope or permission limits. Assessment mode turns them on and asks for approval before intrusive tests. Kali jobs are optional and run in Docker containers.',
      ],
    },
    logo: 'portfolio/opencyber.svg',
    technologies: ['typescript', 'bun', 'sqlite', 'docker', 'githubActions'],
    repo: { kind: 'public', url: 'https://github.com/nilparra-dev/opencyber' },
    links: [
      { id: 'web', label: 'opencyber.tech', url: 'https://opencyber.tech' },
    ],
    demoUrl: null,
    screenshots: [
      {
        src: 'portfolio/opencyber-audit.png',
        full: 'portfolio/opencyber-audit@2x.png',
        alt: {
          es: 'Terminal de OpenCyber con un fallo confirmado: un usuario puede leer las facturas de otro',
          ca: 'Terminal d’OpenCyber amb un error confirmat: un usuari pot llegir les factures d’un altre',
          en: 'OpenCyber terminal with a confirmed finding: one user can read another user’s invoices',
        },
      },
      {
        src: 'portfolio/opencyber-report.png',
        full: 'portfolio/opencyber-report@2x.png',
        alt: {
          es: 'Página de un informe de ejemplo con la gravedad, el impacto y la solución de un fallo',
          ca: 'Pàgina d’un informe d’exemple amb la gravetat, l’impacte i la solució d’un error',
          en: 'Page of a sample report with the severity, impact and fix for a finding',
        },
      },
    ],
    year: '2026',
    status: 'published',
  },
  {
    id: 'antevue',
    slug: 'antevue',
    title: {
      es: 'Antevue',
      ca: 'Antevue',
      en: 'Antevue',
    },
    summary: {
      es: 'Proyecto de investigación sobre cómo predecir mejor los partidos de fútbol con machine learning y datos profesionales de eventos y tracking. Desplegado en un servidor Linux con Docker, PostgreSQL y Airflow.',
      ca: 'Projecte de recerca sobre com predir millor els partits de futbol amb machine learning i dades professionals d’esdeveniments i tracking. Desplegat en un servidor Linux amb Docker, PostgreSQL i Airflow.',
      en: 'Research project on forecasting football matches better with machine learning and professional event and tracking data. Deployed on a Linux server with Docker, PostgreSQL and Airflow.',
    },
    highlights: {
      es: [
        'Servidor Linux con Docker y PostgreSQL, y cada jornada automatizada con Airflow y systemd',
        'Datos profesionales de proveedores comerciales, los mismos que usan los clubes: eventos, tracking de jugadores, alineaciones y xG',
        'Pipeline de datos idempotente, con cada respuesta guardada en bruto y reconciliada hasta que el proveedor deja de corregirla',
        'Variables por temporada validadas en el tiempo para evitar fugas de información',
        'Modelos Dixon-Coles y LightGBM ajustados con Optuna, con calibración y backtest',
      ],
      ca: [
        'Servidor Linux amb Docker i PostgreSQL, i cada jornada automatitzada amb Airflow i systemd',
        'Dades professionals de proveïdors comercials, les mateixes que fan servir els clubs: esdeveniments, tracking de jugadors, alineacions i xG',
        'Pipeline de dades idempotent, amb cada resposta desada en brut i reconciliada fins que el proveïdor deixa de corregir-la',
        'Variables per temporada validades en el temps per evitar fuites d’informació',
        'Models Dixon-Coles i LightGBM ajustats amb Optuna, amb calibratge i backtest',
      ],
      en: [
        'Linux server with Docker and PostgreSQL, and every matchday automated with Airflow and systemd',
        'Professional data from commercial providers, the same kind clubs use: events, player tracking, lineups and xG',
        'Idempotent data pipeline: every response is stored raw and reconciled until the provider stops correcting it',
        'Per-season features validated point in time to avoid information leaks',
        'Dixon-Coles and LightGBM models tuned with Optuna, with calibration and backtesting',
      ],
    },
    description: {
      es: [
        'Antevue es un proyecto de investigación sobre cómo predecir mejor los partidos de fútbol con aprendizaje automático, y sobre qué información del juego mejora de verdad una previsión. No es solo un modelo: es un sistema completo que se despliega, se automatiza y se mantiene en un servidor Linux.',
        'El servidor ejecuta los servicios en contenedores Docker con PostgreSQL como base de datos. Airflow y un servicio systemd lanzan el ciclo de cada jornada sin intervención manual, Grafana se encarga de la monitorización y las pruebas con pytest se ejecutan en GitHub Actions. Un panel interno en React y FastAPI muestra cada previsión, que queda guardada en un registro inmutable: el rendimiento siempre se mide con previsiones hechas antes del partido.',
        'Trabaja con datos profesionales de proveedores comerciales: los eventos de cada jugada, el tracking de jugadores y balón, las alineaciones y el xG (goles esperados). Cada respuesta se guarda en bruto con su hash, la ingesta es idempotente y un ciclo de reconciliación vuelve a pedir los partidos hasta que el proveedor deja de corregirlos. Las variables se validan en el tiempo para que el modelo nunca aprenda de información que aún no existía antes del partido, y el entrenamiento se bloquea si no pasan esas comprobaciones.',
        'Los goles se modelan con Dixon-Coles, un modelo estadístico basado en la distribución de Poisson, y los córners, las tarjetas y las estadísticas de jugadores con LightGBM ajustado con Optuna. Cada modelo pasa calibración y backtest antes de llegar a producción. El proyecto sigue en desarrollo activo: el sistema ya funciona cada jornada mientras se comparan modelos y conjuntos de variables.',
      ],
      ca: [
        'Antevue és un projecte de recerca sobre com predir millor els partits de futbol amb aprenentatge automàtic, i sobre quina informació del joc millora de veritat una previsió. No és només un model: és un sistema complet que es desplega, s’automatitza i es manté en un servidor Linux.',
        'El servidor executa els serveis en contenidors Docker amb PostgreSQL com a base de dades. Airflow i un servei systemd llancen el cicle de cada jornada sense intervenció manual, Grafana s’encarrega de la monitorització i les proves amb pytest s’executen a GitHub Actions. Un panell intern en React i FastAPI mostra cada previsió, que queda desada en un registre immutable: el rendiment sempre es mesura amb previsions fetes abans del partit.',
        'Treballa amb dades professionals de proveïdors comercials: els esdeveniments de cada jugada, el tracking de jugadors i pilota, les alineacions i l’xG (gols esperats). Cada resposta es desa en brut amb el seu hash, la ingesta és idempotent i un cicle de reconciliació torna a demanar els partits fins que el proveïdor deixa de corregir-los. Les variables es validen en el temps perquè el model no aprengui mai d’informació que encara no existia abans del partit, i l’entrenament es bloqueja si no passen aquestes comprovacions.',
        'Els gols es modelen amb Dixon-Coles, un model estadístic basat en la distribució de Poisson, i els còrners, les targetes i les estadístiques de jugadors amb LightGBM ajustat amb Optuna. Cada model passa calibratge i backtest abans d’arribar a producció. El projecte continua en desenvolupament actiu: el sistema ja funciona cada jornada mentre es comparen models i conjunts de variables.',
      ],
      en: [
        'Antevue is a research project on how to forecast football matches better with machine learning, and on which information about the game really improves a forecast. It is more than a model: it is a complete system that is deployed, automated and maintained on a Linux server.',
        'The server runs the services in Docker containers with PostgreSQL as the database. Airflow and a systemd service launch the matchday cycle without manual steps, Grafana handles monitoring and the pytest suite runs on GitHub Actions. An internal React and FastAPI panel shows every forecast, which lands in an immutable ledger: performance is always measured on forecasts made before kick-off.',
        'It works with professional data from commercial providers: event data for every action, tracking of the players and the ball, lineups and xG (expected goals). Every response is stored raw with its hash, ingestion is idempotent and a reconciliation loop re-fetches matches until the provider stops correcting them. Features are validated point in time so the model never learns from information that did not exist yet before the match, and training stays blocked until they pass those checks.',
        'Goals are modelled with Dixon-Coles, a statistical model based on the Poisson distribution, and corners, cards and player statistics with LightGBM tuned by Optuna. Every model goes through calibration and backtesting before it reaches production. The project is under active development: the system already runs every matchday while models and feature sets are still being compared.',
      ],
    },
    logo: 'portfolio/antevue.svg',
    technologies: [
      'python',
      'lightgbm',
      'optuna',
      'fastapi',
      'postgresql',
      'airflow',
      'react',
      'typescript',
      'docker',
      'grafana',
      'pytest',
      'githubActions',
    ],
    repo: {
      kind: 'closed',
      note: {
        es: 'El repositorio y los datos son privados. Puedo explicar la arquitectura o hacer una demostración.',
        ca: 'El repositori i les dades són privats. Puc explicar l’arquitectura o fer una demostració.',
        en: 'The repository and the data are private. I can walk through the architecture or give a demo.',
      },
    },
    links: [],
    demoUrl: null,
    screenshots: [
      {
        src: 'portfolio/antevue-kickoff.png',
        full: 'portfolio/antevue-kickoff@2x.png',
        alt: {
          es: 'Ciclo de una previsión partido por el pitido inicial: lo que se calcula antes del partido y lo que se hace después del final',
          ca: 'Cicle d’una previsió partit pel xiulet inicial: el que es calcula abans del partit i el que es fa després del final',
          en: 'Forecast cycle split at kick-off: what is computed before the match and what happens after full time',
        },
      },
      {
        src: 'portfolio/antevue-architecture.png',
        full: 'portfolio/antevue-architecture@2x.png',
        alt: {
          es: 'Arquitectura de Antevue: de los datos del partido a la previsión, con la puerta de entrenamiento y la infraestructura que la mantiene',
          ca: 'Arquitectura d’Antevue: de les dades del partit a la previsió, amb la porta d’entrenament i la infraestructura que la manté',
          en: 'Antevue architecture: from match data to the forecast, with the training gate and the infrastructure that keeps it running',
        },
      },
    ],
    year: '2026',
    status: 'published',
  },
  {
    id: 'tonka',
    slug: 'tonka',
    title: {
      es: 'Tonka',
      ca: 'Tonka',
      en: 'Tonka',
    },
    summary: {
      es: 'Herramienta de línea de comandos en Rust que sigue las tareas con comentarios TODO y Git, y dice qué tarea cambió cada línea de código. En versión candidata.',
      ca: 'Eina de línia d’ordres en Rust que segueix les tasques amb comentaris TODO i Git, i diu quina tasca va canviar cada línia de codi. En versió candidata.',
      en: 'Command-line tool in Rust that tracks work with TODO comments and Git, and tells you which task changed each line of code. Currently a release candidate.',
    },
    highlights: {
      es: [
        'Encuentra la tarea de una línea aunque el TODO ya no exista',
        'No necesita servidor: las tareas son archivos de una línea dentro del repositorio',
        'Detecta en cada rama las referencias a tareas que se han roto',
        'Convierte los TODO que ya existen y enseña los cambios antes de aplicarlos',
        'Se instala con npm, Homebrew, Scoop o Cargo en Windows, macOS y Linux',
      ],
      ca: [
        'Troba la tasca d’una línia encara que el TODO ja no existeixi',
        'No necessita servidor: les tasques són fitxers d’una línia dins del repositori',
        'Detecta a cada branca les referències a tasques que s’han trencat',
        'Converteix els TODO que ja existeixen i ensenya els canvis abans d’aplicar-los',
        'S’instal·la amb npm, Homebrew, Scoop o Cargo a Windows, macOS i Linux',
      ],
      en: [
        'Finds the task behind a line even after the TODO is gone',
        'Needs no server: tasks are one-line files inside the repository',
        'Catches broken task references on each branch',
        'Converts existing TODOs and shows the changes before applying them',
        'Installs with npm, Homebrew, Scoop or Cargo on Windows, macOS and Linux',
      ],
    },
    description: {
      es: [
        'Un TODO se borra al terminar el trabajo y, meses después, nadie recuerda por qué se escribió esa línea. Tonka guarda la relación entre la tarea, el código y el commit en el propio repositorio.',
        'Cada tarea abierta es un archivo en la carpeta TONKA y tiene un identificador que se escribe en el TODO y en el mensaje del commit. Al cerrarla, el archivo desaparece y Git conserva el historial. El comando why recorre ese historial y devuelve la tarea de una línea concreta.',
        'Tonka no sustituye a GitHub Issues: la conversación se queda allí y Tonka une la tarea con las líneas y los commits. Tiene licencia MIT.',
      ],
      ca: [
        'Un TODO s’esborra en acabar la feina i, mesos després, ningú recorda per què es va escriure aquella línia. Tonka desa la relació entre la tasca, el codi i el commit al mateix repositori.',
        'Cada tasca oberta és un fitxer a la carpeta TONKA i té un identificador que s’escriu al TODO i al missatge del commit. En tancar-la, el fitxer desapareix i Git en conserva l’historial. L’ordre why recorre aquest historial i retorna la tasca d’una línia concreta.',
        'Tonka no substitueix GitHub Issues: la conversa es queda allà i Tonka uneix la tasca amb les línies i els commits. Té llicència MIT.',
      ],
      en: [
        'A TODO gets deleted when the work is finished and, months later, nobody remembers why that line was written. Tonka keeps the link between the task, the code and the commit in the repository itself.',
        'Each open task is a file in the TONKA folder, with an ID that goes in the TODO and in the commit message. Closing the task deletes the file and Git keeps the history. The why command walks that history and returns the task behind a given line.',
        'Tonka does not replace GitHub Issues: the discussion stays there and Tonka ties the task to its lines and commits. It is MIT licensed.',
      ],
    },
    logo: 'portfolio/tonka.svg',
    technologies: ['rust', 'git', 'githubActions'],
    repo: { kind: 'public', url: 'https://github.com/nilparra-dev/tonka' },
    links: [
      { id: 'web', label: 'tonka.udyat.dev', url: 'https://tonka.udyat.dev' },
      { id: 'npm', label: 'npm', url: 'https://www.npmjs.com/package/@udyat/tonka' },
    ],
    demoUrl: null,
    screenshots: [
      {
        src: 'portfolio/tonka-why.png',
        alt: {
          es: 'Terminal donde tonka why muestra la tarea que cambió una línea',
          ca: 'Terminal on tonka why mostra la tasca que va canviar una línia',
          en: 'Terminal where tonka why shows the task that changed a line',
        },
      },
      {
        src: 'portfolio/tonka-plan.png',
        alt: {
          es: 'Terminal que crea una tarea y la enlaza con un TODO y un commit',
          ca: 'Terminal que crea una tasca i l’enllaça amb un TODO i un commit',
          en: 'Terminal creating a task and linking it to a TODO and a commit',
        },
      },
      {
        src: 'portfolio/tonka-done.png',
        alt: {
          es: 'Terminal que cierra la tarea al sustituir el TODO por código',
          ca: 'Terminal que tanca la tasca en substituir el TODO per codi',
          en: 'Terminal closing the task once code replaces the TODO',
        },
      },
    ],
    year: '2026',
    status: 'published',
  },
  {
    id: 'wooster',
    slug: 'wooster',
    title: {
      es: 'Wooster',
      ca: 'Wooster',
      en: 'Wooster',
    },
    summary: {
      es: 'Herramienta de línea de comandos, publicada en npm como twitch-vod-m3u8, y reproductor local para localizar, archivar y ver VODs de Twitch con el chat sincronizado.',
      ca: 'Eina de línia d’ordres, publicada a npm com a twitch-vod-m3u8, i reproductor local per localitzar, arxivar i veure VODs de Twitch amb el xat sincronitzat.',
      en: 'Command-line tool, published on npm as twitch-vod-m3u8, and local player to find, archive and watch Twitch VODs with the chat replay in sync.',
    },
    highlights: {
      es: [
        'Localiza un VOD a partir de un ID, una URL o una hora aproximada, sin descargar el vídeo',
        'Descarga reanudable en un único archivo, con tres motores de descarga',
        'Archiva la repetición del chat con puntos de control y continúa tras un corte',
        'Reproductor local en React con el chat sincronizado con el vídeo',
      ],
      ca: [
        'Localitza un VOD a partir d’un ID, una URL o una hora aproximada, sense baixar el vídeo',
        'Baixada que es pot reprendre en un únic fitxer, amb tres motors de baixada',
        'Arxiva la repetició del xat amb punts de control i continua després d’un tall',
        'Reproductor local en React amb el xat sincronitzat amb el vídeo',
      ],
      en: [
        'Finds a VOD from an ID, a URL or an approximate start time, without downloading the video',
        'Resumable download to a single file, with three download engines',
        'Archives the chat replay with checkpoints and picks up again after an interruption',
        'Local React player with the chat in sync with the video',
      ],
    },
    description: {
      es: [
        'Wooster es una herramienta de línea de comandos en TypeScript que convierte un ID de vídeo, una URL o un canal con una hora aproximada en una lista M3U8 reproducible. Cuando solo se conoce la hora aproximada, busca segundo a segundo a su alrededor.',
        'list combina el archivo público de Twitch con el historial de servicios de seguimiento y muestra también las emisiones que ya no aparecen en el canal. download guarda el vídeo en un único archivo, con reanudación, tres motores de descarga y corrección de las marcas de tiempo PTS/DTS que desajustan el reloj en VLC.',
        'chat archiva la repetición del chat con un diario de páginas y puntos de control, y watch abre un reproductor en React con hls.js que sincroniza los mensajes con el vídeo e indexa los archivos grandes en un Web Worker.',
        'Está publicado en npm como twitch-vod-m3u8, con licencia MIT, y se prueba con Vitest y Playwright en GitHub Actions.',
      ],
      ca: [
        'Wooster és una eina de línia d’ordres en TypeScript que converteix un ID de vídeo, una URL o un canal amb una hora aproximada en una llista M3U8 reproduïble. Quan només se’n coneix l’hora aproximada, busca segon a segon al voltant.',
        'list combina l’arxiu públic de Twitch amb l’historial de serveis de seguiment i mostra també les emissions que ja no apareixen al canal. download desa el vídeo en un únic fitxer, amb represa, tres motors de baixada i correcció de les marques de temps PTS/DTS que desajusten el rellotge a VLC.',
        'chat arxiva la repetició del xat amb un diari de pàgines i punts de control, i watch obre un reproductor en React amb hls.js que sincronitza els missatges amb el vídeo i indexa els fitxers grans en un Web Worker.',
        'Es publica a npm com a twitch-vod-m3u8, amb llicència MIT, i es prova amb Vitest i Playwright a GitHub Actions.',
      ],
      en: [
        'Wooster is a TypeScript command-line tool that turns a video ID, a URL or a channel plus an approximate start time into a playable M3U8 playlist. When only the approximate time is known, it searches second by second around it.',
        'list combines the public Twitch archive with tracker history and also shows broadcasts that no longer appear on the channel. download writes the video to a single file with resume support, three download engines and a fix for the PTS/DTS timestamps that throw the VLC clock off.',
        'chat archives the chat replay with a page journal and checkpoints, and watch opens a React and hls.js player that keeps messages in sync with the video and indexes large archives in a Web Worker.',
        'Published on npm as twitch-vod-m3u8 under the MIT licence, and tested with Vitest and Playwright on GitHub Actions.',
      ],
    },
    logo: 'portfolio/wooster.svg',
    technologies: [
      'typescript',
      'node',
      'react',
      'hlsjs',
      'tailwind',
      'vitest',
      'playwright',
      'githubActions',
    ],
    repo: { kind: 'public', url: 'https://github.com/nilparra-dev/wooster' },
    links: [{ id: 'npm', label: 'npm', url: 'https://www.npmjs.com/package/twitch-vod-m3u8' }],
    demoUrl: null,
    screenshots: [
      {
        src: 'portfolio/wooster-player.png',
        full: 'portfolio/wooster-player@2x.png',
        alt: {
          es: 'Reproductor local de Wooster con el vídeo en pausa y la repetición del chat sincronizada al lado',
          ca: 'Reproductor local de Wooster amb el vídeo en pausa i la repetició del xat sincronitzada al costat',
          en: 'Wooster local player with the video paused and the chat replay in sync beside it',
        },
      },
      {
        src: 'portfolio/wooster-list.png',
        full: 'portfolio/wooster-list@2x.png',
        alt: {
          es: 'Terminal con la lista de emisiones de un canal, con las ocultas marcadas por su fuente',
          ca: 'Terminal amb la llista d’emissions d’un canal, amb les ocultes marcades per la seva font',
          en: 'Terminal listing a channel’s broadcasts, with the hidden ones marked by their source',
        },
      },
      {
        src: 'portfolio/wooster-resolve.png',
        full: 'portfolio/wooster-resolve@2x.png',
        alt: {
          es: 'Terminal resolviendo un VOD oculto a una URL M3U8 reproducible',
          ca: 'Terminal resolent un VOD ocult a una URL M3U8 reproduïble',
          en: 'Terminal resolving a hidden VOD to a playable M3U8 URL',
        },
      },
      {
        src: 'portfolio/wooster-download.png',
        full: 'portfolio/wooster-download@2x.png',
        alt: {
          es: 'Terminal con una descarga interrumpida que se reanuda desde el último segmento',
          ca: 'Terminal amb una baixada interrompuda que es reprèn des de l’últim segment',
          en: 'Terminal with an interrupted download resuming from the last segment',
        },
      },
      {
        src: 'portfolio/wooster-chat.png',
        full: 'portfolio/wooster-chat@2x.png',
        alt: {
          es: 'Terminal archivando la repetición del chat y abriendo el reproductor local',
          ca: 'Terminal arxivant la repetició del xat i obrint el reproductor local',
          en: 'Terminal archiving the chat replay and opening the local player',
        },
      },
    ],
    year: '2026',
    status: 'published',
  },
];

export function findProject(slug: string): ProjectContent | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
