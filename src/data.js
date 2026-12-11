const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Kene John',
  short: 'KJ',
  role: 'Junior software developer',
  age: 19,
  education: 'MBO 4 Software Development · 2e jaar',
  email: 'kenechijohn10@gmail.com',
  github: 'https://github.com/John07-Coder',
}

export const nav = [
  { href: '#over', label: 'Over' },
  { href: '#projecten', label: 'Projecten' },
  { href: '#stack', label: 'Stack' },
  { href: '#richting', label: 'Richting' },
]

export const projects = [
  {
    title: 'Kapsalon De Knip',
    summary:
      'Website voor een kapsalon. Een klant kiest een vrije dag en een tijdslot van 30 minuten, tot 30 dagen vooruit. Na het boeken volgt een bevestiging op het scherm en per e-mail. De kapper ziet de agenda, openstaande aanvragen en de verwachte omzet, en kan een afspraak bevestigen, annuleren of herstellen.',
    github: 'https://github.com/John07-Coder/kapper-app',
    tags: ['Laravel', 'Livewire', 'Tailwind CSS'],
    shots: [
      {
        src: asset('projects/kapper/home.png'),
        alt: 'Homepage van Kapsalon De Knip met tarief, openingstijden en een knop om een afspraak te maken',
        label: 'Homepage',
      },
      {
        src: asset('projects/kapper/afspraak.png'),
        alt: 'Boekingspagina waarop een klant een datum, een tijdslot en contactgegevens kiest',
        label: 'Afspraak maken',
      },
      {
        src: asset('projects/kapper/over-ons.png'),
        alt: 'Over-ons-pagina van de salon met duur van 30 minuten en een tarief van 25 euro',
        label: 'Over ons',
      },
    ],
  },
  {
    title: 'Ticket-Systeem',
    summary:
      'Helpdesk voor IT-meldingen. Medewerkers maken een ticket, agents en admins werken de wachtrij af. Een medewerker ziet alleen eigen tickets. Een agent kan een niet-toegewezen ticket overnemen en een interne notitie plaatsen. Een admin wijst tickets toe en mag alles bewerken of verwijderen.',
    github: 'https://github.com/John07-Coder/Ticket-Systeem',
    tags: ['Laravel', 'PHP', 'Rollen'],
    shots: [
      {
        src: asset('projects/tickets/dashboard.png'),
        alt: 'Dashboard met aantallen open, in behandeling, gesloten en niet-toegewezen tickets',
        label: 'Dashboard',
      },
      {
        src: asset('projects/tickets/tickets.png'),
        alt: 'Ticketbord met eigen tickets links en tickets van anderen rechts, gefilterd op status',
        label: 'Overzicht',
      },
      {
        src: asset('projects/tickets/ticket.png'),
        alt: 'Ticketpagina met beschrijving, details, reacties en een veld voor een interne notitie',
        label: 'Ticket',
      },
      {
        src: asset('projects/tickets/aanmaken.png'),
        alt: 'Formulier om een nieuw ticket aan te maken met titel, categorie, prioriteit en status',
        label: 'Nieuw ticket',
      },
    ],
  },
  {
    title: 'GeldGrip',
    summary:
      'Persoonlijk financieel dashboard. Je houdt netto-inkomen, vaste lasten en losse uitgaven bij, en stelt per categorie een maandbudget in. De app waarschuwt als een budget bijna op is of wordt overschreden. Een voorspelling toont het verwachte overschot over 3, 6 of 12 maanden. In de simulator probeer je een ander inkomen of extra lasten uit, zonder je opgeslagen gegevens te wijzigen.',
    github: 'https://github.com/John07-Coder/GeldGrip',
    tags: ['Laravel', 'Tailwind CSS', 'Chart.js'],
    shots: [
      {
        src: asset('projects/geldgrip/dashboard.jpg'),
        alt: 'Vernieuwd GeldGrip-overzicht met oranje resterend budget, netto-inkomen, vaste lasten, losse uitgaven en ronde snelacties',
        label: 'Dashboard',
      },
      {
        src: asset('projects/geldgrip/budgetten.jpg'),
        alt: 'Budgetten per categorie met voortgangsbalken en een waarschuwing dat Kleding het budget overschrijdt',
        label: 'Budgetten',
      },
      {
        src: asset('projects/geldgrip/voorspelling.jpg'),
        alt: 'Financiële voorspelling over zes maanden met een lijngrafiek van het verwachte overschot',
        label: 'Voorspelling',
      },
      {
        src: asset('projects/geldgrip/simulator.jpg'),
        alt: 'Budgetsimulator waarin een hoger inkomen wordt uitgeprobeerd, met een live vergelijking van het resterende budget',
        label: 'Simulator',
      },
    ],
  },
  {
    title: 'SplitPay',
    summary:
      'Deel een rekening met een groep. Iedereen ziet dezelfde uitgaven, in euro’s. Je verdeelt gelijk of handmatig, en de app rekent uit wie nog moet betalen. Een herinnering gaat alleen over een openstaande schuld in die groep. Op een telefoon filter je uitgaven op wie betaalde en op een datum.',
    github: 'https://splitpay.kenejohn.com',
    linkLabel: 'Open de app',
    tags: ['C#', 'ASP.NET', 'SQLite'],
    shots: [
      {
        src: asset('projects/splitpay/intro.png'),
        alt: 'Introductie van SplitPay met de tekst Houd bij wie wat betaalde en knoppen om een account te maken of in te loggen',
        label: 'Intro',
      },
      {
        src: asset('projects/splitpay/groep.png'),
        alt: 'Groep Weekend Antwerpen in het lichte thema, met een saldo van 65 euro dat je terugkrijgt',
        label: 'Groep',
      },
      {
        src: asset('projects/splitpay/verdeling.png'),
        alt: 'Gelijke verdeling vóór het opslaan, met 32,50 euro voor Noor, Sam en Alex',
        label: 'Verdeling',
      },
      {
        src: asset('projects/splitpay/filters.png'),
        alt: 'Filters op een telefoon in het lichte thema, om uitgaven te beperken op wie betaalde en op een datum',
        label: 'Filters',
      },
    ],
  },
]

export const skills = [
  {
    name: 'PHP / Laravel',
    tag: 'Backend',
    note: 'Webapps, routes, databases en API’s bouwen.',
  },
  {
    name: 'React',
    tag: 'Frontend',
    note: 'Componenten, state en moderne interfaces.',
  },
  {
    name: 'HTML / CSS',
    tag: 'Fundament',
    note: 'Strakke, toegankelijke layouts vanaf nul.',
  },
  {
    name: '.NET',
    tag: 'Aan het leren',
    note: 'C# en het Microsoft-ecosysteem in de praktijk.',
  },
]

export const directions = [
  {
    kicker: '01',
    title: 'Cybersecurity',
    text: 'Ik vind het interessant hoe een app weerstand biedt aan misbruik. Wie mag inloggen, wie welke gegevens ziet, hoe een sessie beschermd blijft, en wat je vastlegt als iemand iets probeert wat niet mag.',
  },
  {
    kicker: '02',
    title: 'Cloud',
    text: 'Mij boeit de laag waar software online blijft. Hoe je een app publiceert, een update uitrolt zonder dat gebruikers er last van hebben, en hoe je merkt dat iets traag wordt of omvalt voordat een klant dat doet.',
  },
]
