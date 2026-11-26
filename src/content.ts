// Veškerý text stránky na jednom místě. Uprav tady, nikde jinde.
// All page copy lives here. Edit this file, nothing else.

export const locales = ["cs", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type Project = {
  name: string;
  what: string;
  detail: string;
  stack: string;
  status: string;
  url?: string;
  urlLabel?: string;
};

type Dictionary = {
  meta: { title: string; description: string };
  nav: { about: string; projects: string; contact: string; switchTo: string };
  hero: { statement: string; gloss: string; intro: string };
  about: { heading: string; paragraphs: string[] };
  projects: { heading: string; items: Project[]; stackLabel: string };
  contact: {
    heading: string;
    lead: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    errorInvalid: string;
    errorServer: string;
  };
  footer: { views: string; github: string };
};

const GITHUB = "https://github.com/Varmolord";

export const links = { github: GITHUB };

export const dictionaries: Record<Locale, Dictionary> = {
  cs: {
    meta: {
      title: "Adam Petrželka – technická dokumentace a vývoj",
      description:
        "Píšu dokumentaci k API a návody pro uživatele. Po večerech stavím vlastní aplikace a mody.",
    },
    nav: { about: "O mně", projects: "Projekty", contact: "Kontakt", switchTo: "English" },
    hero: {
      statement: "Píšu dokumentaci, které lidé rozumí.",
      gloss: "I write documentation people understand.",
      intro:
        "Jsem Adam Petrželka. V Packetě píšu dokumentaci k API pro vývojáře a návody pro klienty, česky i anglicky. Po práci stavím vlastní aplikace a mody do her.",
    },
    about: {
      heading: "O mně",
      paragraphs: [
        "Pracuji na pomezí vývoje a psaní. Každý den překládám technické detaily do textu, podle kterého vývojář napojí API napoprvé a klient zvládne nastavení bez volání na podporu.",
        "Programuji na solidní úrovni – TypeScript, Next.js, Supabase a Java. Díky tomu dokumentaci píšu z kódu, ne z odhadu, a vlastní projekty dotahuji až do nasazení.",
      ],
    },
    projects: {
      heading: "Projekty",
      stackLabel: "Technologie",
      items: [
        {
          name: "Finance app",
          what: "Měsíční rozpočet s AI asistentem Kasíkem.",
          detail:
            "Webová aplikace, kam si každý měsíc zapíšeš příjmy a výdaje a uvidíš, kolik můžeš odložit nebo investovat. Asistent Kasík vidí přehled a umí položky přidat, upravit i smazat.",
          stack: "Next.js, TypeScript, Supabase, Vercel",
          status: "V provozu",
          url: "https://finance-app-rust-eight.vercel.app",
          urlLabel: "Otevřít aplikaci",
        },
        {
          name: "Mody pro Hytale",
          what: "Herní mody publikované na CurseForge.",
          detail:
            "Pluginy pro Hytale, mezi nimi HyWeaponVariants. Vznikly pro early access a teď je převádím na verzi 0.7.",
          stack: "Java, Gradle",
          status: "Aktualizuji na 0.7",
        },
        {
          name: "Stream clipper",
          what: "Z živých streamů dělá krátká videa s titulky.",
          detail:
            "Sleduje streamy na Twitchi, YouTube a Kicku, pozná nejzajímavější momenty a vystřihne z nich krátká videa s titulky. Ze zásobníku hotových klipů pak stačí vybrat a stáhnout.",
          stack: "Desktopová aplikace pro Windows, open-source AI",
          status: "Ve vývoji",
        },
        {
          name: "Dokumentace k API",
          what: "Návody a vývojářská dokumentace k API Packety.",
          detail:
            "Návody ke klientské sekci pro netechnické uživatele, vývojářská dokumentace k API a interní nástroje pro podporu. Vše ve dvou jazycích.",
          stack: "Technické psaní, REST API, čeština a angličtina",
          status: "Moje práce",
        },
      ],
    },
    contact: {
      heading: "Kontakt",
      lead: "Napiš mi k projektu, k dokumentaci nebo jen tak. Odpovím na e-mail, který vyplníš.",
      name: "Jméno",
      email: "E-mail",
      message: "Zpráva",
      send: "Odeslat zprávu",
      sending: "Odesílám…",
      sent: "Zpráva odeslána. Ozvu se ti na zadaný e-mail.",
      errorInvalid: "Vyplň jméno, platný e-mail a zprávu (aspoň 10 znaků).",
      errorServer: "Zprávu se nepodařilo uložit. Zkus to za chvíli znovu.",
    },
    footer: {
      views: "Zobrazení stránky: {n}",
      github: "GitHub",
    },
  },
  en: {
    meta: {
      title: "Adam Petrželka – technical writing and development",
      description:
        "I write API documentation and user guides. In the evenings I build my own apps and game mods.",
    },
    nav: { about: "About", projects: "Projects", contact: "Contact", switchTo: "Čeština" },
    hero: {
      statement: "I write documentation people understand.",
      gloss: "Píšu dokumentaci, které lidé rozumí.",
      intro:
        "I'm Adam Petrželka. At Packeta I write API documentation for developers and guides for clients, in Czech and English. After work I build my own apps and game mods.",
    },
    about: {
      heading: "About",
      paragraphs: [
        "I work where development meets writing. Every day I turn technical detail into text that lets a developer integrate an API on the first try and a client finish setup without calling support.",
        "I code at a solid level – TypeScript, Next.js, Supabase and Java. That means I write docs from the code rather than from guesses, and I take my own projects all the way to deployment.",
      ],
    },
    projects: {
      heading: "Projects",
      stackLabel: "Built with",
      items: [
        {
          name: "Finance app",
          what: "A monthly budget with an AI assistant called Kasík.",
          detail:
            "A web app where you log each month's income and expenses and see how much you can save or invest. Kasík sees your overview and can add, edit or delete entries.",
          stack: "Next.js, TypeScript, Supabase, Vercel",
          status: "Live",
          url: "https://finance-app-rust-eight.vercel.app",
          urlLabel: "Open the app",
        },
        {
          name: "Hytale mods",
          what: "Game mods published on CurseForge.",
          detail:
            "Plugins for Hytale, including HyWeaponVariants. Built for early access and now being updated to release 0.7.",
          stack: "Java, Gradle",
          status: "Updating to 0.7",
        },
        {
          name: "Stream clipper",
          what: "Turns live streams into captioned short videos.",
          detail:
            "Watches streams on Twitch, YouTube and Kick, spots the best moments and cuts them into captioned shorts. You pick and download from a bank of finished clips.",
          stack: "Windows desktop app, open-source AI",
          status: "In development",
        },
        {
          name: "API documentation",
          what: "Guides and developer docs for the Packeta API.",
          detail:
            "Client-section guides for non-technical users, developer documentation for the API and internal tooling for support. All in two languages.",
          stack: "Technical writing, REST APIs, Czech and English",
          status: "Day job",
        },
      ],
    },
    contact: {
      heading: "Contact",
      lead: "Write to me about a project, documentation or anything else. I'll reply to the email you enter.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      sent: "Message sent. I'll reply to the email you entered.",
      errorInvalid: "Enter your name, a valid email and a message of at least 10 characters.",
      errorServer: "The message couldn't be saved. Try again in a moment.",
    },
    footer: {
      views: "Page views: {n}",
      github: "GitHub",
    },
  },
};
