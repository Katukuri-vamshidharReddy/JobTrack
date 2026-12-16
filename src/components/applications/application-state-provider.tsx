"use client";

import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/types/application";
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

type ApplicationsProviderProps = {
  children: ReactNode;
  initialApplications: ApplicationRecord[];
  initialStatusEvents: ApplicationStatusEvent[];
};

export function ApplicationsProvider({
  children,
  initialApplications,
  initialStatusEvents,
}: ApplicationsProviderProps) {
  const [state, dispatch] = useReducer(applicationsReducer, {
    applications: initialApplications,
    statusEvents: initialStatusEvents,
  });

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
