"use client";

import AccountSideNav from "./AccountSideNav";
import AccountHeader from "./AccountHeader";
import { usePathname } from "next/navigation";

const links = [
  { href: "/me", label: "My Profile" },
  { href: "/orders", label: "My Orders" },
];

function AccountLayoutClient() {
  const pathname = usePathname();
  return (
    <>
      <AccountSideNav
        links={links}
        pathname={pathname}
        className="row-span-2"
      />

      <AccountHeader />
    </>
  );
}

export default AccountLayoutClient;
