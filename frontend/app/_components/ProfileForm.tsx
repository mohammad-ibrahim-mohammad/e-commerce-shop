"use client";
import { useActionState } from "react";

import { updateProfile } from "../_lib/actions";
import Field from "./FormField";
import { FormState, User } from "../_helpers/types";
import UserAvatar from "./UserAvatar";

export function ProfileForm({ user }: { user: User }) {
  const [state, action, pending] = useActionState(
    updateProfile,
    {} as FormState,
  );
  const values = state.values ?? user;

  return (
    <section className="border-t border-gray-200 py-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Personal Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your personal details and contact information.
        </p>
      </div>
      <form
        action={action}
        noValidate
        className="space-y-5 border border-gray-200 px-8 py-6 bg-white rounded-xl"
      >
        <UserAvatar user={user} />
        <Field
          label="Name"
          name="name"
          autoComplete="name"
          defaultValue={values?.name}
          error={state.errors?.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values?.email}
          error={state.errors?.email}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={values?.phone}
          error={state.errors?.phone}
        />
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            disabled={pending}
            className="rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Saving..." : "Save changes"}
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
export default ProfileForm;
