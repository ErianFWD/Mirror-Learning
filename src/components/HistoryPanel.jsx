export default function HistoryPanel({ entries, emptyTitle, emptyText }) {
  if (!entries.length) {
    return (
      <div className="empty-state history-empty">
        <span className="empty-rule" aria-hidden="true" />
        <h2>{emptyTitle}</h2>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="history-list">
      {entries.map((entry) => (
        <article className="history-card" key={entry.id}>
          <h2>{entry.title}</h2>
          <p>{entry.preview}</p>
        </article>
      ))}
    </div>
  );
}
