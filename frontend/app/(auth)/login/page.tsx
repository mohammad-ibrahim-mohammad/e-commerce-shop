import Button from "@/app/_components/SubmitButton";
import { login } from "@/app/_lib/actions";
import Link from "next/link";

const inputStyles =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-100";

const labelStyles = "text-sm font-semibold text-gray-700";

function Login() {
  return (
    <div className="w-full max-w-xl">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Sign in to your account to continue shopping.
        </p>
      </div>

      <form className="flex w-full flex-col gap-5" action={login}>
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
          <label htmlFor="password" className={labelStyles}>
            Password
          </label>

          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            className={inputStyles}
            required
          />

          <Link
            href="/forgot-password"
            className="self-start text-sm font-semibold text-yellow-600 transition-colors hover:text-yellow-700"
          >
            Forgot password?
          </Link>
        </div>

        <Button label="Submitting...">Sign in</Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-yellow-600 transition-colors hover:text-yellow-700 cursor-pointer"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}

export default Login;
