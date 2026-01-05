import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";

const WorkspaceContext = createContext();

export function WorkspaceProvider({ children }) {

  // ---------- WORKSPACES ----------
  const [workspaces, setWorkspaces] = useState(() => {
    const saved = localStorage.getItem("mockhub_workspaces");
    return saved
      ? JSON.parse(saved)
      : [{ id: "default", name: "Default Workspace" }];
  });

  const [activeWorkspace, setActiveWorkspace] = useState(() => {
    const saved = localStorage.getItem("mockhub_active_workspace");
    return saved || "default";
  });

  // ---------- PERSIST ----------
  useEffect(() => {
    localStorage.setItem(
      "mockhub_workspaces",
      JSON.stringify(workspaces)
    );
  }, [workspaces]);

  useEffect(() => {
    localStorage.setItem(
      "mockhub_active_workspace",
      activeWorkspace
    );
  }, [activeWorkspace]);

  // ---------- DERIVED ----------
  const activeWorkspaceObject = useMemo(() => {
    return (
      workspaces.find(w => w.id === activeWorkspace) ||
      workspaces[0]
    );
  }, [workspaces, activeWorkspace]);

  // ---------- ACTIONS ----------
  function createWorkspace(name) {
    const id = uuid();
    const newWs = { id, name };
    setWorkspaces(prev => [...prev, newWs]);
    setActiveWorkspace(id);
  }

  function switchWorkspace(id) {
    setActiveWorkspace(id);
  }

  function renameWorkspace(id, newName) {
    setWorkspaces(prev =>
      prev.map(w =>
        w.id === id ? { ...w, name: newName } : w
      )
    );
  }

  function deleteWorkspace(id) {
    if (id === "default") return;

    setWorkspaces(prev => prev.filter(w => w.id !== id));

    if (activeWorkspace === id) {
      setActiveWorkspace("default");
    }
  }

  // ---------- CONTEXT ----------
  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        activeWorkspaceObject,

        createWorkspace,
        switchWorkspace,
        renameWorkspace,
        deleteWorkspace
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  return useContext(WorkspaceContext);
}
