import React from "react";
import type { LandingPageCopy } from "../../data/landingPageTranslations";

type Support = true | false | "partial";

const FEATURES: {
  name: string;
  desc: string;
  ragReader: Support;
  standardVector: Support;
  basicChatbot: Support;
}[] = [
  {
    name: "Nine-pipeline evaluation matrix",
    desc: "Three retrieval methods × three models in one run",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Sparse BM25 keyword search",
    desc: "Exact terms, names and identifiers survive retrieval",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Full RAG observability & tracing",
    desc: "Per-span latency waterfall and 'Why this answer?' candidate inspector",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Evaluation lab & golden datasets",
    desc: "Custom test datasets, automated batch experiments, and bootstrap CIs",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Deep research platform",
    desc: "Multi-document claim verification, matrix comparisons, and automated synthesis",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "OpenRouter free tier & shuffled failover",
    desc: "Zero-cost operation with automatic shuffling across free embedding and AI models",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Cross-encoder reranking",
    desc: "ms-marco-MiniLM scores every candidate against the query",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Pooled ground truth (RRF)",
    desc: "Consensus reference set derived from every retriever",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Retrieval and answer metrics",
    desc: "Precision@K, Recall@K, F1@K and Ragas answer evaluation",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Streamed results",
    desc: "Each pipeline reported as it finishes, over a WebSocket",
    ragReader: true,
    standardVector: "partial",
    basicChatbot: "partial",
  },
  {
    name: "Single API key",
    desc: "OpenRouter covers every LLM and the embeddings",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
  {
    name: "Self-hostable",
    desc: "MIT licensed, one Docker Compose file",
    ragReader: true,
    standardVector: false,
    basicChatbot: false,
  },
];

const MARK: Record<string, string> = {
  true: "✓",
  false: "—",
  partial: "○",
};

const Mark: React.FC<{ value: Support; labels?: string[] }> = ({ value, labels }) => {
  const label = value === true ? labels?.[0] ?? "Yes" : value === "partial" ? labels?.[1] ?? "Partial" : labels?.[2] ?? "No";
  return (
    <span
      className={value === true ? "text-foreground" : "text-muted-foreground"}
      title={label}
    >
      {MARK[String(value)]}
      <span className="sr-only">{label}</span>
    </span>
  );
};

export const ComparisonMatrix: React.FC<{ copy?: LandingPageCopy["comparison"] }> = ({ copy }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[36rem] border-t border-border text-sm">
      <caption className="caption-bottom pt-3 text-left text-sm text-muted-foreground">
        {copy?.caption ?? `Table 1. ${MARK.true} supported · ${MARK.partial} partial · ${MARK.false} not supported.`}
      </caption>
      <thead>
        <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
          <th scope="col" className="py-3 pr-6 font-medium">
            {copy?.headers[0] ?? "Capability"}
          </th>
          <th scope="col" className="w-28 py-3 text-center font-medium">
            {copy?.headers[1] ?? "RAGReader"}
          </th>
          <th scope="col" className="w-28 py-3 text-center font-medium">
            {copy?.headers[2] ?? "Vector RAG"}
          </th>
          <th scope="col" className="w-28 py-3 text-center font-medium">
            {copy?.headers[3] ?? "Document chat"}
          </th>
        </tr>
      </thead>
      <tbody>
        {FEATURES.map((item, index) => {
          const localized = copy?.features[index];
          return (
          <tr key={item.name} className="border-b border-border align-top">
            <th scope="row" className="py-3 pr-6 text-left font-normal">
              <span className="block font-medium">{localized?.title ?? item.name}</span>
              <span className="block text-xs text-muted-foreground">{localized?.body ?? item.desc}</span>
            </th>
            <td className="py-3 text-center">
              <Mark value={item.ragReader} labels={copy?.markLabels} />
            </td>
            <td className="py-3 text-center">
              <Mark value={item.standardVector} labels={copy?.markLabels} />
            </td>
            <td className="py-3 text-center">
              <Mark value={item.basicChatbot} labels={copy?.markLabels} />
            </td>
          </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default ComparisonMatrix;
