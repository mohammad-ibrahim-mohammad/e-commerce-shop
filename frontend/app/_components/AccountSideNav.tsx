import Link from "next/link";
import { logout } from "../_lib/actions";

interface Props {
  links: { href: string; label: string }[];
  pathname: string;
  className: string;
}

function AccountSideNav({ links, pathname, className }: Props) {
  return (
    <aside
      className={`${className} shrink-0 border-b border-slate-200 bg-white px-4 py-6 md:w-64 md:border-b-0 md:border-r md:py-8`}
    >
      <div className="md:sticky md:top-8">
        <div className="mb-6 px-3">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            My Account
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage your account settings
          </p>
        </div>

        <nav aria-label="Account navigation">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Account Settings
          </p>

          <ul className="flex gap-1 overflow-x-auto p-1 md:flex-col">
            {links.map(({ href, label }) => {
              const active =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      active
                        ? "bg-amber-100 text-amber-900"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-6 border-t border-slate-200 pt-4">
          <form action={logout}>
            <button
              type="submit"
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              Logout
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}

export default AccountSideNav;
