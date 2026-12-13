import React from "react";
import type { LandingPageCopy } from "../../data/landingPageTranslations";

const STEPS = [
  {
    title: "Document ingestion",
    desc: "A PDF upload, a web page URL, or raw pasted text.",
  },
  {
    title: "Fixed-size chunking",
    desc: "512-character chunks with 50 characters of overlap, applied once at ingest.",
  },
  {
    title: "Dual indexing",
    desc: "nvidia/nemotron-3.5-embed-1b:free vectors alongside a BM25 sparse index.",
  },
  {
    title: "Retrieval and fusion",
    desc: "Remote Ollama reranking for hybrid; Reciprocal Rank Fusion for the candidate pool or the optional RRF Hybrid module.",
  },
  {
    title: "Multi-model execution",
    desc: "Each selected model rewrites the query, retrieves, and generates at temperature 0 through OpenRouter.",
  },
  {
    title: "Scoring",
    desc: "Precision@K, Recall@K, F1@K, and Ragas faithfulness, response relevance, and factual correctness through OpenRouter.",
  },
];

export const ArchitectureFlow: React.FC<{ copy?: LandingPageCopy["howItWorks"] }> = ({ copy }) => (
  <ol className="border-t border-border">
    {STEPS.map((step, index) => {
      const localized = copy?.steps[index];
      return (
      <li
        key={step.title}
        className="grid gap-1 border-b border-border py-4 sm:grid-cols-[3rem_13rem_1fr] sm:gap-4"
      >
        <span className="font-mono text-sm text-muted-foreground tabular">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-medium">{localized?.title ?? step.title}</span>
        <span className="text-sm text-muted-foreground">{localized?.body ?? step.desc}</span>
      </li>
      );
    })}
  </ol>
);

export default ArchitectureFlow;
