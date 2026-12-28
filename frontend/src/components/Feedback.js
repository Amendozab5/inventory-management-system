export function LoadingMessage({ children }) {
  return <p role="status">{children}</p>;
}

export function ErrorAlert({ message, onRetry }) {
  return (
    <div className="alert alert-danger" role="alert">
      <span>{message}</span>
      {onRetry && <button type="button" className="btn btn-link" onClick={onRetry}>Retry</button>}
    </div>
  );
}
