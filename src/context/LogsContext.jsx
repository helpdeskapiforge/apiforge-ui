import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useWorkspace } from "./WorkspaceContext";

const LogsContext = createContext();

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL + "/api"
});

export function LogsProvider({ children }) {
  const { activeWorkspace } = useWorkspace();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeWorkspace) return;

    setLoading(true);
    api.get(`/logs/${activeWorkspace}`)
      .then(res => setLogs(res.data))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false));
  }, [activeWorkspace]);

  return (
    <LogsContext.Provider value={{ logs, loading }}>
      {children}
    </LogsContext.Provider>
  );
}

export const useLogs = () => useContext(LogsContext);
