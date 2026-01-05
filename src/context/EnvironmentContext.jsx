import { createContext, useContext, useEffect, useState } from "react";
import { useWorkspace } from "./WorkspaceContext";
import { v4 as uuid } from "uuid";

const EnvironmentContext = createContext();

export function EnvironmentProvider({ children }) {
  const { activeWorkspace } = useWorkspace();

  const storageKey = `mockhub_env_${activeWorkspace}`;
  const activeKey = `mockhub_active_env_${activeWorkspace}`;

  const [environments, setEnvironments] = useState([]);
  const [activeEnvId, setActiveEnvId] = useState(null);
  const [activeEnv, setActiveEnv] = useState(null);

  useEffect(() => {
    if (!activeWorkspace) return;

    const saved = localStorage.getItem(storageKey);
    const active = localStorage.getItem(activeKey);

    const envs = saved ? JSON.parse(saved) : [];
    setEnvironments(envs);

    const found = envs.find(e => e.id === active);
    setActiveEnvId(active || null);
    setActiveEnv(found || null);
  }, [activeWorkspace]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(environments));
    localStorage.setItem(activeKey, activeEnvId || "");
  }, [environments, activeEnvId]);

  const createEnvironment = (name) => {
    const env = {
      id: uuid(),
      name,
      variables: []
    };
    setEnvironments(prev => [...prev, env]);
  };

  const deleteEnvironment = (id) => {
    setEnvironments(prev => prev.filter(e => e.id !== id));
    if (id === activeEnvId) {
      setActiveEnvId(null);
      setActiveEnv(null);
    }
  };

  const selectEnvironment = (id) => {
    setActiveEnvId(id);
    setActiveEnv(environments.find(e => e.id === id));
  };

  const updateEnvironment = (env) => {
    setEnvironments(prev =>
      prev.map(e => (e.id === env.id ? env : e))
    );
    setActiveEnv(env);
  };

  return (
    <EnvironmentContext.Provider value={{
      environments,
      activeEnv,
      activeEnvId,
      createEnvironment,
      deleteEnvironment,
      selectEnvironment,
      updateEnvironment
    }}>
      {children}
    </EnvironmentContext.Provider>
  );
}

export const useEnvironment = () => useContext(EnvironmentContext);
