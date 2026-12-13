import { createElement } from "react";
import { PassThrough } from "node:stream";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createServer } from "vite";

const origin = "https://rag.nevatal.id";
const localeCodes = ["id", "zh-CN", "es", "ja", "hi"];
const ogLocales = {
  id: "id_ID",
  "zh-CN": "zh_CN",
  es: "es_ES",
  ja: "ja_JP",
  hi: "hi_IN",
};
const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
const assetFiles = await readdir(path.join(dist, "assets"));
const vite = await createServer({
  configFile: path.resolve("vite.config.ts"),
  appType: "custom",
  server: { middlewareMode: true },
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function localizedRoutePath(locale, route) {
  const localized = `/${locale}${route === "/" ? "" : route}`;
  return localized.endsWith("/") ? localized : `${localized}/`;
}

function alternateMarkup(canonicalPath) {
  const entries = [
    ["en", canonicalPath],
    ...localeCodes.map((locale) => [locale, localizedRoutePath(locale, canonicalPath)]),
  ];
  return [
    ...entries.map(
      ([locale, pathname]) =>
        `<link rel="alternate" hreflang="${locale}" href="${origin}${pathname}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${origin}${canonicalPath}" />`,
  ].join("\n    ");
}

function replaceMeta(html, attr, key, content) {
  const tag = new RegExp(`<meta\\b(?=[^>]*\\b${attr}=["']${key}["'])[^>]*>`, "gi");
  const cleaned = html.replace(tag, "");
  return cleaned.replace(
    "</head>",
    `    <meta ${attr}="${key}" content="${escapeHtml(content)}" />\n  </head>`,
  );
}

function builtAssetPath(sourcePath) {
  const filename = path.basename(sourcePath);
  const extension = path.extname(filename);
  const basename = filename.slice(0, -extension.length);
  const builtFile = assetFiles.find(
    (file) => file === filename || file.startsWith(`${basename}-`),
  );
  if (!builtFile) throw new Error(`Built asset not found for ${sourcePath}`);
  return `/assets/${builtFile}`;
}

function replaceLink(html, rel) {
  const tag = new RegExp(`<link\\b(?=[^>]*\\brel=["']${rel}["'])[^>]*>`, "gi");
  return html.replace(tag, "");
}

function render(element) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const renderErrors = [];
    let stream;
    stream = renderToPipeableStream(element, {
      onAllReady() {
        const output = new PassThrough();
        output.on("data", (chunk) => chunks.push(chunk));
        output.on("end", () => {
          if (renderErrors.length) reject(renderErrors[0]);
          else resolve(Buffer.concat(chunks).toString("utf8"));
        });
        stream.pipe(output);
      },
      onShellError: reject,
      onError: (error) => renderErrors.push(error),
    });
    setTimeout(() => stream.abort(), 60_000).unref();
  });
}

try {
  const [{ default: App }, courseData, seoModule] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/data/courses/index.ts"),
    vite.ssrLoadModule("/src/components/SEOContext.ts"),
  ]);
  const routes = [
    "/",
    "/docs",
    "/privacy",
    "/terms",
    "/courses",
    ...courseData.courses.map((course) => `/courses/${course.id}`),
    ...courseData.lessonEntries.map(
      ({ course, lesson }) => `/courses/${course.id}/${lesson.id}`,
    ),
  ];

  for (const locale of localeCodes) {
    for (const route of routes) {
      const pathname = `/${locale}${route === "/" ? "" : route}`;
      let metadata;
      const app = createElement(
        StaticRouter,
        { location: pathname },
        createElement(
          seoModule.SEOCollectorContext.Provider,
          {
            value: (data) => {
              metadata = data;
            },
          },
          createElement(App),
        ),
      );
      const body = await render(app);
      if (!metadata) throw new Error(`SEO metadata missing for ${pathname}`);

      const pagePath = path.join(dist, pathname, "index.html");
      await mkdir(path.dirname(pagePath), { recursive: true });

      let html = template
        .replace('<html lang="en"', `<html lang="${locale}"`)
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`)
        .replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);

      html = replaceMeta(html, "name", "description", metadata.description);
      html = replaceMeta(html, "name", "keywords", metadata.keywords.join(", "));
      html = replaceMeta(html, "property", "og:title", metadata.title);
      html = replaceMeta(html, "property", "og:description", metadata.description);
      html = replaceMeta(html, "property", "og:url", metadata.canonicalUrl);
      html = replaceMeta(html, "property", "og:type", metadata.ogType);
      html = replaceMeta(html, "property", "og:image", metadata.ogImage);
      html = replaceMeta(html, "property", "og:locale", ogLocales[locale]);
      html = replaceMeta(html, "name", "twitter:title", metadata.title);
      html = replaceMeta(html, "name", "twitter:description", metadata.description);
      html = replaceMeta(html, "name", "twitter:image", metadata.ogImage);
      html = replaceLink(html, "canonical");
      html = replaceLink(html, "alternate");
      html = html.replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/gi,
        "",
      );
      html = html.replace(
        /(src|href)="\/src\/assets\/([^"]+)"/g,
        (_match, attribute, sourcePath) =>
          `${attribute}="${builtAssetPath(sourcePath)}"`,
      );
      html = html.replace(
        "</head>",
        `    <link rel="canonical" href="${escapeHtml(metadata.canonicalUrl)}" />\n    ${alternateMarkup(route)}\n  </head>`,
      );
      if (metadata.jsonLd) {
        const jsonLd = Array.isArray(metadata.jsonLd) ? metadata.jsonLd : [metadata.jsonLd];
        html = html.replace(
          "</head>",
          `${jsonLd.map((value) => `<script type="application/ld+json">${JSON.stringify(value).replaceAll("<", "\\u003c")}</script>`).join("\n    ")}\n  </head>`,
        );
      }

      await writeFile(pagePath, html);
    }
  }

  const englishIndexPath = path.join(dist, "index.html");
  let englishIndex = await readFile(englishIndexPath, "utf8");
  englishIndex = replaceLink(englishIndex, "alternate");
  englishIndex = englishIndex.replace(
    "</head>",
    `    ${alternateMarkup("/")}\n  </head>`,
  );
  await writeFile(englishIndexPath, englishIndex);

  const sitemapPath = path.join(dist, "sitemap.xml");
  let sitemap = await readFile(sitemapPath, "utf8");
  sitemap = sitemap.replace(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  );
  const alternatesFor = (route) =>
    [
      ["en", route],
      ...localeCodes.map((locale) => [locale, localizedRoutePath(locale, route)]),
    ]
      .map(
        ([locale, pathname]) =>
          `<xhtml:link rel="alternate" hreflang="${locale}" href="${origin}${pathname}" />`,
      )
      .join("");

  const entries = routes.map((route) => {
    const localized = localeCodes.map((locale) => localizedRoutePath(locale, route));
    const englishUrl = `${origin}${route}`;
    sitemap = sitemap.replace(
      `<loc>${englishUrl}</loc>`,
      `<loc>${englishUrl}</loc>${alternatesFor(route)}`,
    );
    return localized
      .map(
        (pathname) =>
          `<url><loc>${origin}${pathname}</loc>${alternatesFor(route)}</url>`,
      )
      .join("");
  });
  sitemap = sitemap.replace("</urlset>", `${entries.join("")}</urlset>`);
  await writeFile(sitemapPath, sitemap);
  console.log(`Prerendered ${routes.length * localeCodes.length} localized pages.`);
} finally {
  await vite.close();
}
