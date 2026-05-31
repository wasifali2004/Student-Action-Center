// Manages student options, selected student, and action center data loading.
import { useCallback, useEffect, useState } from "react";
import { getActionCenter, getStudents } from "../api/client";
import type { ActionCenterResponse, StudentSummary, TaskStatus } from "../types";

interface UseActionCenterResult {
  actionCenter: ActionCenterResponse | null;
  students: StudentSummary[];
  selectedStudentId: string | null;
  error: string | null;
  isLoading: boolean;
  clearSelection: () => void;
  retry: () => void;
  selectStudent: (studentId: string) => void;
  updateLocalTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unable to load student data.";
}

/**
 * Loads student options first, then refreshes the action center by selected ID.
 */
export function useActionCenter(): UseActionCenterResult {
  const [actionCenter, setActionCenter] = useState<ActionCenterResponse | null>(null);
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadActionCenter = useCallback(async (studentId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      setActionCenter(await getActionCenter(studentId));
    } catch (currentError) {
      setError(getErrorMessage(currentError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Fetches list rows without opening any student by default.
   */
  const loadInitialData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const nextStudents = await getStudents();
      if (nextStudents.length === 0) {
        throw new Error("No students available.");
      }

      setStudents(nextStudents);
    } catch (currentError) {
      setError(getErrorMessage(currentError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  const selectStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    void loadActionCenter(studentId);
  };

  const clearSelection = () => {
    setSelectedStudentId(null);
    setActionCenter(null);
    setError(null);
  };

  const retry = () => {
    if (selectedStudentId) {
      void loadActionCenter(selectedStudentId);
      return;
    }

    void loadInitialData();
  };

  const updateLocalTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setActionCenter((current) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        tasks: current.tasks.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)),
      };
    });
  };

  return {
    actionCenter,
    students,
    selectedStudentId,
    error,
    isLoading,
    clearSelection,
    retry,
    selectStudent,
    updateLocalTaskStatus,
  };
}
