const REQUEST_TIMEOUT = 12000;
const MAX_RESULTS_PER_SOURCE = 6;
export const MAX_SOURCE_CONTENT = 10000;

const createSourceError = (code, message) => {
  const error = new Error(message);
  error.code = code;
  return error;
};

const fetchWithTimeout = async (url, responseType = "json") => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: responseType === "json" ? "application/json" : "text/plain" },
    });

    if (!response.ok) {
      throw createSourceError("SOURCE_REQUEST_FAILED", `HTTP ${response.status}`);
    }

    return responseType === "json" ? response.json() : response.text();
  } catch (error) {
    if (error?.name === "AbortError") {
      throw createSourceError("SOURCE_TIMEOUT", "La fuente tardó demasiado en responder.");
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
};

const compact = (items) => items.filter(Boolean);

const searchOpenLibrary = async (query) => {
  const fields = [
    "key",
    "title",
    "author_name",
    "first_publish_year",
    "cover_i",
    "language",
    "public_scan_b",
  ].join(",");
  const url = new URL("https://openlibrary.org/search.json");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", String(MAX_RESULTS_PER_SOURCE));
  url.searchParams.set("fields", fields);

  const data = await fetchWithTimeout(url);

  return (data.docs ?? []).map((book) => ({
    id: `open-library:${book.key}`,
    source: "openLibrary",
    type: "book",
    title: book.title,
    authors: book.author_name?.slice(0, 3) ?? [],
    year: book.first_publish_year ?? null,
    coverUrl: book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null,
    externalUrl: `https://openlibrary.org${book.key}`,
    workKey: book.key,
    publicDomain: Boolean(book.public_scan_b),
    preview: "",
  }));
};

const searchWikipedia = async (query, language) => {
  const wikiLanguage = ["es", "en", "pt", "fr", "de", "ru"].includes(language)
    ? language
    : "es";
  const url = new URL(`https://${wikiLanguage}.wikipedia.org/w/api.php`);
  url.searchParams.set("action", "query");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", query);
  url.searchParams.set("gsrlimit", String(MAX_RESULTS_PER_SOURCE));
  url.searchParams.set("prop", "extracts|pageimages");
  url.searchParams.set("exintro", "1");
  url.searchParams.set("explaintext", "1");
  url.searchParams.set("piprop", "thumbnail");
  url.searchParams.set("pithumbsize", "240");
  url.searchParams.set("format", "json");
  url.searchParams.set("origin", "*");

  const data = await fetchWithTimeout(url);
  const pages = Object.values(data.query?.pages ?? {}).sort(
    (first, second) => (first.index ?? 0) - (second.index ?? 0),
  );

  return pages.map((article) => ({
    id: `wikipedia:${wikiLanguage}:${article.pageid}`,
    source: "wikipedia",
    type: "article",
    title: article.title,
    authors: [],
    year: null,
    coverUrl: article.thumbnail?.source ?? null,
    externalUrl: `https://${wikiLanguage}.wikipedia.org/?curid=${article.pageid}`,
    publicDomain: false,
    preview: article.extract ?? "",
    content: article.extract ?? "",
  }));
};

const getPlainTextUrl = (formats = {}) =>
  formats["text/plain; charset=utf-8"] ??
  formats["text/plain; charset=us-ascii"] ??
  formats["text/plain"] ??
  null;

const searchProjectGutenberg = async (query, language) => {
  const url = new URL("https://gutendex.com/books/");
  url.searchParams.set("search", query);
  url.searchParams.set("languages", language);

  const data = await fetchWithTimeout(url);

  return (data.results ?? []).slice(0, MAX_RESULTS_PER_SOURCE).map((book) => ({
    id: `gutenberg:${book.id}`,
    source: "gutenberg",
    type: "book",
    title: book.title,
    authors: compact((book.authors ?? []).map((author) => author.name)),
    year: null,
    coverUrl: book.formats?.["image/jpeg"] ?? null,
    externalUrl: `https://www.gutenberg.org/ebooks/${book.id}`,
    textUrl: getPlainTextUrl(book.formats),
    publicDomain: true,
    preview: (book.subjects ?? []).slice(0, 3).join(" · "),
  }));
};

export const searchSources = async ({ query, language }) => {
  const normalizedQuery = query.trim();
  if (normalizedQuery.length < 2) {
    throw createSourceError("QUERY_TOO_SHORT", "La búsqueda necesita al menos 2 caracteres.");
  }

  const searches = [
    ["openLibrary", searchOpenLibrary(normalizedQuery)],
    ["wikipedia", searchWikipedia(normalizedQuery, language)],
    ["gutenberg", searchProjectGutenberg(normalizedQuery, language)],
  ];
  const settled = await Promise.allSettled(searches.map(([, request]) => request));
  const results = [];
  const unavailableSources = [];

  settled.forEach((response, index) => {
    if (response.status === "fulfilled") {
      results.push(...response.value);
    } else {
      unavailableSources.push(searches[index][0]);
    }
  });

  if (unavailableSources.length === searches.length) {
    throw createSourceError("ALL_SOURCES_UNAVAILABLE", "No se pudo consultar ninguna fuente.");
  }

  return { results, unavailableSources };
};

export const stripGutenbergBoilerplate = (text) => {
  const startMarker = /\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*\*\*/i;
  const endMarker = /\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*\*\*/i;
  const startMatch = text.match(startMarker);
  const startIndex = startMatch ? (startMatch.index ?? 0) + startMatch[0].length : 0;
  const remaining = text.slice(startIndex);
  const endMatch = remaining.match(endMarker);
  const content = endMatch ? remaining.slice(0, endMatch.index) : remaining;

  return content.replace(/\r\n/g, "\n").replace(/\n{4,}/g, "\n\n\n").trim();
};

const formatBookMetadata = (result, description = "", subjects = [], labels = {}) =>
  compact([
    result.title,
    result.authors.length ? `${labels.authors ?? "Authors"}: ${result.authors.join(", ")}` : "",
    result.year ? `${labels.firstPublished ?? "First published"}: ${result.year}` : "",
    description,
    subjects.length ? `${labels.subjects ?? "Subjects"}: ${subjects.slice(0, 12).join(", ")}` : "",
  ]).join("\n\n");

export const loadSourceContent = async (result, metadataLabels) => {
  if (result.source === "wikipedia") {
    if (!result.content) throw createSourceError("NO_USABLE_TEXT", "El artículo no incluye una introducción utilizable.");
    return result.content.slice(0, MAX_SOURCE_CONTENT);
  }

  if (result.source === "gutenberg") {
    if (!result.textUrl) throw createSourceError("NO_USABLE_TEXT", "Este libro no ofrece una versión de texto plano.");
    const bookText = await fetchWithTimeout(result.textUrl, "text");
    return stripGutenbergBoilerplate(bookText).slice(0, MAX_SOURCE_CONTENT);
  }

  if (result.source === "openLibrary") {
    const work = await fetchWithTimeout(`https://openlibrary.org${result.workKey}.json`);
    const description =
      typeof work.description === "string" ? work.description : work.description?.value ?? "";
    return formatBookMetadata(result, description, work.subjects ?? [], metadataLabels).slice(0, MAX_SOURCE_CONTENT);
  }

  throw createSourceError("NO_USABLE_TEXT", "La fuente no contiene texto utilizable.");
};
