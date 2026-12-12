import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/components/dashboard/mock-data";

export type ApplicationsState = {
  applications: ApplicationRecord[];
  statusEvents: ApplicationStatusEvent[];
};

export type ApplicationsAction =
  | {
      type: "add";
      application: ApplicationRecord;
      statusEvent: ApplicationStatusEvent;
    }
  | {
      type: "update";
      application: ApplicationRecord;
      statusEvent: ApplicationStatusEvent | null;
    }
  | {
      type: "delete";
      applicationId: string;
    };

export function applicationsReducer(
  state: ApplicationsState,
  action: ApplicationsAction,
): ApplicationsState {
  switch (action.type) {
    case "add":
      return {
        applications: [action.application, ...state.applications],
        statusEvents: [...state.statusEvents, action.statusEvent],
      };

    case "update": {
      const existing = state.applications.find(
        (application) => application.id === action.application.id,
      );
      if (!existing) return state;

      const statusChanged = existing.status !== action.application.status;
      const updatedApplication = {
        ...action.application,
        id: existing.id,
      };

      return {
        applications: state.applications.map((application) =>
          application.id === existing.id ? updatedApplication : application,
        ),
        statusEvents:
          statusChanged && action.statusEvent
            ? [...state.statusEvents, action.statusEvent]
            : state.statusEvents,
      };
    }

    case "delete":
      return {
        applications: state.applications.filter(
          (application) => application.id !== action.applicationId,
        ),
        statusEvents: state.statusEvents.filter(
          (event) => event.applicationId !== action.applicationId,
        ),
      };
  }
}
