// Coordinates loading and local state for the student action center.
import ErrorState from "./components/ErrorState";
import LoadingState from "./components/LoadingState";
import MessagesBanner from "./components/MessagesBanner";
import SectionErrorBoundary from "./components/SectionErrorBoundary";
import StudentList from "./components/StudentList";
import StudentProfile from "./components/StudentProfile";
import TaskList from "./components/TaskList";
import { useActionCenter } from "./hooks/useActionCenter";

function App() {
  const actionCenterState = useActionCenter();

  if (actionCenterState.isLoading) {
    return <LoadingState />;
  }

  if (actionCenterState.error) {
    return <ErrorState message={actionCenterState.error} onRetry={actionCenterState.retry} />;
  }

  if (!actionCenterState.selectedStudentId) {
    return (
      <main className="app-shell">
        <SectionErrorBoundary fallback={<p className="task-error">Student list unavailable.</p>}>
          <StudentList students={actionCenterState.students} onStudentSelect={actionCenterState.selectStudent} />
        </SectionErrorBoundary>
      </main>
    );
  }

  if (!actionCenterState.actionCenter) {
    return <ErrorState message="No student data available." onRetry={actionCenterState.retry} />;
  }

  return (
    <main className="app-shell">
      <button type="button" className="back-button" onClick={actionCenterState.clearSelection}>
        ←
      </button>
      <SectionErrorBoundary fallback={<p className="task-error">Action center unavailable.</p>}>
        <StudentProfile
          student={actionCenterState.actionCenter.student}
          urgencyLevel={actionCenterState.actionCenter.urgencyLevel}
        />
        <MessagesBanner count={actionCenterState.actionCenter.unreadMessageCount} />
        <TaskList tasks={actionCenterState.actionCenter.tasks} onStatusChange={actionCenterState.updateLocalTaskStatus} />
      </SectionErrorBoundary>
    </main>
  );
}

export default App;
