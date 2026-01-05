import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useWorkspace } from "./WorkspaceContext";
import { useLocation } from "react-router-dom";


const MockServerContext = createContext();

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL + "/api"
});

export function MockServerProvider({ children }) {
  const { activeWorkspace } = useWorkspace();
  const [stubs, setStubs] = useState([]);
  const [activeStub, setActiveStub] = useState(null);
  const location = useLocation();

useEffect(() => {
  if (!location.state?.stubId) return;

  const stub = stubs.find(s => s.id === location.state.stubId);
  if (stub) setActiveStub(stub);
}, [location.state, stubs]);


  // LOAD STUBS
  useEffect(() => {
    if (!activeWorkspace) return;

    api.get(`/mock-stubs/${activeWorkspace}`)
      .then(res => setStubs(res.data))
      .catch(() => setStubs([]));
  }, [activeWorkspace]);

  // CREATE / UPDATE
  const createStub = async (stub) => {
    const res = await api.post("/mock-stubs", {
      ...stub,
      workspaceId: activeWorkspace
    });

    setStubs(prev => [res.data, ...prev]);
    setActiveStub(res.data);
  };

  // DELETE
  const deleteStub = async (id) => {
    // optional backend delete later
    setStubs(prev => prev.filter(s => s.id !== id));
    setActiveStub(null);
  };

  return (
    <MockServerContext.Provider value={{
      stubs,
      activeStub,
      setActiveStub,
      createStub,
      deleteStub
    }}>
      {children}
    </MockServerContext.Provider>
  );
}

export const useMockServer = () => useContext(MockServerContext);
