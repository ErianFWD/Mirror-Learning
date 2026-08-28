import { useState } from "react";
import { appStorage } from "../utils/storage";

export const useStudyHistory = () => {
  const [history, setHistory] = useState(() => appStorage.getHistory());

  const updateHistory = (nextHistory) => {
    setHistory(nextHistory);
    appStorage.setHistory(nextHistory);
  };

  const addEntry = (entry) => {
    const nextEntry = {
      ...entry,
      id: entry.id ?? crypto.randomUUID(),
      createdAt: entry.createdAt ?? new Date().toISOString(),
    };
    updateHistory([nextEntry, ...history]);
  };

  const removeEntry = (entryId) =>
    updateHistory(history.filter(({ id }) => id !== entryId));

  const clearHistory = () => {
    appStorage.clearHistory();
    setHistory([]);
  };

  return { history, addEntry, removeEntry, clearHistory };
};
