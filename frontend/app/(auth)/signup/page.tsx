import { signup } from "@/app/_lib/actions";
import Link from "next/link";
import Button from "@/app/_components/SubmitButton";

const inputStyles =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100";

const labelStyles = "text-sm font-semibold text-gray-700";

function Signup() {
  return (
    <div className="w-full max-w-xl">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Join Gold Laptop and discover your next favorite device.
        </p>
      </div>

      <form className="flex w-full flex-col gap-5" action={signup}>
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelStyles}>
            Full name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your full name"
            autoComplete="name"
            className={inputStyles}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelStyles}>
            Email address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="example@email.com"
            autoComplete="email"
            className={inputStyles}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelStyles}>
            Phone number
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder="+1 234 567 890"
            autoComplete="tel"
            className={inputStyles}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="password" className={labelStyles}>
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Create a password"
            autoComplete="new-password"
            className={inputStyles}
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="passwordConfirm" className={labelStyles}>
            Password
          </label>
          <input
            type="password"
            name="passwordConfirm"
            id="passwordConfirm"
            placeholder="Confirm your password"
            autoComplete="new-password"
            className={inputStyles}
            required
          />
        </div>

        <Button label="Submitting...">Create account</Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-yellow-600 hover:text-yellow-700 cursor-pointer"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default Signup;
