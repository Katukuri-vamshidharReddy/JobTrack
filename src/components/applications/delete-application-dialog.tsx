"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { ApplicationRecord } from "@/components/dashboard/mock-data";

type DeleteApplicationDialogProps = {
  application: ApplicationRecord;
  returnFocusTarget: HTMLButtonElement | null;
  fallbackFocusRef: RefObject<HTMLHeadingElement | null>;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteApplicationDialog({
  application,
  returnFocusTarget,
  fallbackFocusRef,
  onCancel,
  onConfirm,
}: DeleteApplicationDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const onCancelRef = useRef(onCancel);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    const fallbackFocusTarget = fallbackFocusRef.current;
    cancelButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCancelRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (returnFocusTarget?.isConnected) {
        returnFocusTarget.focus();
      } else {
        fallbackFocusTarget?.focus();
      }
    };
  }, [fallbackFocusRef, returnFocusTarget]);

  return (
    <div
      ref={dialogRef}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-application-title"
      aria-describedby="delete-application-description"
      tabIndex={-1}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="flex size-11 items-center justify-center rounded-full bg-red-50 text-red-700">
          <svg
            aria-hidden="true"
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2
          className="mt-4 text-lg font-semibold text-slate-950"
          id="delete-application-title"
        >
          Delete application?
        </h2>
        <p
          className="mt-2 text-sm leading-6 text-slate-600"
          id="delete-application-description"
        >
          Delete <span className="font-semibold text-slate-900">{application.jobTitle}</span> at{" "}
          <span className="font-semibold text-slate-900">{application.company}</span>? This action
          cannot be undone.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-11 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
