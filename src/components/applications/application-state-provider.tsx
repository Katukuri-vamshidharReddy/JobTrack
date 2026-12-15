"use client";

import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { applicationRecords } from "@/components/dashboard/mock-data";
import {
  applicationsReducer,
  type ApplicationsAction,
  type ApplicationsState,
} from "./application-state";

type ApplicationsContextValue = {
  state: ApplicationsState;
  dispatch: Dispatch<ApplicationsAction>;
};

const ApplicationsContext = createContext<ApplicationsContextValue | null>(
  null,
);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    applicationsReducer,
    applicationRecords,
    (applications): ApplicationsState => ({
      applications,
      statusEvents: [],
    }),
  );

  return (
    <ApplicationsContext.Provider value={{ state, dispatch }}>
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplicationsContext(): ApplicationsContextValue {
  const context = useContext(ApplicationsContext);
  if (!context) {
    throw new Error(
      "useApplicationsContext must be used within an ApplicationsProvider.",
    );
  }

  return context;
}
