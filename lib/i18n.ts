export const translations = {
  cs: {
    hero: {
      title: "Weby, aplikace a nástroje na míru",
      description:
        "Jsem Jirka, full-stack developer z Prahy. Navrhnu a implementuji pro vás celé řešení.",
    },
    about: {
      title: "O mně",
      paragraphs: [
        "Jsem full-stack developer. Stavím weby, webové aplikace i programy pro Windows. Mezi mé projekty patří online karetní hra, aplikace na sledování kalorií s AI funkcemi, portály pro účetní firmy, web fotbalového klubu s vlastní administrací a šifrovaný trezor na hesla.",
        "Nejčastěji pracuji s TypeScriptem, Reactem, Next.js a Supabase, u desktopových aplikací s .NET. Vyvíjím také podnikovou aplikaci pro pojišťovnu, takže znám i velké systémy, které musí spolehlivě běžet každý den.",
        "Při vývoji si pomáhám umělou inteligencí. Zrychluje mi práci, ale o řešení rozhoduji já a za výsledek odpovídám.",
        "Mimo práci rád sportuji a věnuji se hudbě i svému pejskovi.",
      ],
    },
    nav: {
      me: "já",
      services: "služby",
      skills: "dovednosti",
      projects: "projekty",
      testimonials: "reference",
      contact: "kontakt"
    },
    services: {
      title: "Služby",
      subtitle: "Co nabízím?",
      items: [
        "🛠️ Weby a design na míru – bez šablon",
        "💻 Webové aplikace, zákaznické a interní portály",
        "🖥️ Desktopové aplikace a nástroje pro Windows",
        "🤖 AI funkce do aplikací, např. čtení dokladů nebo rozpoznávání z fotek",
        "⚡ Automatizace opakovaných úkolů a skripty na míru",
        "🔗 Propojení systémů a externích služeb přes API",
        "🧑‍💻 Správa obsahu, uživatelských účtů a oprávnění",
        "🗄️ Napojení na databáze a backend",
        "🧭 Návrh technického řešení a konzultace",
        "🎨 Vlastní ikony a UI prvky",
        "⚙️ Základní SEO a optimalizace výkonu",
        "🌐 Zajištění hostingu a správa domény",
        "🔄 Dlouhodobá správa a rozvoj webů i aplikací",
        "📞 Úvodní konzultace zdarma"
      ],
      cta: "Domluvit konzultaci",
      contactNote: "Sídlím v Praze, spolupráci však nabízím i plně na dálku. V případě zájmu mě prosím kontaktujte – rád s Vámi nezávazně prodiskutuji Vaše potřeby."
    },
    projects: {
      visit: "Otevřít",
      download: "Stáhnout",
      downloadDetails: "Podrobnosti na GitHubu",
      items: {
        fieldsOfMars: {
          badge: "Online hra · uzavřená beta",
          cta: "Prohlédnout hru",
          description: "Tahová karetní hra ze starověku, kde se dějiny potkávají s mýty. Sedm civilizací, 100 karet, vlastní decky, kampaně i zápasy s živými soupeři. Běží v prohlížeči a dá se nainstalovat jako aplikace.",
        },
        accounting: {
          title: "Portály pro účetní firmy",
          badge: "Webové aplikace · neveřejný projekt",
          description: "Klienti nahrají nebo vyfotí doklady, AI z nich přečte údaje a účetní je zkontroluje. Hotové doklady se přenesou do účetního programu. Navrhl jsem a naprogramoval celé řešení: webový portál, databázi i propojení s účetním systémem.",
          steps: ["Doklad", "AI čtení", "Kontrola", "Účetnictví"],
        },
        calorinator: {
          badge: "Webová aplikace",
          description: "Aplikace pro sledování kalorií a správu jídelníčku. Jídlo zapíšete z databáze potravin, naskenováním čárového kódu nebo z fotky, ze které AI odhadne kalorie i makra. Nechybí šablony, export do PDF a administrace.",
        },
        hotkeys: {
          badge: "Aplikace pro Windows a příkazová řádka · zdarma",
          description: "Šifrovaný trezor na hesla a tajné klíče. Stisknete zkratku a aplikace za vás vyplní přihlášení. Data zůstávají ve vašem počítači, bez účtu a bez serveru.",
          extra: "Pro vývojáře: příkazová řádka jh bezpečně ukládá tajné klíče pro lokální vývoj. Programu je předá až při spuštění, takže nemusí ležet v souboru .env.",
          install: "Windows 64bit. Po stažení klikněte na zip pravým tlačítkem → Vlastnosti → Odblokovat. Pak ho rozbalte a spusťte jikl-hotkeys.exe.",
        },
        troja: {
          badge: "Web s administrací",
          description: "Web pražského fotbalového klubu TJ Sokol Troja, který jsem napsal se svým kamarádem Tadeášem. Má vlastní administraci pro správu dat a psaní článků.",
        },
        valerie: {
          badge: "Web",
          description: "Web výživářky a fitness trenérky Valerie, který představuje její služby.",
        },
        jindrich: {
          badge: "Web",
          description: "Web vynikajícího umělce Jindry Voseckého.",
        },
        gitTools: {
          badge: "Nástroj pro vývojáře · zdarma",
          description: "Krátké příkazy pro každodenní práci s Gitem, s ochranou důležitých větví a neuložených změn.",
          install: "Windows, vyžaduje Git for Windows. Po stažení klikněte na zip pravým tlačítkem → Vlastnosti → Odblokovat. Pak ho rozbalte a spusťte GitToolsSetup.cmd.",
          terminal: ["nová větev z main", "přepnutí na jinou větev", "rebase na aktuální main", "push hotové práce"],
        },
      },
    },
    testimonials: {
      title: "Reference",
      rating: "Hodnocení 5 z 5 hvězdiček",
      source: "Reference pocházejí z Google recenzí.",
      link: "Zobrazit na Googlu",
    },
    contact: "kontakt",
    contactForm: {
      name: "Jméno",
      email: "Email",
      message: "Zpráva",
      send: "Odeslat",
      sending: "Odesílání…",
      sent: "Zpráva odeslána ✔",
      error: "Chyba při odesílání ✖",
      privacyNote: "Údaje použiji jen k odpovědi na vaši zprávu.",
    },
    cookieBar: {
      message: "K analýze návštěvnosti využívám službu Google Analytics. Cookies ukládám jen s vaším souhlasem.",
      accept: "Souhlasím",
      deny: "Odmítám",
    },
    footer: {
      rights: "Všechna práva vyhrazena.",
      terms: "Obchodní podmínky a sídlo",
      privacy: "Ochrana osobních údajů",
      cookies: "Nastavení cookies",
      country: "Česká republika",
      tradeRegister: "Zapsán v živnostenském rejstříku vedeném ÚMČ Praha 13",
      vat: "Nejsem plátcem DPH",
    },
  },
  en: {
    hero: {
      title: "Custom websites, apps and tools",
      description:
        "I'm Jirka, a full-stack developer from Prague. I design and build the whole solution for you.",
    },
    about: {
      title: "About Me",
      paragraphs: [
        "I'm a full-stack developer. I build websites, web apps and Windows programs. My projects include an online card game, a calorie tracking app with AI features, portals for accounting firms, a football club website with its own admin panel and an encrypted password vault.",
        "I mostly work with TypeScript, React, Next.js and Supabase, and with .NET for desktop apps. I also develop an enterprise application for an insurance company, so I know large systems that have to run reliably every day.",
        "I use artificial intelligence to help me develop. It speeds up my work, but I make the decisions and I'm responsible for the result.",
        "Outside of work I enjoy sports, music and time with my dog.",
      ],
    },
    nav: {
      me: "me",
      services: "services",
      skills: "skills",
      projects: "projects",
      testimonials: "reviews",
      contact: "contact"
    },
    services: {
      title: "Services",
      subtitle: "Services",
      items: [
        "🛠️ Custom websites and design – no templates",
        "💻 Web apps and portals",
        "🖥️ Desktop apps and tools for Windows",
        "🤖 AI features for apps, e.g. reading documents or recognizing photos",
        "⚡ Task automation and custom scripts",
        "🔗 API and system integration",
        "🧑‍💻 Content, users and permissions",
        "🗄️ Database and backend integration",
        "🧭 Technical solution design and consulting",
        "🎨 Custom icons and UI elements",
        "⚙️ Basic SEO and performance optimization",
        "🌐 Hosting setup and domain management",
        "🔄 Ongoing maintenance and updates",
        "📞 Free initial consultation"
      ],
    cta: "Get a consultation",
    contactNote: "Based in Prague, but fully available for remote projects as well. If interested, feel free to get in touch – I will be happy to discuss your needs with you."
  },
    projects: {
      visit: "Open",
      download: "Download",
      downloadDetails: "Details on GitHub",
      items: {
        fieldsOfMars: {
          badge: "Online game · closed beta",
          cta: "Explore the game",
          description: "A turn-based card game set in antiquity, where history meets myth. Seven civilizations, 100 cards, custom decks, campaigns and matches against real opponents. It runs in the browser and can be installed as an app.",
        },
        accounting: {
          title: "Portals for accounting firms",
          badge: "Web apps · private project",
          description: "Clients upload or photograph their documents, AI reads the data and an accountant checks it. Finished documents are transferred to the accounting software. I designed and built the whole solution: the web portal, the database and the link to the accounting system.",
          steps: ["Document", "AI reading", "Review", "Accounting"],
        },
        calorinator: {
          badge: "Web app",
          description: "An app for calorie tracking and meal planning. Log food from the database, by scanning a barcode, or from a photo that AI uses to estimate calories and macros. It also has templates, PDF export and an admin panel.",
        },
        hotkeys: {
          badge: "Windows app and command line · free",
          description: "An encrypted vault for passwords and secrets. Press a shortcut and the app fills in your login for you. Your data stays on your computer, with no account and no server.",
          extra: "For developers: the jh command line keeps secrets for local development safe. It passes them to a program only when it starts, so they don't have to sit in a .env file.",
          install: "Windows 64-bit. After downloading, right-click the zip → Properties → Unblock. Then extract it and run jikl-hotkeys.exe.",
        },
        troja: {
          badge: "Website with admin panel",
          description: "Website of the Prague football club TJ Sokol Troja, which I built with my friend Tadeáš. It has its own admin panel for managing data and publishing articles.",
        },
        valerie: {
          badge: "Website",
          description: "Website of the nutritionist and fitness trainer Valerie, showcasing her services.",
        },
        jindrich: {
          badge: "Website",
          description: "Website of the great artist Jindřich Vosecký.",
        },
        gitTools: {
          badge: "Developer tool · free",
          description: "Short commands for everyday work with Git, with protection for important branches and unsaved changes.",
          install: "Windows, requires Git for Windows. After downloading, right-click the zip → Properties → Unblock. Then extract it and run GitToolsSetup.cmd.",
          terminal: ["new branch from main", "switch to another branch", "rebase onto the latest main", "push finished work"],
        },
      },
    },
    testimonials: {
      title: "Testimonials",
      rating: "Rated 5 out of 5 stars",
      source: "From Google reviews. Translated from Czech.",
      link: "View on Google",
    },
    contact: "contact",
    contactForm: {
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      sending: "Sending…",
      sent: "Message sent ✔",
      error: "Sending failed ✖",
      privacyNote: "I only use your details to reply to your message.",
    },
    cookieBar: {
      message: "I use Google Analytics to analyze traffic. Cookies are only stored with your consent.",
      accept: "I agree",
      deny: "I decline",
    },
    footer: {
      rights: "All rights reserved.",
      terms: "Terms of Service and registered office",
      privacy: "Privacy Policy",
      cookies: "Cookie settings",
      country: "Czech Republic",
      tradeRegister: "Registered in the Trade Register maintained by Prague 13 District Office",
      vat: "Not a VAT payer",
    },
  },
} as const;
