    const LANG_LOCALE = { es: 'es-ES', en: 'en-US', de: 'de-DE', ar: 'ar-EG' };

    const I18N = {
      es: {
        'meta.title': 'GameVault · Tu biblioteca en un solo lugar',
        'brand.tagline': 'Local Game Tracker',
        'nav.overview': 'Resumen',
        'nav.charts': 'Gráficas & Reloj 24h',
        'nav.library': 'Biblioteca & Logros',
        'nav.card': 'Tarjeta Gamer',
        'nav.import': 'Importar / Añadir',
        'mnav.overview': 'Resumen',
        'mnav.charts': 'Gráficas',
        'mnav.library': 'Biblioteca',
        'mnav.card': 'Tarjeta',
        'mnav.import': 'Importar',
        'sidebar.vault': 'Bóveda Local',
        'sidebar.back': 'Volver a Raw Proyect',
        'sidebar.add': 'Registrar juego / sesión',
        'sidebar.privacy': '100% Local · IndexedDB sin cuentas',
        'plat.gog': 'GOG / Consola',
        'plat.other': 'Otras / Indies',
        'plat.otherShort': 'Otras',
        'period.collection': 'Toda la colección',
        'tabTitle.overview': 'Resumen Global',
        'tabTitle.charts': 'Gráficas & Reloj 24h',
        'tabTitle.library': 'Biblioteca & Logros',
        'tabTitle.cardgen': 'Tarjeta Gamer PNG',
        'tabTitle.import': 'Importar / Añadir',
        'header.cardBtn': 'Tarjeta PNG',
        'search.placeholder': 'Buscar juego o género...',
        'add.title': 'Añadir juego',
        'filter.all': 'Todas',
        'status.all': 'Todos los estados',
        'status.playing': 'Jugando ahora',
        'status.completed': 'Completado',
        'status.completedPlural': 'Completados',
        'status.backlog': 'Backlog / Pendiente',
        'status.playingChart': 'Jugando',
        'status.backlogChart': 'Backlog',
        'period.all': 'Todo el historial',
        'period.12m': 'Últimos 12 meses',
        'period.6m': 'Últimos 6 meses',
        'period.30d': 'Últimos 30 días',
        'period.filtered': '{period} · {count} juegos filtrados',
        'empty.title': 'Tu biblioteca, horas y logros de todas tus tiendas, en un solo lugar',
        'empty.desc': 'Reúne juegos de <strong class="text-white">Steam</strong>, <strong class="text-white">Epic Games</strong> y <strong class="text-white">GOG</strong>. Abre cada tienda, descarga tus datos y suéltalos aquí. Todo queda en este navegador.',
        'empty.connect': 'Conectar Steam, Epic o GOG',
        'empty.add': 'Registrar un juego',
        'kpi.total': 'total',
        'kpi.minutes': '{count} minutos jugados',
        'kpi.games': 'juegos en colección',
        'kpi.achOf': 'de {count} logros totales',
        'kpi.completed': 'juegos completados',
        'overview.platTitle': 'Horas por Tienda / Plataforma',
        'overview.platSub': 'Peso real de cada plataforma en tu tiempo de juego',
        'overview.genreTitle': 'Géneros Dominantes',
        'overview.genrePrompt': 'Analizando tus géneros más jugados',
        'overview.genreHighlight': 'Tu género más jugado es <span class="text-[#E11D48] font-bold">{genre}</span> ({pct}% del tiempo)',
        'overview.genreEmpty': 'Sin horas registradas en este filtro.',
        'overview.topGames': 'Top Juegos por Horas',
        'overview.topGamesSub': 'Toca un juego para editar horas, logros o estado',
        'overview.seeLibrary': 'Ver biblioteca',
        'overview.achTitle': 'Mayor Progreso en Logros',
        'overview.achSub': 'Juegos cerca del 100% o con más trofeos/logros',
        'overview.seeAch': 'Ver logros',
        'overview.noGames': 'No hay juegos en este filtro.',
        'overview.noAch': 'Sin logros registrados en este filtro.',
        'charts.clockTitle': 'Gaming Clock · Reloj 24h',
        'charts.clockPrompt': 'Pasa el cursor o toca cada franja horaria',
        'charts.clockHint': 'Selecciona una hora en el reloj para ver tus sesiones',
        'charts.clockPeak': 'Franja con más horas: <strong class="text-[#E11D48]">{hour}:00h</strong> ({time})',
        'charts.clockDetail': 'Franja <strong class="text-white">{range}</strong> · <strong class="text-[#E11D48]">{time}</strong>',
        'charts.statusTitle': 'Horas por Estado de Colección',
        'charts.statusSub': 'Distribución entre juegos completados, activos y backlog',
        'charts.weekTitle': 'Ritmo Semanal de Juego',
        'charts.weekSub': 'Sesiones registradas de lunes a domingo',
        'charts.weekdays': ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
        'library.title': 'Colección, Horas y Logros',
        'library.count': '{count} juego(s) en la vista actual',
        'library.empty': 'No hay juegos que coincidan con los filtros activos.',
        'library.add': '+ Añadir juego',
        'library.played': 'jugadas',
        'library.ach': 'Logros',
        'sort.hours': 'Ordenar: Más horas',
        'sort.ach': 'Ordenar: % Logros',
        'sort.recent': 'Ordenar: Jugado recientemente',
        'sort.title': 'Ordenar: Título (A-Z)',
        'card.badge': '✦ Resumen Compartible',
        'card.title': 'Tarjeta Gamer PNG',
        'card.sub': 'Genera una tarjeta con tus horas, logros y Top de juegos en alta resolución.',
        'card.style': '1. Estilo de tarjeta',
        'card.summary': 'Resumen Gamer',
        'card.top5': 'Top 5 Juegos',
        'card.format': '2. Formato',
        'card.story': 'Stories 9:16',
        'card.square': 'Cuadrado 1:1',
        'card.theme': '3. Tema de color',
        'card.crimson': 'Carmesí',
        'card.epic': 'Épico',
        'card.gold': 'Dorado',
        'card.download': 'Descargar PNG',
        'card.share': 'Compartir',
        'card.preview': 'Previsualización HD',
        'import.badge': 'Puente directo',
        'import.title': 'Conectar plataformas',
        'import.sub': 'Abre la tienda con tu sesión y descarga la biblioteca. Luego suelta el JSON o CSV en el importador. Nada se envía a un servidor de Raw Proyect.',
        'bridge.steamSub': 'Biblioteca y datos de la cuenta',
        'bridge.epicSub': 'Biblioteca y solicitud de datos',
        'bridge.gogSub': 'Juegos de la cuenta',
        'bridge.openLib': 'Abrir biblioteca ↗',
        'bridge.requestData': 'Pedir mis datos ↗',
        'bridge.openAccount': 'Abrir cuenta ↗',
        'bridge.privacy': 'Privacidad y datos ↗',
        'import.sectionTitle': 'Importar Datos o Registrar Juegos',
        'import.sectionSub': 'Soporta archivos JSON/CSV propios, backups de GameVault o alta rápida manual. Todo en IndexedDB.',
        'import.new': '+ Nuevo juego / sesión',
        'drop.title': 'Arrastra o selecciona archivos <code class="text-[#E11D48]">.json</code> o <code class="text-[#E11D48]">.csv</code>',
        'drop.sub': 'Campos admitidos: <code class="text-zinc-200">title</code>, <code class="text-zinc-200">platform</code> (steam/epic/gog/other), <code class="text-zinc-200">minutes</code> (o <code class="text-zinc-200">hours</code>), <code class="text-zinc-200">achievementsUnlocked</code>, <code class="text-zinc-200">achievementsTotal</code>, <code class="text-zinc-200">status</code>, <code class="text-zinc-200">genre</code>.',
        'import.processing': 'Procesando...',
        'import.reading': 'Leyendo {name}...',
        'import.done': '¡Importación completada!',
        'import.log': 'Se guardaron/actualizaron {count} juego(s) en IndexedDB.',
        'import.saved': 'Juegos guardados en IndexedDB:',
        'import.template': 'Descargar plantilla JSON',
        'import.backup': 'Exportar Backup JSON',
        'import.clear': 'Vaciar Bóveda',
        'modal.title': 'Registrar Juego / Sesión',
        'modal.edit': 'Editar Juego',
        'form.title': 'Título del juego *',
        'form.titlePh': 'Nombre del juego',
        'form.platform': 'Plataforma',
        'form.status': 'Estado',
        'form.hours': 'Horas totales',
        'form.genre': 'Género',
        'form.genrePh': 'Género',
        'form.achU': 'Logros desbloqueados',
        'form.achT': 'Logros totales',
        'form.delete': 'Eliminar juego',
        'form.cancel': 'Cancelar',
        'form.save': 'Guardar en Bóveda',
        'clear.title': '¿Vaciar bóveda local de juegos?',
        'clear.desc': 'Se eliminarán los registros guardados en IndexedDB de este navegador. Exporta un Backup JSON antes si quieres conservarlos.',
        'clear.confirm': 'Sí, vaciar',
        'genre.none': 'Sin género',
        'toast.deleted': 'Juego eliminado de la bóveda',
        'toast.updated': 'Juego actualizado',
        'toast.added': 'Juego añadido a la bóveda',
        'toast.readError': 'Error al leer {name}',
        'toast.synced': '+{count} juegos sincronizados',
        'toast.empty': 'Bóveda vacía',
        'toast.backup': 'Backup JSON descargado',
        'toast.cleared': 'Bóveda local vaciada',
        'toast.card': 'Tarjeta Gamer PNG descargada',
        'share.title': 'Mi GameVault',
        'canvas.mostPlayed': 'JUEGO MÁS JUGADO',
        'canvas.heroMeta': '{hours} · {unlocked}/{total} logros · {platform}',
        'canvas.hours': 'HORAS TOTALES',
        'canvas.achs': 'LOGROS OBTENIDOS',
        'canvas.games': 'JUEGOS EN LISTA',
        'canvas.completed': 'COMPLETADOS',
        'canvas.top5': 'Top 5 Juegos por Horas',
        'canvas.rowMeta': '{platform} · {unlocked}/{total} logros',
        'canvas.footer': '{hours} jugadas · {achs} logros'
      },
      en: {
        'meta.title': 'GameVault · Your library in one place',
        'brand.tagline': 'Local Game Tracker',
        'nav.overview': 'Overview',
        'nav.charts': 'Charts & 24h Clock',
        'nav.library': 'Library & Achievements',
        'nav.card': 'Gamer Card',
        'nav.import': 'Import / Add',
        'mnav.overview': 'Overview',
        'mnav.charts': 'Charts',
        'mnav.library': 'Library',
        'mnav.card': 'Card',
        'mnav.import': 'Import',
        'sidebar.vault': 'Local Vault',
        'sidebar.back': 'Back to Raw Proyect',
        'sidebar.add': 'Log a game / session',
        'sidebar.privacy': '100% local · IndexedDB, no accounts',
        'plat.gog': 'GOG / Console',
        'plat.other': 'Other / Indies',
        'plat.otherShort': 'Other',
        'period.collection': 'Full collection',
        'tabTitle.overview': 'Global Overview',
        'tabTitle.charts': 'Charts & 24h Clock',
        'tabTitle.library': 'Library & Achievements',
        'tabTitle.cardgen': 'Gamer Card PNG',
        'tabTitle.import': 'Import / Add',
        'header.cardBtn': 'PNG Card',
        'search.placeholder': 'Search game or genre...',
        'add.title': 'Add game',
        'filter.all': 'All',
        'status.all': 'All statuses',
        'status.playing': 'Playing now',
        'status.completed': 'Completed',
        'status.completedPlural': 'Completed',
        'status.backlog': 'Backlog / Pending',
        'status.playingChart': 'Playing',
        'status.backlogChart': 'Backlog',
        'period.all': 'All history',
        'period.12m': 'Last 12 months',
        'period.6m': 'Last 6 months',
        'period.30d': 'Last 30 days',
        'period.filtered': '{period} · {count} games filtered',
        'empty.title': 'Your library, hours and achievements from every store, in one place',
        'empty.desc': 'Bring together games from <strong class="text-white">Steam</strong>, <strong class="text-white">Epic Games</strong> and <strong class="text-white">GOG</strong>. Open each store, download your data and drop it here. Everything stays in this browser.',
        'empty.connect': 'Connect Steam, Epic or GOG',
        'empty.add': 'Log a game',
        'kpi.total': 'total',
        'kpi.minutes': '{count} minutes played',
        'kpi.games': 'games in collection',
        'kpi.achOf': 'of {count} total achievements',
        'kpi.completed': 'games completed',
        'overview.platTitle': 'Hours by Store / Platform',
        'overview.platSub': 'Real weight of each platform in your play time',
        'overview.genreTitle': 'Top Genres',
        'overview.genrePrompt': 'Looking at your most played genres',
        'overview.genreHighlight': 'Your most played genre is <span class="text-[#E11D48] font-bold">{genre}</span> ({pct}% of the time)',
        'overview.genreEmpty': 'No hours logged for this filter.',
        'overview.topGames': 'Top Games by Hours',
        'overview.topGamesSub': 'Tap a game to edit hours, achievements or status',
        'overview.seeLibrary': 'See library',
        'overview.achTitle': 'Best Achievement Progress',
        'overview.achSub': 'Games near 100% or with the most trophies',
        'overview.seeAch': 'See achievements',
        'overview.noGames': 'No games in this filter.',
        'overview.noAch': 'No achievements logged for this filter.',
        'charts.clockTitle': 'Gaming Clock · 24h',
        'charts.clockPrompt': 'Hover or tap each hour slot',
        'charts.clockHint': 'Pick an hour on the clock to see your sessions',
        'charts.clockPeak': 'Busiest slot: <strong class="text-[#E11D48]">{hour}:00h</strong> ({time})',
        'charts.clockDetail': 'Slot <strong class="text-white">{range}</strong> · <strong class="text-[#E11D48]">{time}</strong>',
        'charts.statusTitle': 'Hours by Collection Status',
        'charts.statusSub': 'Split across completed, active and backlog games',
        'charts.weekTitle': 'Weekly Play Rhythm',
        'charts.weekSub': 'Logged sessions from Monday to Sunday',
        'charts.weekdays': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        'library.title': 'Collection, Hours and Achievements',
        'library.count': '{count} game(s) in the current view',
        'library.empty': 'No games match the active filters.',
        'library.add': '+ Add game',
        'library.played': 'played',
        'library.ach': 'Achievements',
        'sort.hours': 'Sort: Most hours',
        'sort.ach': 'Sort: Achievement %',
        'sort.recent': 'Sort: Recently played',
        'sort.title': 'Sort: Title (A-Z)',
        'card.badge': '✦ Shareable Summary',
        'card.title': 'Gamer Card PNG',
        'card.sub': 'Build a high-resolution card with your hours, achievements and top games.',
        'card.style': '1. Card style',
        'card.summary': 'Gamer Summary',
        'card.top5': 'Top 5 Games',
        'card.format': '2. Format',
        'card.story': 'Stories 9:16',
        'card.square': 'Square 1:1',
        'card.theme': '3. Color theme',
        'card.crimson': 'Crimson',
        'card.epic': 'Epic',
        'card.gold': 'Gold',
        'card.download': 'Download PNG',
        'card.share': 'Share',
        'card.preview': 'HD Preview',
        'import.badge': 'Direct bridge',
        'import.title': 'Connect platforms',
        'import.sub': 'Open the store while signed in and download your library. Then drop the JSON or CSV into the importer. Nothing is sent to a Raw Proyect server.',
        'bridge.steamSub': 'Library and account data',
        'bridge.epicSub': 'Library and data request',
        'bridge.gogSub': 'Account games',
        'bridge.openLib': 'Open library ↗',
        'bridge.requestData': 'Request my data ↗',
        'bridge.openAccount': 'Open account ↗',
        'bridge.privacy': 'Privacy and data ↗',
        'import.sectionTitle': 'Import Data or Log Games',
        'import.sectionSub': 'Supports your own JSON/CSV files, GameVault backups or a quick manual add. All in IndexedDB.',
        'import.new': '+ New game / session',
        'drop.title': 'Drag or select <code class="text-[#E11D48]">.json</code> or <code class="text-[#E11D48]">.csv</code> files',
        'drop.sub': 'Accepted fields: <code class="text-zinc-200">title</code>, <code class="text-zinc-200">platform</code> (steam/epic/gog/other), <code class="text-zinc-200">minutes</code> (or <code class="text-zinc-200">hours</code>), <code class="text-zinc-200">achievementsUnlocked</code>, <code class="text-zinc-200">achievementsTotal</code>, <code class="text-zinc-200">status</code>, <code class="text-zinc-200">genre</code>.',
        'import.processing': 'Processing...',
        'import.reading': 'Reading {name}...',
        'import.done': 'Import complete!',
        'import.log': 'Saved or updated {count} game(s) in IndexedDB.',
        'import.saved': 'Games stored in IndexedDB:',
        'import.template': 'Download JSON template',
        'import.backup': 'Export JSON backup',
        'import.clear': 'Empty vault',
        'modal.title': 'Log Game / Session',
        'modal.edit': 'Edit Game',
        'form.title': 'Game title *',
        'form.titlePh': 'Game name',
        'form.platform': 'Platform',
        'form.status': 'Status',
        'form.hours': 'Total hours',
        'form.genre': 'Genre',
        'form.genrePh': 'Genre',
        'form.achU': 'Achievements unlocked',
        'form.achT': 'Total achievements',
        'form.delete': 'Delete game',
        'form.cancel': 'Cancel',
        'form.save': 'Save to vault',
        'clear.title': 'Empty the local game vault?',
        'clear.desc': 'Records stored in this browser’s IndexedDB will be deleted. Export a JSON backup first if you want to keep them.',
        'clear.confirm': 'Yes, empty it',
        'genre.none': 'No genre',
        'toast.deleted': 'Game removed from the vault',
        'toast.updated': 'Game updated',
        'toast.added': 'Game added to the vault',
        'toast.readError': 'Could not read {name}',
        'toast.synced': '+{count} games synced',
        'toast.empty': 'Vault is empty',
        'toast.backup': 'JSON backup downloaded',
        'toast.cleared': 'Local vault emptied',
        'toast.card': 'Gamer card PNG downloaded',
        'share.title': 'My GameVault',
        'canvas.mostPlayed': 'MOST PLAYED GAME',
        'canvas.heroMeta': '{hours} · {unlocked}/{total} achievements · {platform}',
        'canvas.hours': 'TOTAL HOURS',
        'canvas.achs': 'ACHIEVEMENTS',
        'canvas.games': 'GAMES IN LIST',
        'canvas.completed': 'COMPLETED',
        'canvas.top5': 'Top 5 Games by Hours',
        'canvas.rowMeta': '{platform} · {unlocked}/{total} achievements',
        'canvas.footer': '{hours} played · {achs} achievements'
      },
      de: {
        'meta.title': 'GameVault · Deine Bibliothek an einem Ort',
        'brand.tagline': 'Lokaler Spiel-Tracker',
        'nav.overview': 'Übersicht',
        'nav.charts': 'Diagramme & 24h-Uhr',
        'nav.library': 'Bibliothek & Erfolge',
        'nav.card': 'Spielerkarte',
        'nav.import': 'Importieren / Hinzufügen',
        'mnav.overview': 'Übersicht',
        'mnav.charts': 'Diagramme',
        'mnav.library': 'Bibliothek',
        'mnav.card': 'Karte',
        'mnav.import': 'Import',
        'sidebar.vault': 'Lokaler Tresor',
        'sidebar.back': 'Zurück zu Raw Proyect',
        'sidebar.add': 'Spiel / Sitzung eintragen',
        'sidebar.privacy': '100% lokal · IndexedDB ohne Konten',
        'plat.gog': 'GOG / Konsole',
        'plat.other': 'Andere / Indies',
        'plat.otherShort': 'Andere',
        'period.collection': 'Gesamte Sammlung',
        'tabTitle.overview': 'Gesamtübersicht',
        'tabTitle.charts': 'Diagramme & 24h-Uhr',
        'tabTitle.library': 'Bibliothek & Erfolge',
        'tabTitle.cardgen': 'Spielerkarte PNG',
        'tabTitle.import': 'Importieren / Hinzufügen',
        'header.cardBtn': 'PNG-Karte',
        'search.placeholder': 'Spiel oder Genre suchen...',
        'add.title': 'Spiel hinzufügen',
        'filter.all': 'Alle',
        'status.all': 'Alle Status',
        'status.playing': 'Spiele gerade',
        'status.completed': 'Abgeschlossen',
        'status.completedPlural': 'Abgeschlossen',
        'status.backlog': 'Backlog / Offen',
        'status.playingChart': 'Aktiv',
        'status.backlogChart': 'Backlog',
        'period.all': 'Gesamter Verlauf',
        'period.12m': 'Letzte 12 Monate',
        'period.6m': 'Letzte 6 Monate',
        'period.30d': 'Letzte 30 Tage',
        'period.filtered': '{period} · {count} Spiele gefiltert',
        'empty.title': 'Bibliothek, Stunden und Erfolge aus allen Shops an einem Ort',
        'empty.desc': 'Spiele von <strong class="text-white">Steam</strong>, <strong class="text-white">Epic Games</strong> und <strong class="text-white">GOG</strong> zusammenführen. Shop öffnen, Daten laden und hier ablegen. Alles bleibt in diesem Browser.',
        'empty.connect': 'Steam, Epic oder GOG verbinden',
        'empty.add': 'Spiel eintragen',
        'kpi.total': 'gesamt',
        'kpi.minutes': '{count} Minuten gespielt',
        'kpi.games': 'Spiele in der Sammlung',
        'kpi.achOf': 'von {count} Erfolgen gesamt',
        'kpi.completed': 'Spiele abgeschlossen',
        'overview.platTitle': 'Stunden nach Shop / Plattform',
        'overview.platSub': 'Echter Anteil jeder Plattform an deiner Spielzeit',
        'overview.genreTitle': 'Dominante Genres',
        'overview.genrePrompt': 'Deine meistgespielten Genres',
        'overview.genreHighlight': 'Dein meistgespieltes Genre ist <span class="text-[#E11D48] font-bold">{genre}</span> ({pct}% der Zeit)',
        'overview.genreEmpty': 'Keine Stunden für diesen Filter.',
        'overview.topGames': 'Top-Spiele nach Stunden',
        'overview.topGamesSub': 'Tippe ein Spiel an, um Stunden, Erfolge oder Status zu ändern',
        'overview.seeLibrary': 'Bibliothek ansehen',
        'overview.achTitle': 'Größter Erfolg-Fortschritt',
        'overview.achSub': 'Spiele nahe 100% oder mit den meisten Trophäen',
        'overview.seeAch': 'Erfolge ansehen',
        'overview.noGames': 'Keine Spiele in diesem Filter.',
        'overview.noAch': 'Keine Erfolge in diesem Filter.',
        'charts.clockTitle': 'Gaming Clock · 24h-Uhr',
        'charts.clockPrompt': 'Fahre über ein Zeitfenster oder tippe es an',
        'charts.clockHint': 'Wähle eine Stunde auf der Uhr, um deine Sitzungen zu sehen',
        'charts.clockPeak': 'Stärkstes Fenster: <strong class="text-[#E11D48]">{hour}:00h</strong> ({time})',
        'charts.clockDetail': 'Fenster <strong class="text-white">{range}</strong> · <strong class="text-[#E11D48]">{time}</strong>',
        'charts.statusTitle': 'Stunden nach Sammlungsstatus',
        'charts.statusSub': 'Verteilung auf abgeschlossene, aktive und Backlog-Spiele',
        'charts.weekTitle': 'Wöchentlicher Spielrhythmus',
        'charts.weekSub': 'Eingetragene Sitzungen von Montag bis Sonntag',
        'charts.weekdays': ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
        'library.title': 'Sammlung, Stunden und Erfolge',
        'library.count': '{count} Spiel(e) in der aktuellen Ansicht',
        'library.empty': 'Keine Spiele passen zu den aktiven Filtern.',
        'library.add': '+ Spiel hinzufügen',
        'library.played': 'gespielt',
        'library.ach': 'Erfolge',
        'sort.hours': 'Sortieren: Meiste Stunden',
        'sort.ach': 'Sortieren: Erfolg-%',
        'sort.recent': 'Sortieren: Zuletzt gespielt',
        'sort.title': 'Sortieren: Titel (A-Z)',
        'card.badge': '✦ Teilbare Übersicht',
        'card.title': 'Spielerkarte PNG',
        'card.sub': 'Erzeuge eine Karte in hoher Auflösung mit Stunden, Erfolgen und Top-Spielen.',
        'card.style': '1. Kartenstil',
        'card.summary': 'Spielübersicht',
        'card.top5': 'Top 5 Spiele',
        'card.format': '2. Format',
        'card.story': 'Stories 9:16',
        'card.square': 'Quadrat 1:1',
        'card.theme': '3. Farbthema',
        'card.crimson': 'Karmesin',
        'card.epic': 'Episch',
        'card.gold': 'Gold',
        'card.download': 'PNG laden',
        'card.share': 'Teilen',
        'card.preview': 'HD-Vorschau',
        'import.badge': 'Direkte Brücke',
        'import.title': 'Plattformen verbinden',
        'import.sub': 'Öffne den Shop in deiner Sitzung und lade die Bibliothek. Lege danach JSON oder CSV im Importer ab. Nichts geht an einen Raw-Proyect-Server.',
        'bridge.steamSub': 'Bibliothek und Kontodaten',
        'bridge.epicSub': 'Bibliothek und Datenanfrage',
        'bridge.gogSub': 'Spiele des Kontos',
        'bridge.openLib': 'Bibliothek öffnen ↗',
        'bridge.requestData': 'Meine Daten anfordern ↗',
        'bridge.openAccount': 'Konto öffnen ↗',
        'bridge.privacy': 'Datenschutz und Daten ↗',
        'import.sectionTitle': 'Daten importieren oder Spiele eintragen',
        'import.sectionSub': 'Eigene JSON/CSV-Dateien, GameVault-Backups oder schnelles manuelles Hinzufügen. Alles in IndexedDB.',
        'import.new': '+ Neues Spiel / Sitzung',
        'drop.title': '<code class="text-[#E11D48]">.json</code>- oder <code class="text-[#E11D48]">.csv</code>-Dateien ziehen oder auswählen',
        'drop.sub': 'Felder: <code class="text-zinc-200">title</code>, <code class="text-zinc-200">platform</code> (steam/epic/gog/other), <code class="text-zinc-200">minutes</code> (oder <code class="text-zinc-200">hours</code>), <code class="text-zinc-200">achievementsUnlocked</code>, <code class="text-zinc-200">achievementsTotal</code>, <code class="text-zinc-200">status</code>, <code class="text-zinc-200">genre</code>.',
        'import.processing': 'Wird verarbeitet...',
        'import.reading': 'Lese {name}...',
        'import.done': 'Import abgeschlossen!',
        'import.log': '{count} Spiel(e) in IndexedDB gespeichert oder aktualisiert.',
        'import.saved': 'Spiele in IndexedDB:',
        'import.template': 'JSON-Vorlage laden',
        'import.backup': 'JSON-Backup exportieren',
        'import.clear': 'Tresor leeren',
        'modal.title': 'Spiel / Sitzung eintragen',
        'modal.edit': 'Spiel bearbeiten',
        'form.title': 'Spieltitel *',
        'form.titlePh': 'Name des Spiels',
        'form.platform': 'Plattform',
        'form.status': 'Status',
        'form.hours': 'Stunden gesamt',
        'form.genre': 'Genre',
        'form.genrePh': 'Genre',
        'form.achU': 'Freigeschaltete Erfolge',
        'form.achT': 'Erfolge gesamt',
        'form.delete': 'Spiel löschen',
        'form.cancel': 'Abbrechen',
        'form.save': 'Im Tresor speichern',
        'clear.title': 'Lokalen Spieltresor leeren?',
        'clear.desc': 'Die in IndexedDB dieses Browsers gespeicherten Einträge werden gelöscht. Exportiere vorher ein JSON-Backup, wenn du sie behalten willst.',
        'clear.confirm': 'Ja, leeren',
        'genre.none': 'Kein Genre',
        'toast.deleted': 'Spiel aus dem Tresor entfernt',
        'toast.updated': 'Spiel aktualisiert',
        'toast.added': 'Spiel zum Tresor hinzugefügt',
        'toast.readError': 'Fehler beim Lesen von {name}',
        'toast.synced': '+{count} Spiele synchronisiert',
        'toast.empty': 'Tresor ist leer',
        'toast.backup': 'JSON-Backup heruntergeladen',
        'toast.cleared': 'Lokaler Tresor geleert',
        'toast.card': 'Spielerkarte als PNG geladen',
        'share.title': 'Mein GameVault',
        'canvas.mostPlayed': 'MEISTGESPIELTES SPIEL',
        'canvas.heroMeta': '{hours} · {unlocked}/{total} Erfolge · {platform}',
        'canvas.hours': 'STUNDEN GESAMT',
        'canvas.achs': 'ERFOLGE',
        'canvas.games': 'SPIELE IN DER LISTE',
        'canvas.completed': 'ABGESCHLOSSEN',
        'canvas.top5': 'Top 5 Spiele nach Stunden',
        'canvas.rowMeta': '{platform} · {unlocked}/{total} Erfolge',
        'canvas.footer': '{hours} gespielt · {achs} Erfolge'
      },
      ar: {
        'meta.title': 'GameVault · مكتبتك في مكان واحد',
        'brand.tagline': 'متتبع ألعاب محلي',
        'nav.overview': 'ملخص',
        'nav.charts': 'رسوم وساعة 24',
        'nav.library': 'المكتبة والإنجازات',
        'nav.card': 'بطاقة اللاعب',
        'nav.import': 'استيراد / إضافة',
        'mnav.overview': 'ملخص',
        'mnav.charts': 'رسوم',
        'mnav.library': 'المكتبة',
        'mnav.card': 'بطاقة',
        'mnav.import': 'استيراد',
        'sidebar.vault': 'الخزنة المحلية',
        'sidebar.back': 'العودة إلى Raw Proyect',
        'sidebar.add': 'تسجيل لعبة / جلسة',
        'sidebar.privacy': 'محلي 100% · IndexedDB بدون حسابات',
        'plat.gog': 'GOG / منصة',
        'plat.other': 'أخرى / مستقلة',
        'plat.otherShort': 'أخرى',
        'period.collection': 'كل المجموعة',
        'tabTitle.overview': 'ملخص عام',
        'tabTitle.charts': 'رسوم وساعة 24',
        'tabTitle.library': 'المكتبة والإنجازات',
        'tabTitle.cardgen': 'بطاقة اللاعب PNG',
        'tabTitle.import': 'استيراد / إضافة',
        'header.cardBtn': 'بطاقة PNG',
        'search.placeholder': 'ابحث عن لعبة أو نوع...',
        'add.title': 'إضافة لعبة',
        'filter.all': 'الكل',
        'status.all': 'كل الحالات',
        'status.playing': 'ألعب الآن',
        'status.completed': 'مكتملة',
        'status.completedPlural': 'المكتملة',
        'status.backlog': 'قائمة الانتظار',
        'status.playingChart': 'ألعب',
        'status.backlogChart': 'انتظار',
        'period.all': 'كل السجل',
        'period.12m': 'آخر 12 شهرًا',
        'period.6m': 'آخر 6 أشهر',
        'period.30d': 'آخر 30 يومًا',
        'period.filtered': '{period} · {count} لعبة بعد التصفية',
        'empty.title': 'مكتبتك وساعاتك وإنجازاتك من كل المتاجر في مكان واحد',
        'empty.desc': 'اجمع ألعاب <strong class="text-white">Steam</strong> و<strong class="text-white">Epic Games</strong> و<strong class="text-white">GOG</strong>. افتح كل متجر، نزّل بياناتك وأفلتها هنا. كل شيء يبقى في هذا المتصفح.',
        'empty.connect': 'اربط Steam أو Epic أو GOG',
        'empty.add': 'سجّل لعبة',
        'kpi.total': 'الإجمالي',
        'kpi.minutes': '{count} دقيقة لعب',
        'kpi.games': 'ألعاب في المجموعة',
        'kpi.achOf': 'من أصل {count} إنجاز',
        'kpi.completed': 'ألعاب مكتملة',
        'overview.platTitle': 'الساعات حسب المتجر / المنصة',
        'overview.platSub': 'الوزن الحقيقي لكل منصة في وقت لعبك',
        'overview.genreTitle': 'الأنواع الأبرز',
        'overview.genrePrompt': 'تحليل أكثر الأنواع لعبًا',
        'overview.genreHighlight': 'أكثر نوع لعبته هو <span class="text-[#E11D48] font-bold">{genre}</span> ({pct}% من الوقت)',
        'overview.genreEmpty': 'لا توجد ساعات في هذا التصفية.',
        'overview.topGames': 'أكثر الألعاب ساعات',
        'overview.topGamesSub': 'المس لعبة لتعديل الساعات أو الإنجازات أو الحالة',
        'overview.seeLibrary': 'عرض المكتبة',
        'overview.achTitle': 'أكبر تقدم في الإنجازات',
        'overview.achSub': 'ألعاب قريبة من 100% أو بأكبر عدد من الجوائز',
        'overview.seeAch': 'عرض الإنجازات',
        'overview.noGames': 'لا توجد ألعاب في هذا التصفية.',
        'overview.noAch': 'لا توجد إنجازات في هذا التصفية.',
        'charts.clockTitle': 'ساعة اللعب · 24 ساعة',
        'charts.clockPrompt': 'مرر أو المس كل فترة زمنية',
        'charts.clockHint': 'اختر ساعة على الساعة لرؤية جلساتك',
        'charts.clockPeak': 'أكثر فترة ساعات: <strong class="text-[#E11D48]">{hour}:00h</strong> ({time})',
        'charts.clockDetail': 'الفترة <strong class="text-white">{range}</strong> · <strong class="text-[#E11D48]">{time}</strong>',
        'charts.statusTitle': 'الساعات حسب حالة المجموعة',
        'charts.statusSub': 'التوزيع بين المكتمل والنشط وقائمة الانتظار',
        'charts.weekTitle': 'إيقاع اللعب الأسبوعي',
        'charts.weekSub': 'الجلسات المسجلة من الإثنين إلى الأحد',
        'charts.weekdays': ['إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت', 'أحد'],
        'library.title': 'المجموعة والساعات والإنجازات',
        'library.count': '{count} لعبة في العرض الحالي',
        'library.empty': 'لا توجد ألعاب تطابق التصفيات النشطة.',
        'library.add': '+ إضافة لعبة',
        'library.played': 'لعب',
        'library.ach': 'إنجازات',
        'sort.hours': 'ترتيب: أكثر ساعات',
        'sort.ach': 'ترتيب: نسبة الإنجاز',
        'sort.recent': 'ترتيب: لُعب مؤخرًا',
        'sort.title': 'ترتيب: العنوان (أ-ي)',
        'card.badge': '✦ ملخص قابل للمشاركة',
        'card.title': 'بطاقة اللاعب PNG',
        'card.sub': 'أنشئ بطاقة بدقة عالية لساعاتك وإنجازاتك وأفضل ألعابك.',
        'card.style': '1. نمط البطاقة',
        'card.summary': 'ملخص اللاعب',
        'card.top5': 'أفضل 5 ألعاب',
        'card.format': '2. التنسيق',
        'card.story': 'ستوري 9:16',
        'card.square': 'مربع 1:1',
        'card.theme': '3. سمة اللون',
        'card.crimson': 'قرمزي',
        'card.epic': 'ملحمي',
        'card.gold': 'ذهبي',
        'card.download': 'تنزيل PNG',
        'card.share': 'مشاركة',
        'card.preview': 'معاينة عالية الدقة',
        'import.badge': 'جسر مباشر',
        'import.title': 'ربط المنصات',
        'import.sub': 'افتح المتجر وأنت داخل الحساب ونزّل المكتبة. ثم أفلت JSON أو CSV في المستورد. لا يُرسل شيء إلى خادم Raw Proyect.',
        'bridge.steamSub': 'المكتبة وبيانات الحساب',
        'bridge.epicSub': 'المكتبة وطلب البيانات',
        'bridge.gogSub': 'ألعاب الحساب',
        'bridge.openLib': 'فتح المكتبة ↗',
        'bridge.requestData': 'طلب بياناتي ↗',
        'bridge.openAccount': 'فتح الحساب ↗',
        'bridge.privacy': 'الخصوصية والبيانات ↗',
        'import.sectionTitle': 'استيراد البيانات أو تسجيل الألعاب',
        'import.sectionSub': 'يدعم ملفات JSON/CSV الخاصة بك أو نسخ GameVault أو الإضافة اليدوية. كل شيء في IndexedDB.',
        'import.new': '+ لعبة / جلسة جديدة',
        'drop.title': 'اسحب أو اختر ملفات <code class="text-[#E11D48]">.json</code> أو <code class="text-[#E11D48]">.csv</code>',
        'drop.sub': 'الحقول المقبولة: <code class="text-zinc-200">title</code> و<code class="text-zinc-200">platform</code> (steam/epic/gog/other) و<code class="text-zinc-200">minutes</code> (أو <code class="text-zinc-200">hours</code>) و<code class="text-zinc-200">achievementsUnlocked</code> و<code class="text-zinc-200">achievementsTotal</code> و<code class="text-zinc-200">status</code> و<code class="text-zinc-200">genre</code>.',
        'import.processing': 'جارٍ المعالجة...',
        'import.reading': 'قراءة {name}...',
        'import.done': 'اكتمل الاستيراد!',
        'import.log': 'تم حفظ أو تحديث {count} لعبة في IndexedDB.',
        'import.saved': 'الألعاب المحفوظة في IndexedDB:',
        'import.template': 'تنزيل قالب JSON',
        'import.backup': 'تصدير نسخة JSON',
        'import.clear': 'إفراغ الخزنة',
        'modal.title': 'تسجيل لعبة / جلسة',
        'modal.edit': 'تعديل اللعبة',
        'form.title': 'عنوان اللعبة *',
        'form.titlePh': 'اسم اللعبة',
        'form.platform': 'المنصة',
        'form.status': 'الحالة',
        'form.hours': 'إجمالي الساعات',
        'form.genre': 'النوع',
        'form.genrePh': 'النوع',
        'form.achU': 'الإنجازات المفتوحة',
        'form.achT': 'إجمالي الإنجازات',
        'form.delete': 'حذف اللعبة',
        'form.cancel': 'إلغاء',
        'form.save': 'حفظ في الخزنة',
        'clear.title': 'إفراغ خزنة الألعاب المحلية؟',
        'clear.desc': 'ستُحذف السجلات المحفوظة في IndexedDB لهذا المتصفح. صدّر نسخة JSON أولًا إذا أردت الاحتفاظ بها.',
        'clear.confirm': 'نعم، أفرغ',
        'genre.none': 'بدون نوع',
        'toast.deleted': 'حُذفت اللعبة من الخزنة',
        'toast.updated': 'تم تحديث اللعبة',
        'toast.added': 'أُضيفت اللعبة إلى الخزنة',
        'toast.readError': 'تعذر قراءة {name}',
        'toast.synced': '+{count} لعبة متزامنة',
        'toast.empty': 'الخزنة فارغة',
        'toast.backup': 'تم تنزيل نسخة JSON',
        'toast.cleared': 'تم إفراغ الخزنة المحلية',
        'toast.card': 'تم تنزيل بطاقة PNG',
        'share.title': 'GameVault الخاص بي',
        'canvas.mostPlayed': 'الأكثر لعبًا',
        'canvas.heroMeta': '{hours} · {unlocked}/{total} إنجاز · {platform}',
        'canvas.hours': 'إجمالي الساعات',
        'canvas.achs': 'الإنجازات',
        'canvas.games': 'ألعاب في القائمة',
        'canvas.completed': 'مكتملة',
        'canvas.top5': 'أفضل 5 ألعاب حسب الساعات',
        'canvas.rowMeta': '{platform} · {unlocked}/{total} إنجاز',
        'canvas.footer': '{hours} لعب · {achs} إنجاز'
      }
    };

    let currentLang = (() => {
      try {
        const saved = localStorage.getItem('gamevault_lang');
        if (saved && I18N[saved]) return saved;
      } catch (_) {}
      return 'es';
    })();

    function t(key, vars = {}) {
      const dict = I18N[currentLang] || I18N.es;
      let val = dict[key] !== undefined ? dict[key] : (I18N.es[key] !== undefined ? I18N.es[key] : key);
      if (typeof val === 'string') {
        for (const [k, v] of Object.entries(vars)) {
          val = val.replace(new RegExp('\\{' + k + '\\}', 'g'), String(v));
        }
      }
      return val;
    }

    function platLabel(key) {
      if (key === 'gog') return t('plat.gog');
      if (key === 'other') return t('plat.otherShort');
      return (PLATFORMS[key] || PLATFORMS.other).name;
    }

    function applyLanguage(lang) {
      if (!I18N[lang]) lang = 'es';
      currentLang = lang;
      try { localStorage.setItem('gamevault_lang', lang); } catch (_) {}
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.title = t('meta.title');
      const langSelect = document.getElementById('langSelect');
      if (langSelect && langSelect.value !== lang) langSelect.value = lang;
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.dataset.i18n);
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        el.innerHTML = t(el.dataset.i18nHtml);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.title = t(el.dataset.i18nTitle);
      });
      const titleEl = document.getElementById('desktopPageTitle');
      if (titleEl && typeof state !== 'undefined') {
        titleEl.textContent = t('tabTitle.' + state.activeTab) || 'GameVault';
      }
      const editor = document.getElementById('gameEditorModal');
      if (editor && !editor.classList.contains('hidden')) {
        const id = document.getElementById('editGameId').value;
        document.getElementById('gameEditorTitle').textContent = id ? t('modal.edit') : t('modal.title');
      }
    }

    const PLATFORMS = {
      steam: { name: 'Steam', color: '#38bdf8', badgeBg: 'bg-[#38bdf8]/15 text-[#38bdf8]' },
      epic:  { name: 'Epic Games', color: '#c084fc', badgeBg: 'bg-[#c084fc]/15 text-[#c084fc]' },
      gog:   { name: 'GOG / Consola', color: '#fbbf24', badgeBg: 'bg-[#fbbf24]/15 text-[#fbbf24]' },
      other: { name: 'Otras', color: '#fb7185', badgeBg: 'bg-[#fb7185]/15 text-[#fb7185]' }
    };

    const STATUS_LABELS = {
      playing: 'Jugando ahora',
      completed: 'Completado',
      backlog: 'Backlog'
    };

    const DB_NAME = 'GameVaultLocalDB';
    const DB_VERSION = 1;
    const STORE_GAMES = 'games';

    class GameVaultDB {
      constructor() {
        this.db = null;
      }

      async open() {
        return new Promise((resolve, reject) => {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_GAMES)) {
              const store = db.createObjectStore(STORE_GAMES, { keyPath: 'id' });
              store.createIndex('platform', 'platform', { unique: false });
              store.createIndex('lastPlayedTs', 'lastPlayedTs', { unique: false });
            }
          };
          req.onsuccess = (e) => {
            this.db = e.target.result;
            resolve(this.db);
          };
          req.onerror = (e) => reject(e.target.error);
        });
      }

      async getAll() {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_GAMES, 'readonly');
          const req = tx.objectStore(STORE_GAMES).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      }

      async upsertMany(games) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_GAMES, 'readwrite');
          const store = tx.objectStore(STORE_GAMES);
          for (const g of games) {
            store.put(g);
          }
          tx.oncomplete = () => resolve(games.length);
          tx.onerror = () => reject(tx.error);
        });
      }

      async deleteGame(id) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_GAMES, 'readwrite');
          const req = tx.objectStore(STORE_GAMES).delete(id);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }

      async clear() {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_GAMES, 'readwrite');
          const req = tx.objectStore(STORE_GAMES).clear();
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        });
      }
    }

    function makeGameId(platform, title) {
      const clean = `${platform || 'other'}_${String(title || '').toLowerCase().trim()}`;
      let h = 0;
      for (let i = 0; i < clean.length; i++) {
        h = ((h << 5) - h) + clean.charCodeAt(i);
        h |= 0;
      }
      return `gv_${Math.abs(h).toString(36)}`;
    }

    function normalizePlatform(raw) {
      const s = String(raw || '').toLowerCase();
      if (s.includes('steam')) return 'steam';
      if (s.includes('epic')) return 'epic';
      if (s.includes('gog') || s.includes('ps') || s.includes('switch') || s.includes('xbox') || s.includes('consola')) return 'gog';
      return 'other';
    }

    function normalizeStatus(raw) {
      const s = String(raw || '').toLowerCase();
      if (s.includes('complet') || s.includes('done') || s.includes('100')) return 'completed';
      if (s.includes('backlog') || s.includes('pend') || s.includes('plan')) return 'backlog';
      return 'playing';
    }

    function parseCSV(text) {
      const rows = [];
      let row = [];
      let val = '';
      let inQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        const next = text[i + 1];
        if (c === '"') {
          if (inQuotes && next === '"') { val += '"'; i++; }
          else { inQuotes = !inQuotes; }
        } else if (c === ',' && !inQuotes) {
          row.push(val.trim());
          val = '';
        } else if ((c === '\n' || (c === '\r' && next === '\n')) && !inQuotes) {
          if (c === '\r') i++;
          row.push(val.trim());
          if (row.some(x => x !== '')) rows.push(row);
          row = [];
          val = '';
        } else {
          val += c;
        }
      }
      if (val !== '' || row.length > 0) {
        row.push(val.trim());
        rows.push(row);
      }
      if (rows.length < 2) return [];
      const headers = rows[0].map(h => h.replace(/^\uFEFF/, '').trim());
      return rows.slice(1).map(r => {
        const obj = {};
        headers.forEach((h, idx) => { obj[h] = r[idx] !== undefined ? r[idx] : ''; });
        return obj;
      });
    }

    function normalizeGameRecords(rawItems) {
      if (!Array.isArray(rawItems)) return [];
      const now = Date.now();
      const out = [];

      for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;
        const title = String(item.title || item.name || item.game || item.Game || '').trim();
        if (!title) continue;

        const platform = normalizePlatform(item.platform || item.store || item.source || 'steam');
        let minutes = Number(item.minutes ?? item.playtime_minutes ?? 0);
        if (!minutes && item.hours !== undefined) {
          minutes = Math.round(Number(item.hours) * 60);
        }
        if (!minutes && item.playtime_forever !== undefined) {
          minutes = Number(item.playtime_forever); // minutos en Steam API
        }
        if (isNaN(minutes) || minutes < 0) minutes = 0;

        const achUnlocked = Math.max(0, Math.round(Number(item.achievementsUnlocked ?? item.unlocked ?? item.ach_unlocked ?? 0) || 0));
        const achTotal = Math.max(achUnlocked, Math.round(Number(item.achievementsTotal ?? item.total_achievements ?? item.ach_total ?? 0) || 0));
        const status = normalizeStatus(item.status || (achTotal > 0 && achUnlocked >= achTotal ? 'completed' : 'playing'));
        const genre = String(item.genre || item.genres || '').split(',')[0].trim();
        const ts = item.lastPlayedTs ? Number(item.lastPlayedTs) : (item.lastPlayed ? Date.parse(item.lastPlayed) || now : now);
        const peakHour = Math.min(23, Math.max(0, Math.round(Number(item.peakHour ?? 21) || 21)));

        out.push({
          id: item.id || makeGameId(platform, title),
          title,
          platform,
          minutes,
          achievementsUnlocked: achUnlocked,
          achievementsTotal: achTotal,
          status,
          genre,
          lastPlayedTs: isNaN(ts) ? now : ts,
          peakHour
        });
      }
      return out;
    }

    function extractRawGames(parsed) {
      if (Array.isArray(parsed)) return parsed;
      if (!parsed || typeof parsed !== 'object') return [];
      if (parsed.response && Array.isArray(parsed.response.games)) return parsed.response.games;
      if (Array.isArray(parsed.games)) return parsed.games;
      if (Array.isArray(parsed.items)) return parsed.items;
      if (Array.isArray(parsed.library)) return parsed.library;
      return [];
    }

    const vault = new GameVaultDB();
    const state = {
      allGames: [],
      filteredGames: [],
      activeTab: 'overview',
      platform: 'all',
      status: 'all',
      period: 'all',
      searchQuery: '',
      librarySort: 'hours',
      card: {
        mode: 'summary',
        format: 'story',
        theme: 'crimson'
      }
    };

    function fmtNum(n) {
      return new Intl.NumberFormat(LANG_LOCALE[currentLang] || 'es-ES').format(Math.round(Number(n) || 0));
    }

    function fmtHours(mins) {
      return `${(Number(mins || 0) / 60).toFixed(1)}h`;
    }

    function escapeHTML(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function applyFiltersAndRender() {
      const now = Date.now();
      const DAY = 24 * 60 * 60 * 1000;
      const q = state.searchQuery.trim().toLowerCase();

      let minTs = null;
      if (state.period === '12m') minTs = now - 365 * DAY;
      else if (state.period === '6m') minTs = now - 182 * DAY;
      else if (state.period === '30d') minTs = now - 30 * DAY;

      state.filteredGames = state.allGames.filter(g => {
        if (state.platform !== 'all' && g.platform !== state.platform) return false;
        if (state.status !== 'all' && g.status !== state.status) return false;
        if (minTs !== null && g.lastPlayedTs < minTs) return false;
        if (q && !g.title.toLowerCase().includes(q) && !String(g.genre || '').toLowerCase().includes(q)) return false;
        return true;
      });

      renderAll();
    }

    function computeMetrics(games) {
      let totalMinutes = 0;
      let achUnlocked = 0;
      let achTotal = 0;
      let completedCount = 0;
      const platMins = { steam: 0, epic: 0, gog: 0, other: 0 };
      const statusMins = { playing: 0, completed: 0, backlog: 0 };
      const genreMins = new Map();
      const hourMins = new Array(24).fill(0);
      const weekdayMins = new Array(7).fill(0);

      for (const g of games) {
        const m = Number(g.minutes || 0);
        totalMinutes += m;
        achUnlocked += Number(g.achievementsUnlocked || 0);
        achTotal += Number(g.achievementsTotal || 0);
        if (g.status === 'completed') completedCount++;

        if (platMins[g.platform] !== undefined) platMins[g.platform] += m;
        if (statusMins[g.status] !== undefined) statusMins[g.status] += m;

        const gn = String(g.genre || t('genre.none')).trim();
        genreMins.set(gn, (genreMins.get(gn) || 0) + m);

        const h = Number(g.peakHour ?? 21);
        hourMins[h] = (hourMins[h] || 0) + m;

        const d = new Date(g.lastPlayedTs || Date.now());
        const wd = (d.getDay() + 6) % 7;
        weekdayMins[wd] += m;
      }

      const genres = Array.from(genreMins.entries())
        .map(([name, mins]) => ({ name, mins }))
        .sort((a, b) => b.mins - a.mins);

      return {
        totalMinutes,
        achUnlocked,
        achTotal,
        completedCount,
        platMins,
        statusMins,
        genres,
        hourMins,
        weekdayMins
      };
    }

    function renderAll() {
      const totalVault = state.allGames.length;
      document.getElementById('emptyBanner').classList.toggle('hidden', totalVault > 0);
      document.getElementById('sidebarTotalCount').textContent = fmtNum(totalVault);
      document.getElementById('importVaultCount').textContent = fmtNum(totalVault);

      const globalPlat = { steam: 0, epic: 0, gog: 0, other: 0 };
      for (const g of state.allGames) {
        if (globalPlat[g.platform] !== undefined) globalPlat[g.platform]++;
      }
      document.getElementById('count-steam').textContent = fmtNum(globalPlat.steam);
      document.getElementById('count-epic').textContent = fmtNum(globalPlat.epic);
      document.getElementById('count-gog').textContent = fmtNum(globalPlat.gog);
      document.getElementById('count-other').textContent = fmtNum(globalPlat.other);

      const periodKey = state.period === 'all' ? 'period.collection' : `period.${state.period}`;
      const pLabel = t(periodKey);
      document.getElementById('mobilePeriodSubtitle').textContent = pLabel;
      document.getElementById('desktopPeriodSubtitle').textContent = t('period.filtered', { period: pLabel, count: fmtNum(state.filteredGames.length) });

      const m = computeMetrics(state.filteredGames);

      // KPIs
      document.getElementById('kpiHours').textContent = fmtHours(m.totalMinutes);
      document.getElementById('kpiHoursSub').textContent = t('kpi.minutes', { count: fmtNum(m.totalMinutes) });

      document.getElementById('kpiGames').textContent = fmtNum(state.filteredGames.length);
      document.getElementById('kpiGamesSub').textContent = t('kpi.games');

      document.getElementById('kpiAchievements').textContent = fmtNum(m.achUnlocked);
      const achPct = m.achTotal > 0 ? Math.round((m.achUnlocked / m.achTotal) * 100) : 0;
      document.getElementById('kpiAchPct').textContent = `${achPct}%`;
      document.getElementById('kpiAchievementsSub').textContent = t('kpi.achOf', { count: fmtNum(m.achTotal) });

      document.getElementById('kpiCompleted').textContent = fmtNum(m.completedCount);
      const compPct = state.filteredGames.length > 0 ? Math.round((m.completedCount / state.filteredGames.length) * 100) : 0;
      document.getElementById('kpiCompletedPct').textContent = `${compPct}%`;

      renderPlatformBars(m.platMins, m.totalMinutes);
      renderGenreCapsules(m.genres, m.totalMinutes);
      renderTopGamesOverview(state.filteredGames);
      renderAchievementsOverview(state.filteredGames);
      renderLibraryGrid(state.filteredGames);
      renderGamingClock(m.hourMins);
      renderStatusBreakdown(m.statusMins);
      renderWeekdayBars(m.weekdayMins);
      renderGamerCardCanvas();
    }

    function renderPlatformBars(platMins, totalMins) {
      const container = document.getElementById('platformBarsContainer');
      const entries = Object.entries(PLATFORMS).map(([key, meta]) => ({
        key,
        ...meta,
        mins: platMins[key] || 0,
        pct: totalMins > 0 ? Math.round(((platMins[key] || 0) / totalMins) * 100) : 0
      })).sort((a, b) => b.mins - a.mins);

      container.innerHTML = entries.map(p => `
        <div class="flex flex-col gap-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-white flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${p.color}"></span>
              ${platLabel(p.key)}
            </span>
            <span class="text-zinc-300 font-semibold">${fmtHours(p.mins)} <span class="text-zinc-500">(${p.pct}%)</span></span>
          </div>
          <div class="w-full h-2.5 bg-[#18181c] rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width: ${Math.max(p.mins > 0 ? 3 : 0, p.pct)}%; background-color: ${p.color}"></div>
          </div>
        </div>
      `).join('');
    }

    function renderGenreCapsules(genres, totalMins) {
      const container = document.getElementById('genreCapsulesContainer');
      const top5 = genres.filter(g => g.mins > 0).slice(0, 5);
      if (!top5.length) {
        container.innerHTML = `<div class="text-xs text-zinc-500 py-4 text-center">${t('overview.genreEmpty')}</div>`;
        document.getElementById('genreHighlightSubtitle').textContent = t('overview.genrePrompt');
        return;
      }

      const top = top5[0];
      const share = totalMins > 0 ? Math.round((top.mins / totalMins) * 100) : 0;
      document.getElementById('genreHighlightSubtitle').innerHTML =
        t('overview.genreHighlight', { genre: escapeHTML(top.name), pct: share });

      const maxMins = Math.max(...top5.map(g => g.mins), 1);
      container.innerHTML = top5.map(g => {
        const w = Math.max(28, Math.round((g.mins / maxMins) * 100));
        return `
          <div class="w-full flex items-center">
            <div class="bg-[#E11D48] text-white font-extrabold text-xs px-3.5 py-2 rounded-xl flex items-center justify-between transition-all duration-300" style="width: ${w}%">
              <span class="truncate">${escapeHTML(g.name)}</span>
              <span class="ml-2 text-[11px] opacity-85">${fmtHours(g.mins)}</span>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderTopGamesOverview(games) {
      const container = document.getElementById('overviewTopGamesList');
      const sorted = [...games].sort((a, b) => (b.minutes || 0) - (a.minutes || 0)).slice(0, 6);
      if (!sorted.length) {
        container.innerHTML = `<div class="text-xs text-zinc-500 py-6 text-center">${t('overview.noGames')}</div>`;
        return;
      }

      container.innerHTML = sorted.map((g, idx) => {
        const plat = PLATFORMS[g.platform] || PLATFORMS.other;
        const pct = g.achievementsTotal > 0 ? Math.round((g.achievementsUnlocked / g.achievementsTotal) * 100) : 0;
        return `
          <button data-edit-game="${escapeHTML(String(g.id))}" class="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#18181c]/70 hover:bg-[#202026] border border-transparent hover:border-[#27272a] transition-all text-left group">
            <span class="w-5 text-center font-black text-xs ${idx < 3 ? 'text-[#E11D48]' : 'text-zinc-500'}">${idx + 1}</span>
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-900 text-white font-black text-xs flex items-center justify-center flex-shrink-0 border border-white/10">
              ${escapeHTML(g.title.slice(0, 2).toUpperCase())}
            </div>
            <div class="flex-1 min-w-0">
              <div class="font-bold text-sm text-white truncate group-hover:text-[#E11D48] transition-colors">${escapeHTML(g.title)}</div>
              <div class="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                <span class="px-1.5 py-0.2 rounded text-[10px] font-bold ${plat.badgeBg}">${platLabel(g.platform)}</span>
                <span>${escapeHTML(g.genre || '')}</span>
              </div>
            </div>
            <div class="text-right flex-shrink-0">
              <div class="text-xs font-extrabold text-white">${fmtHours(g.minutes)}</div>
              <div class="text-[11px] text-zinc-400">${g.achievementsUnlocked}/${g.achievementsTotal} (${pct}%)</div>
            </div>
          </button>
        `;
      }).join('');
    }

    function renderAchievementsOverview(games) {
      const container = document.getElementById('overviewAchievementsList');
      const withAch = games.filter(g => (g.achievementsTotal || 0) > 0);
      const sorted = [...withAch].sort((a, b) => {
        const pa = a.achievementsUnlocked / a.achievementsTotal;
        const pb = b.achievementsUnlocked / b.achievementsTotal;
        return pb - pa || b.achievementsUnlocked - a.achievementsUnlocked;
      }).slice(0, 6);

      if (!sorted.length) {
        container.innerHTML = `<div class="text-xs text-zinc-500 py-6 text-center">${t('overview.noAch')}</div>`;
        return;
      }

      container.innerHTML = sorted.map((g, idx) => {
        const pct = Math.min(100, Math.round((g.achievementsUnlocked / g.achievementsTotal) * 100));
        return `
          <div data-edit-game="${escapeHTML(String(g.id))}" class="cursor-pointer p-2.5 rounded-xl bg-[#18181c]/70 hover:bg-[#202026] flex flex-col gap-1.5 transition-colors">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-white truncate"><span class="text-[#E11D48] mr-1.5">#${idx + 1}</span>${escapeHTML(g.title)}</span>
              <span class="font-extrabold text-[#E11D48] ml-2">${g.achievementsUnlocked}/${g.achievementsTotal} (${pct}%)</span>
            </div>
            <div class="w-full h-1.5 bg-[#09090b] rounded-full overflow-hidden">
              <div class="h-full bg-[#E11D48] rounded-full" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderLibraryGrid(games) {
      const container = document.getElementById('libraryGridContainer');
      document.getElementById('libraryCountLabel').textContent = t('library.count', { count: fmtNum(games.length) });

      if (!games.length) {
        container.innerHTML = `<div class="col-span-full text-xs text-zinc-500 py-8 text-center">${t('library.empty')}</div>`;
        return;
      }

      const sorted = [...games].sort((a, b) => {
        if (state.librarySort === 'ach_pct') {
          const pa = a.achievementsTotal > 0 ? a.achievementsUnlocked / a.achievementsTotal : -1;
          const pb = b.achievementsTotal > 0 ? b.achievementsUnlocked / b.achievementsTotal : -1;
          return pb - pa;
        }
        if (state.librarySort === 'recent') return (b.lastPlayedTs || 0) - (a.lastPlayedTs || 0);
        if (state.librarySort === 'title') return a.title.localeCompare(b.title, LANG_LOCALE[currentLang] || 'es');
        return (b.minutes || 0) - (a.minutes || 0);
      });

      container.innerHTML = sorted.map(g => {
        const plat = PLATFORMS[g.platform] || PLATFORMS.other;
        const pct = g.achievementsTotal > 0 ? Math.min(100, Math.round((g.achievementsUnlocked / g.achievementsTotal) * 100)) : 0;
        const stLabel = t(g.status === 'playing' ? 'status.playing' : g.status === 'completed' ? 'status.completed' : g.status === 'backlog' ? 'status.backlog' : 'status.playing');

        return `
          <div data-edit-game="${escapeHTML(String(g.id))}" class="cursor-pointer gv-card-elevated p-4 hover:border-[#3f3f46] flex flex-col gap-3 transition-all">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="font-extrabold text-sm text-white truncate">${escapeHTML(g.title)}</div>
                <div class="flex items-center gap-1.5 flex-wrap mt-1">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${plat.badgeBg}">${platLabel(g.platform)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#121216] border border-[#27272a] text-zinc-300">${stLabel}</span>
                  <span class="text-[11px] text-zinc-400">${escapeHTML(g.genre || '')}</span>
                </div>
              </div>
              <div class="text-right flex-shrink-0">
                <div class="text-base font-black text-[#E11D48]">${fmtHours(g.minutes)}</div>
                <div class="text-[10px] text-zinc-500">${t('library.played')}</div>
              </div>
            </div>

            <div class="flex flex-col gap-1">
              <div class="flex items-center justify-between text-[11px] text-zinc-400">
                <span>${t('library.ach')}</span>
                <span class="font-bold text-white">${g.achievementsUnlocked} / ${g.achievementsTotal} (${pct}%)</span>
              </div>
              <div class="w-full h-1.5 bg-[#09090b] rounded-full overflow-hidden">
                <div class="h-full bg-[#E11D48] rounded-full" style="width: ${pct}%"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderGamingClock(hourMins) {
      const svg = document.getElementById('gamingClockSvg');
      const cx = 160, cy = 160, innerR = 44, maxOuterR = 145;
      const maxVal = Math.max(...hourMins, 1);

      let peakH = 0, peakV = 0;
      hourMins.forEach((v, h) => { if (v > peakV) { peakV = v; peakH = h; } });
      document.getElementById('clockPeakSubtitle').innerHTML =
        t('charts.clockPeak', { hour: peakH.toString().padStart(2, '0'), time: fmtHours(peakV) });

      let content = '';
      [75, 110, 145].forEach(r => {
        content += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#27272a" stroke-width="1" stroke-dasharray="3 3" />`;
      });

      const slice = (2 * Math.PI) / 24;
      const gap = 0.025;
      for (let h = 0; h < 24; h++) {
        const val = hourMins[h] || 0;
        const ratio = val / maxVal;
        const outerR = innerR + 12 + ratio * (maxOuterR - innerR - 12);
        const a1 = -Math.PI / 2 + h * slice + gap / 2;
        const a2 = -Math.PI / 2 + (h + 1) * slice - gap / 2;
        const x1 = cx + innerR * Math.cos(a1), y1 = cy + innerR * Math.sin(a1);
        const x2 = cx + outerR * Math.cos(a1), y2 = cy + outerR * Math.sin(a1);
        const x3 = cx + outerR * Math.cos(a2), y3 = cy + outerR * Math.sin(a2);
        const x4 = cx + innerR * Math.cos(a2), y4 = cy + innerR * Math.sin(a2);
        const d = `M ${x1.toFixed(2)} ${y1.toFixed(2)} L ${x2.toFixed(2)} ${y2.toFixed(2)} A ${outerR.toFixed(2)} ${outerR.toFixed(2)} 0 0 1 ${x3.toFixed(2)} ${y3.toFixed(2)} L ${x4.toFixed(2)} ${y4.toFixed(2)} A ${innerR} ${innerR} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
        content += `<path d="${d}" fill="${val === 0 ? '#27272a' : '#E11D48'}" fill-opacity="${val === 0 ? 0.15 : (0.45 + ratio * 0.55).toFixed(2)}" class="clock-wedge" data-clock-hour="${h}" data-clock-mins="${val}" />`;
      }

      content += `
        <circle cx="${cx}" cy="${cy}" r="${innerR - 2}" fill="#09090b" stroke="#27272a" stroke-width="1.5" />
        <text x="${cx}" y="${cy - 24}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">0</text>
        <text x="${cx + 26}" y="${cy + 4}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">6</text>
        <text x="${cx}" y="${cy + 31}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">12</text>
        <text x="${cx - 25}" y="${cy + 4}" text-anchor="middle" fill="#a1a1aa" font-size="11" font-weight="800">18</text>
        <circle cx="${cx}" cy="${cy}" r="3" fill="#E11D48" />
      `;
      svg.innerHTML = content;
    }

    window.showClockHour = function(h, mins) {
      const next = (h + 1) % 24;
      document.getElementById('clockHoverInfo').innerHTML =
        t('charts.clockDetail', { range: `${h.toString().padStart(2, '0')}:00 - ${next.toString().padStart(2, '0')}:00h`, time: fmtHours(mins) });
    };

    function renderStatusBreakdown(statusMins) {
      const container = document.getElementById('statusBreakdownContainer');
      const items = [
        { key: 'playing', label: t('status.playingChart'), color: '#E11D48' },
        { key: 'completed', label: t('status.completedPlural'), color: '#38bdf8' },
        { key: 'backlog', label: t('status.backlogChart'), color: '#fbbf24' }
      ];
      container.innerHTML = items.map(it => `
        <div class="gv-card-elevated p-3.5 flex flex-col gap-1">
          <span class="text-[11px] font-bold text-zinc-400">${it.label}</span>
          <span class="text-lg font-black" style="color: ${it.color}">${fmtHours(statusMins[it.key] || 0)}</span>
        </div>
      `).join('');
    }

    function renderWeekdayBars(weekdayMins) {
      const container = document.getElementById('weekdayBarsContainer');
      const names = t('charts.weekdays');
      const maxVal = Math.max(...weekdayMins, 1);
      container.innerHTML = weekdayMins.map((m, i) => {
        const pct = Math.max(8, Math.round((m / maxVal) * 100));
        return `
          <div class="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
            <span class="text-[10px] font-bold text-zinc-400">${fmtHours(m)}</span>
            <div class="w-full max-w-[34px] bg-[#E11D48] rounded-t-lg transition-all" style="height: ${pct}%"></div>
            <span class="text-[11px] font-bold text-zinc-400">${names[i]}</span>
          </div>
        `;
      }).join('');
    }

    // TARJETA GAMER CANVAS HD
    function drawRoundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function truncateText(ctx, text, maxW) {
      let s = String(text || '');
      if (ctx.measureText(s).width <= maxW) return s;
      while (s.length > 0 && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
      return s + '…';
    }

    function renderGamerCardCanvas() {
      const canvas = document.getElementById('gamerCardCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const isStory = state.card.format === 'story';
      const W = 1080, H = isStory ? 1920 : 1080;
      canvas.width = W;
      canvas.height = H;
      document.getElementById('cardDimensionsBadge').textContent = `${W} × ${H} px`;

      const themes = {
        crimson: { top: '#2a080f', mid: '#09090b', bot: '#4c0519', accent: '#E11D48', card: 'rgba(24,24,28,0.88)', border: 'rgba(225,29,72,0.35)' },
        neon:    { top: '#2e1065', mid: '#09090b', bot: '#4c1d95', accent: '#c084fc', card: 'rgba(24,24,28,0.88)', border: 'rgba(192,132,252,0.35)' },
        gold:    { top: '#451a03', mid: '#09090b', bot: '#78350f', accent: '#fbbf24', card: 'rgba(24,24,28,0.88)', border: 'rgba(251,191,36,0.35)' }
      };
      const T = themes[state.card.theme] || themes.crimson;

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, T.top);
      grad.addColorStop(0.5, T.mid);
      grad.addColorStop(1, T.bot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const pad = 72;
      const topY = isStory ? 96 : 64;
      ctx.fillStyle = T.accent;
      ctx.beginPath();
      ctx.arc(pad + 26, topY + 26, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('GameVault', pad + 68, topY + 38);

      const m = computeMetrics(state.filteredGames);
      const topGames = [...state.filteredGames].sort((a, b) => (b.minutes || 0) - (a.minutes || 0)).slice(0, 5);

      if (state.card.mode === 'summary' && topGames.length > 0) {
        const hero = topGames[0];
        const heroY = isStory ? 250 : 175;
        drawRoundRect(ctx, pad, heroY, W - pad * 2, isStory ? 340 : 220, 32);
        ctx.fillStyle = T.card;
        ctx.fill();
        ctx.strokeStyle = T.accent;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = T.accent;
        ctx.font = '900 22px Inter, system-ui, sans-serif';
        ctx.fillText(t('canvas.mostPlayed'), pad + 38, heroY + 56);

        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${isStory ? 64 : 46}px Inter, system-ui, sans-serif`;
        ctx.fillText(truncateText(ctx, hero.title, W - pad * 2 - 76), pad + 38, heroY + (isStory ? 142 : 108));

        ctx.fillStyle = '#a1a1aa';
        ctx.font = '700 28px Inter, system-ui, sans-serif';
        ctx.fillText(t('canvas.heroMeta', { hours: fmtHours(hero.minutes), unlocked: hero.achievementsUnlocked, total: hero.achievementsTotal, platform: platLabel(hero.platform) }), pad + 38, heroY + (isStory ? 215 : 165));

        const gridY = heroY + (isStory ? 385 : 250);
        const gap = 24;
        const bw = (W - pad * 2 - gap) / 2;
        const bh = isStory ? 220 : 145;
        const achPct = m.achTotal > 0 ? Math.round((m.achUnlocked / m.achTotal) * 100) : 0;

        const boxes = [
          { v: fmtHours(m.totalMinutes), l: t('canvas.hours') },
          { v: `${fmtNum(m.achUnlocked)} (${achPct}%)`, l: t('canvas.achs') },
          { v: fmtNum(state.filteredGames.length), l: t('canvas.games') },
          { v: fmtNum(m.completedCount), l: t('canvas.completed') }
        ];

        boxes.forEach((b, idx) => {
          const c = idx % 2, r = Math.floor(idx / 2);
          const bx = pad + c * (bw + gap), by = gridY + r * (bh + gap);
          drawRoundRect(ctx, bx, by, bw, bh, 28);
          ctx.fillStyle = T.card;
          ctx.fill();
          ctx.strokeStyle = T.border;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = T.accent;
          ctx.font = `900 ${isStory ? 50 : 38}px Inter, system-ui, sans-serif`;
          ctx.fillText(truncateText(ctx, b.v, bw - 56), bx + 32, by + (isStory ? 104 : 70));

          ctx.fillStyle = '#a1a1aa';
          ctx.font = '800 20px Inter, system-ui, sans-serif';
          ctx.fillText(b.l, bx + 32, by + (isStory ? 160 : 114));
        });
      } else {
        const titleY = isStory ? 240 : 175;
        ctx.fillStyle = '#ffffff';
        ctx.font = `900 ${isStory ? 58 : 44}px Inter, system-ui, sans-serif`;
        ctx.fillText(t('canvas.top5'), pad, titleY);

        const startY = titleY + 42;
        const rowH = isStory ? 185 : 115;
        const rowGap = 20;

        topGames.forEach((g, idx) => {
          const ry = startY + idx * (rowH + rowGap);
          drawRoundRect(ctx, pad, ry, W - pad * 2, rowH, 24);
          ctx.fillStyle = T.card;
          ctx.fill();
          ctx.strokeStyle = idx === 0 ? T.accent : 'rgba(255,255,255,0.08)';
          ctx.lineWidth = idx === 0 ? 3 : 1.5;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.fillStyle = idx < 3 ? T.accent : '#a1a1aa';
          ctx.font = '900 38px Inter, system-ui, sans-serif';
          ctx.fillText(`#${idx + 1}`, pad + 28, ry + rowH * 0.62);

          ctx.fillStyle = '#ffffff';
          ctx.font = '800 32px Inter, system-ui, sans-serif';
          ctx.fillText(truncateText(ctx, g.title, W - pad * 2 - 330), pad + 115, ry + rowH * 0.48);

          ctx.fillStyle = '#a1a1aa';
          ctx.font = '600 22px Inter, system-ui, sans-serif';
          ctx.fillText(t('canvas.rowMeta', { platform: platLabel(g.platform), unlocked: g.achievementsUnlocked, total: g.achievementsTotal }), pad + 115, ry + rowH * 0.80);

          ctx.textAlign = 'right';
          ctx.fillStyle = T.accent;
          ctx.font = '900 32px Inter, system-ui, sans-serif';
          ctx.fillText(fmtHours(g.minutes), W - pad - 28, ry + rowH * 0.62);
          ctx.textAlign = 'left';
        });
      }

      const footY = H - (isStory ? 120 : 76);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 24px Inter, system-ui, sans-serif';
      ctx.fillText(t('canvas.footer', { hours: fmtHours(m.totalMinutes), achs: fmtNum(m.achUnlocked) }), pad, footY);

      ctx.textAlign = 'right';
      ctx.fillStyle = T.accent;
      ctx.font = '900 24px Inter, system-ui, sans-serif';
      ctx.fillText('gamevault.local', W - pad, footY);
    }

    // MODAL ALTA / EDICIÓN DE JUEGO
    window.openEditGameModal = function(gameId = null) {
      const modal = document.getElementById('gameEditorModal');
      const deleteBtn = document.getElementById('deleteGameBtn');
      const titleEl = document.getElementById('gameEditorTitle');

      if (gameId) {
        const g = state.allGames.find(x => x.id === gameId);
        if (!g) return;
        titleEl.textContent = t('modal.edit');
        document.getElementById('editGameId').value = g.id;
        document.getElementById('gameTitleInput').value = g.title;
        document.getElementById('gamePlatformSelect').value = g.platform;
        document.getElementById('gameStatusSelect').value = g.status;
        document.getElementById('gameHoursInput').value = ((g.minutes || 0) / 60).toFixed(1);
        document.getElementById('gameGenreInput').value = g.genre || '';
        document.getElementById('gameAchUnlockedInput').value = g.achievementsUnlocked || 0;
        document.getElementById('gameAchTotalInput').value = g.achievementsTotal || 0;
        deleteBtn.classList.remove('hidden');
        deleteBtn.onclick = async () => {
          await vault.deleteGame(g.id);
          state.allGames = await vault.getAll();
          modal.classList.add('hidden');
          applyFiltersAndRender();
          showToast(t('toast.deleted'));
        };
      } else {
        titleEl.textContent = t('modal.title');
        document.getElementById('editGameId').value = '';
        document.getElementById('gameTitleInput').value = '';
        document.getElementById('gamePlatformSelect').value = 'steam';
        document.getElementById('gameStatusSelect').value = 'playing';
        document.getElementById('gameHoursInput').value = '0';
        document.getElementById('gameGenreInput').value = '';
        document.getElementById('gameAchUnlockedInput').value = '0';
        document.getElementById('gameAchTotalInput').value = '0';
        deleteBtn.classList.add('hidden');
      }
      modal.classList.remove('hidden');
    };

    async function processFiles(fileList) {
      const files = Array.from(fileList || []);
      if (!files.length) return;

      const box = document.getElementById('importProgressBox');
      const lbl = document.getElementById('importStatusLabel');
      const pctEl = document.getElementById('importPercentLabel');
      const fillEl = document.getElementById('importProgressFill');
      const logEl = document.getElementById('importSummaryLog');
      box.classList.remove('hidden');

      let collected = [];
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const pct = Math.round((i / files.length) * 85);
        lbl.textContent = t('import.reading', { name: f.name });
        pctEl.textContent = `${pct}%`;
        fillEl.style.width = `${pct}%`;

        try {
          const text = await f.text();
          let raw = [];
          if (f.name.toLowerCase().endsWith('.csv')) raw = parseCSV(text);
          else {
            const parsed = JSON.parse(text);
            raw = extractRawGames(parsed);
          }
          collected = collected.concat(normalizeGameRecords(raw));
        } catch (err) {
          showToast(t('toast.readError', { name: f.name }), 'error');
        }
      }

      if (collected.length > 0) {
        await vault.upsertMany(collected);
        state.allGames = await vault.getAll();
        applyFiltersAndRender();
      }
      pctEl.textContent = '100%';
      fillEl.style.width = '100%';
      lbl.textContent = t('import.done');
      logEl.textContent = t('import.log', { count: fmtNum(collected.length) });
      showToast(t('toast.synced', { count: fmtNum(collected.length) }));
    }

    function switchTab(tab) {
      state.activeTab = tab;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.add('hidden');
        p.classList.remove('flex');
      });
      const el = document.getElementById(`tab-${tab}`);
      if (el) {
        el.classList.remove('hidden');
        el.classList.add('flex');
      }
      document.getElementById('desktopPageTitle').textContent = t('tabTitle.' + tab) || 'GameVault';
      if (tab === 'cardgen') renderGamerCardCanvas();
    }

    function showToast(msg, type = 'ok') {
      const box = document.getElementById('toastBox');
      const el = document.createElement('div');
      el.className = `${type === 'error' ? 'bg-red-600 text-white' : 'bg-[#E11D48] text-white'} px-4 py-2.5 rounded-xl font-extrabold text-xs shadow-xl`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2800);
    }

    window.addEventListener('DOMContentLoaded', async () => {
      applyLanguage(currentLang);
      await vault.open();
      state.allGames = await vault.getAll();
      applyFiltersAndRender();

      document.getElementById('langSelect').addEventListener('change', (e) => {
        applyLanguage(e.target.value);
        applyFiltersAndRender();
      });

      document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
      document.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.jump)));
      document.getElementById('goToImportQuickBtn').addEventListener('click', () => switchTab('import'));
      document.getElementById('goToAddQuickBtn').addEventListener('click', () => openEditGameModal(null));

      document.querySelectorAll('.plat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.plat-pill').forEach(p => {
            p.classList.remove('active', 'bg-[#E11D48]', 'text-white', 'font-bold');
            p.classList.add('bg-[#18181c]', 'border', 'border-[#27272a]', 'text-zinc-300', 'font-semibold');
          });
          pill.classList.add('active', 'bg-[#E11D48]', 'text-white', 'font-bold');
          pill.classList.remove('bg-[#18181c]', 'border', 'border-[#27272a]', 'text-zinc-300', 'font-semibold');
          state.platform = pill.dataset.platform;
          applyFiltersAndRender();
        });
      });

      document.getElementById('statusFilterSelect').addEventListener('change', (e) => {
        state.status = e.target.value;
        applyFiltersAndRender();
      });

      document.getElementById('periodSelect').addEventListener('change', (e) => {
        state.period = e.target.value;
        applyFiltersAndRender();
      });

      const searchInput = document.getElementById('searchInput');
      const clearBtn = document.getElementById('clearSearchBtn');
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        clearBtn.classList.toggle('hidden', !state.searchQuery);
        applyFiltersAndRender();
      });
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        clearBtn.classList.add('hidden');
        applyFiltersAndRender();
      });

      document.getElementById('librarySortSelect').addEventListener('change', (e) => {
        state.librarySort = e.target.value;
        renderAll();
      });

      document.getElementById('openQuickAddSidebarBtn').addEventListener('click', () => openEditGameModal(null));
      document.getElementById('mobileQuickAddBtn').addEventListener('click', () => openEditGameModal(null));
      document.getElementById('openQuickAddLibBtn').addEventListener('click', () => openEditGameModal(null));
      document.getElementById('openAddGameFormBtn').addEventListener('click', () => openEditGameModal(null));

      const editorModal = document.getElementById('gameEditorModal');
      document.getElementById('closeGameEditorBtn').addEventListener('click', () => editorModal.classList.add('hidden'));
      document.getElementById('cancelGameEditorBtn').addEventListener('click', () => editorModal.classList.add('hidden'));

      document.getElementById('gameEditorForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('gameTitleInput').value.trim();
        if (!title) return;
        const platform = document.getElementById('gamePlatformSelect').value;
        const existingId = document.getElementById('editGameId').value;
        const hours = Number(document.getElementById('gameHoursInput').value || 0);
        const achU = Math.max(0, Math.round(Number(document.getElementById('gameAchUnlockedInput').value || 0)));
        const achT = Math.max(achU, Math.round(Number(document.getElementById('gameAchTotalInput').value || 0)));

        const record = {
          id: existingId || makeGameId(platform, title),
          title,
          platform,
          status: document.getElementById('gameStatusSelect').value,
          minutes: Math.round(Math.max(0, hours) * 60),
          genre: document.getElementById('gameGenreInput').value.trim(),
          achievementsUnlocked: achU,
          achievementsTotal: achT,
          lastPlayedTs: Date.now(),
          peakHour: new Date().getHours()
        };

        await vault.upsertMany([record]);
        state.allGames = await vault.getAll();
        editorModal.classList.add('hidden');
        applyFiltersAndRender();
        showToast(existingId ? t('toast.updated') : t('toast.added'));
      });

      const dropZone = document.getElementById('dropZone');
      const fileInput = document.getElementById('fileInput');
      dropZone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => processFiles(e.target.files));
      dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('border-[#E11D48]'); });
      dropZone.addEventListener('dragleave', () => dropZone.classList.remove('border-[#E11D48]'));
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('border-[#E11D48]');
        if (e.dataTransfer.files.length) processFiles(e.dataTransfer.files);
      });

      document.getElementById('downloadTemplateJsonBtn').addEventListener('click', () => {
        const tpl = [
          { title: '', platform: 'steam', hours: 0, achievementsUnlocked: 0, achievementsTotal: 0, status: 'playing', genre: '' }
        ];
        const blob = new Blob([JSON.stringify(tpl, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gamevault-plantilla.json';
        a.click();
        URL.revokeObjectURL(url);
      });

      document.getElementById('exportBackupBtn').addEventListener('click', () => {
        if (!state.allGames.length) { showToast(t('toast.empty'), 'error'); return; }
        const blob = new Blob([JSON.stringify(state.allGames, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gamevault-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast(t('toast.backup'));
      });

      const clearModal = document.getElementById('confirmClearModal');
      document.getElementById('openClearConfirmBtn').addEventListener('click', () => clearModal.classList.remove('hidden'));
      document.getElementById('cancelClearBtn').addEventListener('click', () => clearModal.classList.add('hidden'));
      document.getElementById('confirmClearBtn').addEventListener('click', async () => {
        await vault.clear();
        state.allGames = [];
        state.filteredGames = [];
        clearModal.classList.add('hidden');
        applyFiltersAndRender();
        showToast(t('toast.cleared'));
      });

      document.querySelectorAll('.cmode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.card.mode = btn.dataset.cmode;
          document.querySelectorAll('.cmode-btn').forEach(b => {
            const act = b === btn;
            b.classList.toggle('bg-[#E11D48]', act);
            b.classList.toggle('text-white', act);
            b.classList.toggle('font-extrabold', act);
            b.classList.toggle('bg-[#18181c]', !act);
            b.classList.toggle('border', !act);
            b.classList.toggle('border-[#27272a]', !act);
            b.classList.toggle('text-zinc-300', !act);
          });
          renderGamerCardCanvas();
        });
      });

      document.querySelectorAll('.cformat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.card.format = btn.dataset.cformat;
          document.querySelectorAll('.cformat-btn').forEach(b => {
            const act = b === btn;
            b.classList.toggle('bg-[#E11D48]', act);
            b.classList.toggle('text-white', act);
            b.classList.toggle('font-extrabold', act);
            b.classList.toggle('bg-[#18181c]', !act);
            b.classList.toggle('border', !act);
            b.classList.toggle('border-[#27272a]', !act);
            b.classList.toggle('text-zinc-300', !act);
          });
          renderGamerCardCanvas();
        });
      });

      document.querySelectorAll('.ctheme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.card.theme = btn.dataset.ctheme;
          document.querySelectorAll('.ctheme-btn').forEach(b => {
            const act = b === btn;
            b.classList.toggle('border-2', act);
            b.classList.toggle('border-[#E11D48]', act);
            b.classList.toggle('text-white', act);
            b.classList.toggle('border', !act);
            b.classList.toggle('border-[#27272a]', !act);
            b.classList.toggle('text-zinc-300', !act);
          });
          renderGamerCardCanvas();
        });
      });

      document.getElementById('downloadCardBtn').addEventListener('click', () => {
        const c = document.getElementById('gamerCardCanvas');
        const a = document.createElement('a');
        a.download = `gamevault-${state.card.mode}-${state.card.format}.png`;
        a.href = c.toDataURL('image/png');
        a.click();
        showToast(t('toast.card'));
      });

      document.getElementById('shareCardBtn').addEventListener('click', () => {
        const c = document.getElementById('gamerCardCanvas');
        c.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], 'gamevault-card.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try { await navigator.share({ title: t('share.title'), files: [file] }); }
            catch (e) {}
          } else {
            const a = document.createElement('a');
            a.download = 'gamevault-card.png';
            a.href = URL.createObjectURL(blob);
            a.click();
          }
        }, 'image/png');
      });
    });

    // Acciones de las listas generadas (sin atributos on* en el HTML)
    document.addEventListener('click', (event) => {
      for (let el = event.target instanceof Element ? event.target : null; el; el = el.parentElement) {
        if (el.dataset.editGame !== undefined) window.openEditGameModal(el.dataset.editGame);
        if (el.dataset.clockHour !== undefined) window.showClockHour(Number(el.dataset.clockHour), Number(el.dataset.clockMins));
      }
    });

    document.addEventListener('mouseover', (event) => {
      const el = event.target instanceof Element ? event.target.closest('[data-clock-hour]') : null;
      if (!el || (event.relatedTarget instanceof Node && el.contains(event.relatedTarget))) return;
      window.showClockHour(Number(el.dataset.clockHour), Number(el.dataset.clockMins));
    });
