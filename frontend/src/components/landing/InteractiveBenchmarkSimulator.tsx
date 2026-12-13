import React, { useState } from "react";
import { formatMetricValue, metricLabel, RAGAS_ANSWER_METRICS } from "../../lib/evaluation";
import type { LandingPageCopy } from "../../data/landingPageTranslations";

const SAMPLE_DOCS = [
  {
    title: "Battle of Surabaya (1945)",
    category: "Historical Document",
    defaultQuery: "What caused the Battle of Surabaya and how is it commemorated?",
    data: {
      dense: {
        "GPT-4o mini": {
          precision: 0.6,
          recall: 0.75,
          f1: 0.667,
          answer:
            "The Battle of Surabaya in November 1945 began after tensions escalated following the murder of Brigadier A. W. S. Mallaby. Indonesian militias fought British-led troops, resulting in heavy casualties. It is commemorated annually as Heroes' Day (Hari Pahlawan).",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "89.2%",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "82.5%",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "78.1%",
            },
          ],
        },
        "Gemini 3 Flash": {
          precision: 0.6,
          recall: 0.75,
          f1: 0.667,
          answer:
            "Indonesian independence forces confronted Allied forces in Surabaya after Brigadier Mallaby's death in late 1945. The intense resistance turned into a turning point for national sovereignty, honored every November 10th as Heroes' Day.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "89.2%",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "82.5%",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "78.1%",
            },
          ],
        },
        "Claude Haiku 4.5": {
          precision: 0.6,
          recall: 0.75,
          f1: 0.667,
          answer:
            "The battle erupted in November 1945 following the assassination of Brigadier Mallaby. Indonesian militias fought Allied forces fiercely, making Surabaya a landmark event now honored as National Heroes' Day.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "89.2%",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "82.5%",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "78.1%",
            },
          ],
        },
      },
      sparse: {
        "GPT-4o mini": {
          precision: 0.4,
          recall: 0.5,
          f1: 0.444,
          answer:
            "BM25 keyword matching found chunks referencing 'Surabaya', 'Brigadier Mallaby', and 'November 10'. The clash led to significant battle casualties and Heroes' Day commemoration.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "14.8 BM25",
            },
            {
              id: 5,
              text: "Surabaya was a major industrial center in East Java with strategic port facilities during WWII.",
              score: "11.2 BM25",
            },
          ],
        },
        "Gemini 3 Flash": {
          precision: 0.4,
          recall: 0.5,
          f1: 0.444,
          answer:
            "Keyword search matched exact terms for Mallaby and Surabaya. The fighting in November 1945 is commemorated as Heroes' Day across Indonesia.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "14.8 BM25",
            },
            {
              id: 5,
              text: "Surabaya was a major industrial center in East Java with strategic port facilities during WWII.",
              score: "11.2 BM25",
            },
          ],
        },
        "Claude Haiku 4.5": {
          precision: 0.4,
          recall: 0.5,
          f1: 0.444,
          answer:
            "Sparse BM25 retrieval retrieved historical entries containing exact names. Brigadier Mallaby's death triggered the conflict, now remembered as Heroes' Day on November 10.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "14.8 BM25",
            },
            {
              id: 5,
              text: "Surabaya was a major industrial center in East Java with strategic port facilities during WWII.",
              score: "11.2 BM25",
            },
          ],
        },
      },
      hybrid: {
        "GPT-4o mini": {
          precision: 0.8,
          recall: 1.0,
          f1: 0.889,
          answer:
            "Hybrid retrieval combined vector semantic similarity with BM25 keyword matching, reranked by the cross-encoder. It pinpointed Brigadier A. W. S. Mallaby's death as the key trigger of the November 1945 battle and highlighted Heroes' Day (Hari Pahlawan) on November 10.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "94.6% Reranked",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "91.2% Reranked",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "88.4% Reranked",
            },
          ],
        },
        "Gemini 3 Flash": {
          precision: 0.8,
          recall: 1.0,
          f1: 0.889,
          answer:
            "Cross-encoder reranking fused dense vectors and BM25 keywords, giving Gemini full context. The clash erupted over Brigadier Mallaby's assassination in Surabaya, sparking intense urban resistance that is celebrated every November 10 as Heroes' Day.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "94.6% Reranked",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "91.2% Reranked",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "88.4% Reranked",
            },
          ],
        },
        "Claude Haiku 4.5": {
          precision: 0.8,
          recall: 1.0,
          f1: 0.889,
          answer:
            "With MS-MARCO cross-encoder reranking, Claude Haiku 4.5 received all key ground-truth chunks. The battle was ignited by Brigadier Mallaby's death, turning into a defining moment of national independence celebrated as Heroes' Day.",
          chunks: [
            {
              id: 1,
              text: "The Battle of Surabaya occurred in November 1945 following tensions and the death of British Brigadier A. W. S. Mallaby.",
              score: "94.6% Reranked",
            },
            {
              id: 3,
              text: "The conflict resulted in heavy loss of life and became a national symbol of resistance, celebrated annually as Heroes' Day on November 10.",
              score: "91.2% Reranked",
            },
            {
              id: 2,
              text: "Indonesian pro-independence fighters and militias resisted British and Indian Allied troops in fierce urban fighting.",
              score: "88.4% Reranked",
            },
          ],
        },
      },
    },
  },
];

