import { useLocation, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { getLegalContent } from "../data/legalTranslations";
import { LocalizedLink, localizedPath, useI18n } from "../i18n";

const CONTACT_EMAIL = "nevatalapp@gmail.com";

export default function Legal() {
  const location = useLocation();
  const navigate = useNavigate();
  const { locale, t } = useI18n();
  const content = getLegalContent(locale);
  const tab = location.pathname.includes("terms") ? "terms" : "privacy";
  const sections = tab === "privacy" ? content.privacy : content.terms;
  const canonicalPath = `/${tab}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={`${content.heading} — RAGReader`}
        description={content.description}
        canonicalUrl={`https://rag.nevatal.id${canonicalPath}`}
      />

      <main className="container mx-auto max-w-4xl px-6 pb-24 pt-28">
        <header className="border-b border-border pb-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <LocalizedLink to="/" className="hover:text-foreground">
              {t("homeLink")}
            </LocalizedLink>
            <span>/</span>
            <span>{content.breadcrumb}</span>
          </div>
          <h1 className="text-4xl font-semibold">{content.heading}</h1>
          <p className="prose-note measure mt-3 text-base">{content.description}</p>
          {locale !== "en" && (
            <p className="mt-4 border-l-2 border-primary px-4 py-2 text-sm text-muted-foreground">
              {t("translationNotice")}
            </p>
          )}

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              aria-pressed={tab === "privacy"}
              onClick={() => navigate(localizedPath("/privacy", locale))}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                tab === "privacy"
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {content.privacyTab}
            </button>
            <button
              type="button"
              aria-pressed={tab === "terms"}
              onClick={() => navigate(localizedPath("/terms", locale))}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                tab === "terms"
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {content.termsTab}
            </button>
          </div>
        </header>

        <div className="mt-10 space-y-10 leading-relaxed text-sm">
          {sections.map((section) => (
            <section key={section.title} className="border-b border-border pb-8 last:border-b-0">
              <h2 className="mb-3 text-xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-3 text-muted-foreground last:mb-0">
                  {paragraph}
                  {section.contact && (
                    <>
                      {" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold text-foreground underline"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </>
                  )}
                </p>
              ))}
              {section.bullets && (
                <ul className="mb-4 list-disc space-y-1 pl-5 text-muted-foreground">
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.links && (
                <div className="flex flex-wrap gap-4 text-xs font-medium">
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground underline hover:text-muted-foreground"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>
            <p>{content.footer}</p>
            <p className="text-[11px] text-muted-foreground/80">{content.educationalNote}</p>
          </div>
          <p>{content.contactLabel}: {CONTACT_EMAIL}</p>
        </footer>
      </main>
    </div>
  );
}
