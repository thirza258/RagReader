import React from "react";
import { Link } from "react-router-dom";
import { steps } from "../components/data/DocsData";
import SEO from "../components/SEO";
import { getDocsCopy } from "../data/docsTranslations";
import { LocalizedLink, useI18n } from "../i18n";

const Docs: React.FC = () => {
  const { locale, t } = useI18n();
  const copy = getDocsCopy(locale);
  const localizedSteps = copy
    ? steps.map((step) => ({ ...step, ...copy.steps[step.id] }))
    : steps;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={t("docsTitle")}
        description={t("docsDescription")}
        canonicalUrl="https://rag.nevatal.id/docs"
      />

      <main className="container mx-auto max-w-4xl px-6 pb-24 pt-28">
        <header className="border-b border-border pb-12">
          <h1 className="text-4xl font-semibold">{t("docsHeading")}</h1>
          <p className="prose-note measure mt-4">
            {copy?.intro ??
              "Every screen you'll pass through, from exploring the benchmark to reading the evaluation metrics for each retrieval method and model."}
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            {copy?.courseLead ?? "Learn the ideas behind each step in the"}{" "}
            <LocalizedLink to="/courses" className="link">
              {copy?.courseLink ?? "full RAG courses"}
            </LocalizedLink>
            {copy?.courseTail ?? ", from fundamentals to all 13 optional modules."}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {copy?.workspaceLead ?? "Documents, the reader and chat now share one screen:"}{" "}
            <Link to="/workspace" className="link">
              {copy?.workspaceLink ?? "workspace"}
            </Link>
            {copy?.workspaceTail ?? ". Some screenshots below still show the earlier single-document chat."}
          </p>
        </header>

        <ol>
          {localizedSteps.map((step) => (
            <li key={step.id} className="grid gap-6 border-b border-border py-10 md:grid-cols-2 md:gap-10">
              <div>
                <p className="font-mono text-sm text-muted-foreground tabular">
                  {String(step.id).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-xl font-semibold">{step.title}</h2>
                <div className="prose-note mt-3 text-base">{step.description}</div>
              </div>

              <figure className="overflow-hidden border border-border bg-card">
                {step.imagePath ? (
                  <img
                    src={step.imagePath}
                    alt={step.imageAlt}
                    loading="lazy"
                    className="block h-auto w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center bg-muted px-4 text-center text-xs text-muted-foreground">
                    {step.imagePlaceholderText}
                  </div>
                )}
              </figure>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
};

export default Docs;