const METHODS: { id: "dense" | "sparse" | "hybrid"; label: string; note: string }[] = [
  { id: "dense", label: "Dense", note: "Cosine similarity over embeddings" },
  { id: "sparse", label: "Sparse", note: "BM25 keyword scoring" },
  { id: "hybrid", label: "Hybrid", note: "Both, reranked by a cross-encoder" },
];

const MODEL_NAMES = ["GPT-4o mini", "Gemini 3 Flash", "Claude Haiku 4.5"];

/** A monochrome bar: the only chart here, and it carries no colour coding. */
const Bar: React.FC<{ value: number }> = ({ value }) => (
  <span
    aria-hidden="true"
    className="mt-1 block h-[3px] w-full bg-muted"
  >
    <span
      className="block h-full bg-foreground/60"
      style={{ width: `${Math.round(value * 100)}%` }}
    />
  </span>
);

export const InteractiveBenchmarkSimulator: React.FC<{
  copy?: LandingPageCopy["benchmark"];
  answerMetricNames?: string[];
  unavailable?: string;
}> = ({ copy, answerMetricNames, unavailable }) => {
  const [method, setMethod] = useState<"dense" | "sparse" | "hybrid">("hybrid");
  const [model, setModel] = useState<string>("Claude Haiku 4.5");

  const doc = SAMPLE_DOCS[0];
  const result = doc.data[method][model as keyof typeof doc.data.dense];

  const retrievalMetrics = [
    { label: "Precision@K", value: result.precision },
    { label: "Recall@K", value: result.recall },
    { label: "F1@K", value: result.f1 },
  ];

  const answerMetrics = RAGAS_ANSWER_METRICS.map((name, index) => ({
    label: answerMetricNames?.[index] ?? metricLabel(name),
    value: null,
  }));
  const methodIndex = METHODS.findIndex((item) => item.id === method);
  const modelIndex = MODEL_NAMES.indexOf(model);

  const choice = (active: boolean) =>
    `border px-3 py-2 text-left text-sm transition-colors ${
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
    }`;

  return (
    <div>
      {/* Controls */}
      <div className="grid gap-8 sm:grid-cols-2">
        <fieldset>
          <legend className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {copy?.methodLabel ?? "Retrieval method"}
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {METHODS.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setMethod(item.id)}
                aria-pressed={method === item.id}
                title={copy?.methodNotes[index] ?? item.note}
                className={choice(method === item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {copy?.modelLabel ?? "Generation model"}
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {MODEL_NAMES.map((name) => (
              <button
                key={name}
                onClick={() => setModel(name)}
                aria-pressed={model === name}
                className={choice(model === name)}
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div>
          <dl className="border-t border-border text-sm">
            <div className="border-b border-border py-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {copy?.documentLabel ?? "Document"}
              </dt>
              <dd className="mt-1">
                {copy?.documentTitle ?? doc.title}{" "}
                <span className="text-muted-foreground">— {copy?.documentCategory ?? doc.category}</span>
              </dd>
            </div>
            <div className="border-b border-border py-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {copy?.queryLabel ?? "Query"}
              </dt>
              <dd className="mt-1">{copy?.query ?? doc.defaultQuery}</dd>
            </div>
            <div className="border-b border-border py-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {copy?.answerLabel ?? "Generated answer"}
              </dt>
              <dd className="prose-note mt-1 text-base">{copy?.sampleAnswers[methodIndex * MODEL_NAMES.length + modelIndex] ?? result.answer}</dd>
            </div>
          </dl>

          <h4 className="mt-8 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {copy?.chunksLabel ?? "Retrieved chunks"} ({result.chunks.length})
          </h4>
          <ul className="mt-3 border-t border-border text-sm">
            {result.chunks.map((chunk) => (
              <li key={chunk.id} className="flex gap-4 border-b border-border py-3">
                <span className="w-8 shrink-0 font-mono text-xs text-muted-foreground tabular">
                  #{chunk.id}
                </span>
                <p className="flex-1 text-muted-foreground">{copy?.chunkTexts[String(chunk.id)] ?? chunk.text}</p>
                <span className="w-28 shrink-0 text-right font-mono text-xs tabular">
                  {chunk.score}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Scores */}
        <div>
          <h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {copy?.scoresLabel ?? "Scores"}
          </h4>

          <p className="mt-3 text-xs text-muted-foreground">{copy?.retrievalLabel ?? "Retrieval"}</p>
          <dl className="mt-1 border-t border-border">
            {retrievalMetrics.map((metric) => (
              <div key={metric.label} className="border-b border-border py-2.5">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-muted-foreground">{metric.label}</dt>
                  <dd className="font-mono tabular">
                    {Math.round(metric.value * 100)}%
                  </dd>
                </div>
                <Bar value={metric.value} />
              </div>
            ))}
          </dl>

          <p className="mt-6 text-xs text-muted-foreground">{copy?.answerRagasLabel ?? "Answer · Ragas"}</p>
          <dl className="mt-1 border-t border-border">
            {answerMetrics.map((metric) => (
              <div key={metric.label} className="border-b border-border py-2.5">
                <div className="flex items-baseline justify-between text-sm">
                  <dt className="text-muted-foreground">{metric.label}</dt>
                  <dd className="font-mono tabular">
                    {metric.value === null ? unavailable ?? formatMetricValue(metric.value) : formatMetricValue(metric.value)}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs text-muted-foreground">
            {copy?.answerNote ?? "Ragas answer scores were not recorded for this sample. Run deep analysis on your own document to calculate them."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InteractiveBenchmarkSimulator;
