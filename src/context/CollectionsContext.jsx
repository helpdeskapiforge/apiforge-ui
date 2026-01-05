import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { useWorkspace } from "./WorkspaceContext";
import axios from "axios";

const CollectionsContext = createContext();

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL + "/api"
});

// attach token automatically
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ================= UTILS ================= */

// convert [{key,value}] → { key: value }
const kvArrayToObject = (arr) => {
  if (!Array.isArray(arr)) return arr || {};
  return arr.reduce((acc, cur) => {
    if (cur.key) acc[cur.key] = cur.value;
    return acc;
  }, {});
};

export function CollectionsProvider({ children }) {
  const { activeWorkspace } = useWorkspace();

  // ================= STATE =================
  const [collections, setCollections] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [history, setHistory] = useState([]);

  // ================= LOAD FROM BACKEND =================
  useEffect(() => {
    if (!activeWorkspace) return;

    api.get(`/collections/${activeWorkspace}`)
      .then(res => setCollections(res.data))
      .catch(() => setCollections([]));

    api.get(`/history/${activeWorkspace}`)
      .then(res => setHistory(res.data))
      .catch(() => setHistory([]));

    setSelectedRequest(null);
  }, [activeWorkspace]);

  // ================= HISTORY =================
  const logHistory = async (entry) => {
    const payload = {
      workspaceId: activeWorkspace,
      ...entry
    };

    try {
      const res = await api.post("/history", payload);
      setHistory(prev => [res.data, ...prev]);
    } catch {
      setHistory(prev => [
        { id: uuid(), timestamp: new Date().toISOString(), ...payload },
        ...prev
      ]);
    }
  };

  // ================= COLLECTION =================
  const createCollection = async (name) => {
    const res = await api.post("/collections", {
      name,
      workspaceId: activeWorkspace
    });
    setCollections(prev => [...prev, res.data]);
  };

  const deleteCollection = async (collectionId) => {
    setCollections(prev => prev.filter(c => c.id !== collectionId));
  };

  const renameCollection = async (collectionId, newName) => {
    setCollections(prev =>
      prev.map(c => c.id === collectionId ? { ...c, name: newName } : c)
    );
  };

  // ================= FOLDER =================
const addFolderToCollection = async (collectionId, name = "New Folder") => {
  const res = await api.post("/folders", { name, collectionId });

  setCollections(prev =>
    prev.map(c =>
      c.id === collectionId
        ? {
            ...c,
            folders: [
              ...c.folders,
              {
                ...res.data,
                requests: [] // ✅ normalize here
              }
            ]
          }
        : c
    )
  );
};


  const addSubFolder = addFolderToCollection;

  const deleteFolder = async (collectionId, folderId) => {
    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? { ...c, folders: c.folders.filter(f => f.id !== folderId) }
          : c
      )
    );
  };

  const renameFolder = async (collectionId, folderId, newName) => {
    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === folderId ? { ...f, name: newName } : f
              )
            }
          : c
      )
    );
  };

  // ================= REQUEST =================
  const addRequestToFolder = async (collectionId, folderId, request) => {
    const payload = {
      folderId,
      name: request.name || "Untitled Request",
      method: request.method,
      url: request.url,
      body: request.body,
      params: kvArrayToObject(request.params),
      headers: kvArrayToObject(request.headers)
    };

    const res = await api.post("/requests", payload);

    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === folderId
                  ? { ...f, requests: [...f.requests, res.data] }
                  : f
              )
            }
          : c
      )
    );
  };

  const saveRequestToFolder = addRequestToFolder;

  const deleteRequest = async (collectionId, folderId, requestId) => {
    await api.delete(`/requests/${requestId}`);

    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === folderId
                  ? {
                      ...f,
                      requests: f.requests.filter(r => r.id !== requestId)
                    }
                  : f
              )
            }
          : c
      )
    );
  };

  const renameRequest = async (collectionId, folderId, requestId, newName) => {
    await api.put(`/requests/${requestId}`, { name: newName });

    setCollections(prev =>
      prev.map(c =>
        c.id === collectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === folderId
                  ? {
                      ...f,
                      requests: f.requests.map(r =>
                        r.id === requestId ? { ...r, name: newName } : r
                      )
                    }
                  : f
              )
            }
          : c
      )
    );
  };

  // ================= MOVE =================
  const moveRequest = async (
    fromCollectionId,
    fromFolderId,
    toCollectionId,
    toFolderId,
    request
  ) => {
    await api.put(`/requests/${request.id}`, { folderId: toFolderId });

    setCollections(prev => {
      let extracted = null;

      const removed = prev.map(c =>
        c.id === fromCollectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === fromFolderId
                  ? {
                      ...f,
                      requests: f.requests.filter(r => {
                        if (r.id === request.id) {
                          extracted = r;
                          return false;
                        }
                        return true;
                      })
                    }
                  : f
              )
            }
          : c
      );

      if (!extracted) return prev;

      return removed.map(c =>
        c.id === toCollectionId
          ? {
              ...c,
              folders: c.folders.map(f =>
                f.id === toFolderId
                  ? { ...f, requests: [...f.requests, extracted] }
                  : f
              )
            }
          : c
      );
    });
  };

  // ================= SELECT =================
  const selectRequest = (req) => {
    setSelectedRequest(req);
  };

  return (
    <CollectionsContext.Provider
      value={{
        collections,
        selectedRequest,
        history,

        logHistory,

        createCollection,
        deleteCollection,
        renameCollection,

        addFolderToCollection,
        addSubFolder,
        deleteFolder,
        renameFolder,

        addRequestToFolder,
        saveRequestToFolder,
        deleteRequest,
        renameRequest,
        moveRequest,

        selectRequest
      }}
    >
      {children}
    </CollectionsContext.Provider>
  );
}

export const useCollections = () => useContext(CollectionsContext);
