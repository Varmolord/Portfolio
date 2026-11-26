import { notFound } from "next/navigation";
import { dictionaries, hasLocale, links, type Locale } from "@/content";
import { ContactForm } from "@/components/ContactForm";
import { ViewCounter } from "@/components/ViewCounter";

const otherLang: Record<Locale, Locale> = { cs: "en", en: "cs" };
const numberLocale: Record<Locale, string> = { cs: "cs-CZ", en: "en-US" };

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const other = otherLang[lang];

  return (
    <>
      <a className="skip" href="#main">
        {lang === "cs" ? "Přeskočit na obsah" : "Skip to content"}
      </a>

      <header className="top">
        <a className="wordmark" href={`/${lang}`}>Adam Petrželka</a>
        <nav aria-label={lang === "cs" ? "Hlavní" : "Main"}>
          <a href="#about">{t.nav.about}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
          <a className="lang" href={`/${other}`} hrefLang={other} lang={other}>
            {t.nav.switchTo}
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="statement">{t.hero.statement}</h1>
          <p className="gloss" lang={other}>{t.hero.gloss}</p>
          <p className="intro">{t.hero.intro}</p>
        </section>

        <section id="about" className="block" aria-labelledby="about-title">
          <h2 id="about-title">{t.about.heading}</h2>
          <div className="prose">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="projects" className="block" aria-labelledby="projects-title">
          <h2 id="projects-title">{t.projects.heading}</h2>
          <ul className="projects">
            {t.projects.items.map((p) => (
              <li key={p.name} className="project">
                <div className="project-head">
                  <h3>{p.name}</h3>
                  <span className="status">{p.status}</span>
                </div>
                <p className="what">{p.what}</p>
                <p className="detail">{p.detail}</p>
                <p className="stack">
                  <span>{t.projects.stackLabel}:</span> {p.stack}
                </p>
                {p.url && (
                  <p>
                    <a href={p.url} target="_blank" rel="noreferrer">{p.urlLabel}</a>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="block" aria-labelledby="contact-title">
          <h2 id="contact-title">{t.contact.heading}</h2>
          <div className="prose">
            <p>{t.contact.lead}</p>
            <ContactForm lang={lang} t={t.contact} />
          </div>
        </section>
      </main>

      <footer className="bottom">
        <span>© 2026 Adam Petrželka</span>
        <ViewCounter template={t.footer.views} locale={numberLocale[lang]} />
        <a href={links.github} target="_blank" rel="noreferrer">{t.footer.github}</a>
      </footer>
    </>
  );
}
