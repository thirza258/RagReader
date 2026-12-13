import assert from "node:assert/strict";
import { test } from "node:test";
import { getDocsCopy } from "../src/data/docsTranslations.ts";
import { getLegalContent } from "../src/data/legalTranslations.ts";
import { getLessonContentTranslation } from "../src/data/lessonContentTranslations.ts";
import { getLandingCopy } from "../src/data/landingTranslations.ts";

const locales = ["id", "zh-CN", "es", "ja", "hi"];

test("documentation steps include translated headings, descriptions and image text", () => {
  for (const locale of locales) {
    const copy = getDocsCopy(locale);
    assert.ok(copy, `${locale} documentation is missing`);
    for (let id = 1; id <= 10; id += 1) {
      const step = copy.steps[id];
      assert.ok(step?.title && step.description && step.imageAlt && step.imagePlaceholderText);
    }
  }
});

test("privacy and terms copy is translated for every supported locale", () => {
  for (const locale of locales) {
    const content = getLegalContent(locale);
    assert.equal(content.privacy.length, 4);
    assert.equal(content.terms.length, 5);
    for (const section of [...content.privacy, ...content.terms]) {
      assert.ok(section.title);
      assert.ok(section.paragraphs.length > 0);
      assert.ok(section.paragraphs.every(Boolean));
    }
  }
});

test("translated RAG lessons have objectives, prose, exercises, and quiz copy", () => {
  for (const locale of locales) {
    for (const id of [
      "what-is-rag",
      "ingestion-and-chunking",
      "embeddings-and-dense-search",
      "sparse-search-bm25",
      "hybrid-search-and-reranking",
      "grounded-generation",
      "first-rag-experiment",
      "rewrite-retrieve-read",
      "step-back-prompting",
      "hyde",
      "rag-fusion",
      "memorag",
    ]) {
      const lesson = getLessonContentTranslation(locale, id);
      assert.ok(lesson, `${locale}/${id} lesson is missing`);
      assert.equal(lesson.objectives.length, 3);
      assert.ok(lesson.content.length > 500);
      assert.ok(lesson.exercise.title && lesson.exercise.steps.length > 0 && lesson.exercise.solution);
      assert.ok(lesson.quiz.question && lesson.quiz.options.length === 3 && lesson.quiz.explanation);
    }
  }
});

test("the landing page retrieval section is translated for every supported locale", () => {
  for (const locale of locales) {
    const copy = getLandingCopy(locale);
    assert.ok(copy?.retrievalTitle && copy.retrievalLead);
    assert.equal(copy.retrievalMethods.length, 3);
    for (const method of copy.retrievalMethods) {
      assert.ok(method.name && method.summary && method.detail);
    }
    assert.ok(copy.observabilityTitle && copy.observabilityLead);
    assert.equal(copy.observabilityCards.length, 3);
    for (const card of copy.observabilityCards) assert.ok(card.title && card.body);
  }
});
