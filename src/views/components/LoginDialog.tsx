import type * as React from "react";

import { ModalFrame } from "@views/components/ModalFrame";

/** Props contract for the passive LoginDialog member sign-in modal. */
export interface ILoginDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (nextOpen: boolean) => void;
  readonly brandName: string;
  readonly loginSubmitted: boolean;
  readonly onSubmitLogin: () => void;
}

/**
 * Passive MVP member sign-in modal wrapping `ModalFrame` with accessible email/password inputs
 * and a live status announcement when credentials are submitted.
 */
export function LoginDialog({
  open,
  onOpenChange,
  brandName,
  loginSubmitted,
  onSubmitLogin,
}: ILoginDialogProps) {
  const formElementId = "healing-travel-login-form";

  const handleFormSubmit = (submitEvent: React.SubmitEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    onSubmitLogin();
  };

  const footerActions = (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(false)}
        className="border-border text-gray-90 hover:bg-gray-10 cursor-pointer rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold transition-colors"
      >
        Cancel
      </button>
      <button
        type="submit"
        form={formElementId}
        disabled={loginSubmitted}
        className="bg-green-90 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
      >
        {loginSubmitted ? "Signing In..." : "Sign In"}
      </button>
    </>
  );

  return (
    <ModalFrame
      open={open}
      onOpenChange={onOpenChange}
      title={`Welcome back to ${brandName}`}
      description="Sign in to sync your offline trail maps and upcoming camp schedules."
      footerNode={footerActions}
    >
      <form
        id={formElementId}
        onSubmit={handleFormSubmit}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="healing-travel-email"
            className="text-gray-90 text-sm font-medium"
          >
            Email
          </label>
          <input
            id="healing-travel-email"
            type="email"
            placeholder="explorer@healingtravel.camp"
            autoComplete="email"
            required
            className="border-input text-gray-90 placeholder:text-gray-20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm focus:border-green-50 focus:outline-2 focus:outline-green-50/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="healing-travel-password"
            className="text-gray-90 text-sm font-medium"
          >
            Password
          </label>
          <input
            id="healing-travel-password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="border-input text-gray-90 placeholder:text-gray-20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm focus:border-green-50 focus:outline-2 focus:outline-green-50/30"
          />
        </div>

        {loginSubmitted && (
          <p
            role="status"
            className="rounded-lg bg-green-50/10 px-3 py-2 text-sm font-medium text-green-50"
          >
            Signed in! Redirecting to your camp dashboard...
          </p>
        )}
      </form>
    </ModalFrame>
  );
}
