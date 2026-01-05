import { createContext, useContext } from "react";

export const RequestHubContext = createContext(null);

export function useRequestHub() {
  return useContext(RequestHubContext);
}
