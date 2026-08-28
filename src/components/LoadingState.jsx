export default function LoadingState({ label = "Cargando" }) {
  return (
    <div className="loading-state" role="status">
      <span className="loading-line" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
