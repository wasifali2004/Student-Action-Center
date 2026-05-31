// Displays a loading failure with a retry action.
interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <main className="state-shell state-shell--error">
      <p>{message}</p>
      <button type="button" onClick={onRetry}>
        Retry
      </button>
    </main>
  );
}

export default ErrorState;
