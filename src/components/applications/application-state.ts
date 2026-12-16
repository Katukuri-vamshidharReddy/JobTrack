import type {
  ApplicationRecord,
  ApplicationStatusEvent,
} from "@/types/application";

export type ApplicationsState = {
  applications: ApplicationRecord[];
  statusEvents: ApplicationStatusEvent[];
};

export type ApplicationsAction =
  | {
      type: "add";
      application: ApplicationRecord;
      statusEvents: ApplicationStatusEvent[];
    }
  | {
      type: "update";
      application: ApplicationRecord;
      statusEvents: ApplicationStatusEvent[];
    }
  | {
      type: "delete";
      applicationId: string;
    };

export function applicationsReducer(
  state: ApplicationsState,
  action: ApplicationsAction,
): ApplicationsState {
  function replaceApplicationEvents(
    applicationId: string,
    statusEvents: ApplicationStatusEvent[],
  ): ApplicationStatusEvent[] {
    return [
      ...state.statusEvents.filter((event) => event.applicationId !== applicationId),
      ...statusEvents,
    ].sort((left, right) => left.occurredAt.localeCompare(right.occurredAt));
  }

  switch (action.type) {
    case "add":
      return {
        applications: [
          action.application,
          ...state.applications.filter(
            (application) => application.id !== action.application.id,
          ),
        ],
        statusEvents: replaceApplicationEvents(
          action.application.id,
          action.statusEvents,
        ),
      };

    case "update": {
      const exists = state.applications.some(
        (application) => application.id === action.application.id,
      );

      return {
        applications: exists
          ? state.applications.map((application) =>
              application.id === action.application.id
                ? action.application
                : application,
            )
          : [action.application, ...state.applications],
        statusEvents: replaceApplicationEvents(
          action.application.id,
          action.statusEvents,
        ),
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
