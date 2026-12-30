"use client";

import { useActionState } from "react";
import { FormState } from "../_helpers/types";
import { updatePassword } from "../_lib/actions";
import Field from "./FormField";

function UpdatePasswordForm() {
  const [state, action, pending] = useActionState(
    updatePassword,
    {} as FormState,
  );

  return (
    <section className="border-t border-gray-200 py-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Change Password</h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your password to keep your account secure.
        </p>
      </div>
      <form
        action={action}
        noValidate
        className="space-y-5 border border-gray-200 px-8 py-6 bg-white rounded-xl"
      >
        <Field
          label="Current Password"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          error={state.errors?.currentPassword}
        />

        <Field
          label="New Password"
          name="password"
          type="password"
          autoComplete="new-password"
          error={state.errors?.password}
        />

        <Field
          label="Confirm New Password"
          name="passwordConfirm"
          type="password"
          autoComplete="new-password"
          error={state.errors?.passwordConfirm}
        />

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            disabled={pending}
            className="rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Updating..." : "Update password"}
          </button>

          {!pending && state.message && (
            <p
              role="status"
              className={`text-sm font-medium ${
                state.ok
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {state.message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

export default UpdatePasswordForm;
