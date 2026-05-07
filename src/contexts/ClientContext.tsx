import { createContext, useContext, useState, ReactNode } from "react";

export interface ClientMetrics {
  cognitive: number;
  behavioral: number;
  emotional: number;
  executive: number;
}

export interface Client {
  id: string;
  name: string;
  age: number;
  branch: string;
  diagnosis: string;
  lastVisit: string;
  provider: string;
  facility: string;
  status: "active" | "inactive" | "critical";
  metrics: ClientMetrics;
}

const defaultClient: Client = {
  id: "MC-2024-001",
  name: "J. Martinez",
  age: 34,
  branch: "Army / 11B",
  diagnosis: "ADHD-C + PTSD",
  lastVisit: "Apr 8, 2026",
  provider: "Dr. Chen, MD",
  facility: "VA Medical Center",
  status: "active",
  metrics: {
    cognitive: 62,
    behavioral: 35,
    emotional: 48,
    executive: 41,
  },
};

interface ClientContextValue {
  client: Client;
  setClient: (c: Client) => void;
}

const ClientContext = createContext<ClientContextValue>({
  client: defaultClient,
  setClient: () => {},
});

export function ClientProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<Client>(defaultClient);
  return (
    <ClientContext.Provider value={{ client, setClient }}>
      {children}
    </ClientContext.Provider>
  );
}

export function useClient() {
  return useContext(ClientContext);
}
