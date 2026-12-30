import { Store } from "lucide-react";
import Link from "next/link";

function AccountHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Gold <span className="text-yellow-500">Laptop</span>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-yellow-600"
        >
          <Store size={18} />
          <span>Back to Store</span>
        </Link>
      </nav>
    </header>
  );
}

export default AccountHeader;
