import { useMemo, useState } from "react";
import { loadSourceContent, searchSources } from "../services/sourceService";

const sourceNames = {
  openLibrary: "Open Library",
  wikipedia: "Wikipedia",
  gutenberg: "Project Gutenberg",
};

export default function SourceSearch({ language, labels, onUseSource }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loadingResultId, setLoadingResultId] = useState("");
  const [message, setMessage] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const visibleResults = useMemo(
    () => results.filter((result) => filter === "all" || result.type === filter),
    [filter, results],
  );

  const handleSearch = async (event) => {
    event.preventDefault();
    if (query.trim().length < 2) {
      setMessage({ type: "error", text: labels.queryTooShort });
      return;
    }

    setIsSearching(true);
    setMessage(null);
    setHasSearched(true);
    try {
      const response = await searchSources({ query, language });
      setResults(response.results);
      if (response.unavailableSources.length) {
        const names = response.unavailableSources.map((source) => sourceNames[source]).join(", ");
        setMessage({ type: "notice", text: labels.partialResults.replace("{sources}", names) });
      }
    } catch {
      setResults([]);
      setMessage({ type: "error", text: labels.searchError });
    } finally {
      setIsSearching(false);
    }
  };

  const handleUse = async (result) => {
    setLoadingResultId(result.id);
    setMessage(null);
    try {
      const text = await loadSourceContent(result, labels.metadata);
      const { truncated = false, blocked = false } = onUseSource({ result, text, sourceName: sourceNames[result.source] }) ?? {};
      setMessage({
        type: blocked ? "error" : "success",
        text: blocked ? labels.materialFull : truncated ? labels.addedTruncated : labels.added,
      });
    } catch {
      setMessage({ type: "error", text: labels.contentError });
    } finally {
      setLoadingResultId("");
    }
  };

  return (
    <section className="source-search" aria-labelledby="source-search-title">
      <div className="source-search-heading">
        <div>
          <span className="panel-number">00</span>
          <h2 id="source-search-title">{labels.title}</h2>
        </div>
        <span className="source-safety-badge">{labels.safeBadge}</span>
      </div>
      <p className="source-search-help">{labels.help}</p>

      <form className="source-search-form" onSubmit={handleSearch}>
        <label className="visually-hidden" htmlFor="source-query">{labels.inputLabel}</label>
        <input
          id="source-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels.placeholder}
          autoComplete="off"
        />
        <button className="button button-primary" type="submit" disabled={isSearching}>
          {isSearching ? labels.searching : labels.search}
        </button>
      </form>

      <div className="source-filters" aria-label={labels.filtersLabel}>
        {Object.entries(labels.filters).map(([key, label]) => (
          <button
            key={key}
            className={filter === key ? "is-active" : ""}
            type="button"
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
          >
            {label}
          </button>
        ))}
      </div>

      {message && <p className={`source-message is-${message.type}`} role={message.type === "error" ? "alert" : "status"}>{message.text}</p>}

      {hasSearched && !isSearching && visibleResults.length === 0 && (
        <div className="source-empty">
          <strong>{labels.emptyTitle}</strong>
          <p>{labels.emptyText}</p>
        </div>
      )}

      {visibleResults.length > 0 && (
        <div className="source-results" aria-label={labels.resultsLabel}>
          {visibleResults.map((result) => (
            <article className="source-card" key={result.id}>
              <div className="source-cover" aria-hidden="true">
                {result.coverUrl ? <img src={result.coverUrl} alt="" loading="lazy" /> : <span>{result.type === "book" ? "B" : "A"}</span>}
              </div>
              <div className="source-card-body">
                <div className="source-card-meta">
                  <span>{sourceNames[result.source]}</span>
                  {result.publicDomain && <small>{labels.publicDomain}</small>}
                </div>
                <h3>{result.title}</h3>
                {(result.authors.length > 0 || result.year) && (
                  <p className="source-byline">
                    {[result.authors.join(", "), result.year].filter(Boolean).join(" · ")}
                  </p>
                )}
                {result.preview && <p className="source-preview">{result.preview.slice(0, 220)}</p>}
                <div className="source-card-actions">
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => handleUse(result)}
                    disabled={Boolean(loadingResultId)}
                  >
                    {loadingResultId === result.id ? labels.loadingContent : labels.use}
                  </button>
                  <a className="button button-quiet" href={result.externalUrl} target="_blank" rel="noreferrer">
                    {labels.open}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="source-attribution-note">{labels.attribution}</p>
    </section>
  );
}
