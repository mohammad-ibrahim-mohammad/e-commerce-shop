import { Search, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CartLink from "./CartLink";
import { getCurrentUser } from "../_lib/auth";

const linkClass =
  "rounded-sm py-2 transition-colors hover:text-gold-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ";

async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 border-b border-gray-200 bg-gray-50 px-4 py-3 md:flex md:gap-6 md:px-8 lg:px-16 lg:py-4">
      <Link href="/" className="shrink-0">
        <Image
          src="/logo.svg"
          alt="Gold Laptop logo"
          height={20}
          width={150}
          className="h-auto w-28 sm:w-32 md:w-37.5"
        />
      </Link>

      <div className="order-last col-span-2 flex min-w-0 items-center gap-2 rounded-full bg-gray-100 px-4 ring-1 ring-gray-200 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-gold-400 md:order-0 md:mx-auto md:max-w-md md:flex-1">
        <Search
          size={18}
          aria-hidden="true"
          className="shrink-0 text-gray-500"
        />

        <input
          type="search"
          aria-label="Search products"
          placeholder="Search..."
          className="h-10 w-full min-w-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
        />
      </div>

      <nav className="flex shrink-0 items-center gap-3 justify-self-end whitespace-nowrap text-xs font-semibold text-gray-600 sm:gap-5 sm:text-sm lg:gap-8">
        {user && (
          <Link href="/wishlist" className={linkClass}>
            Wishlist
          </Link>
        )}

        <CartLink href="/cart" className={linkClass} />

        {user ? (
          <Link
            href="/me"
            aria-label={`${user.name}'s account`}
            className="flex shrink-0 items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            {user.avatar ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_API_URL}/images/users/${user.avatar}`}
                alt={user.name}
                width={32}
                height={32}
                className="size-8 rounded-full object-cover ring-1 ring-gray-200 transition hover:ring-gold-400 sm:size-9"
              />
            ) : (
              <span className="flex size-8 items-center justify-center rounded-full bg-gray-200 text-gray-600 ring-1 ring-gray-200 transition hover:ring-gold-400 sm:size-9">
                <User size={18} aria-hidden="true" />
              </span>
            )}
          </Link>
        ) : (
          <Link href="/login" className={linkClass}>
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
