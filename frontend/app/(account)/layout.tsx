import { redirect } from "next/navigation";
import { getCurrentUser } from "../_lib/auth";
import AccountLayoutClient from "../_components/AccountLayoutClient";

interface Props {
  children: React.ReactNode;
}

async function AccountLayout({ children }: Props) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  return (
    <div className="grid grid-cols-[16rem_1fr] grid-rows-[4rem_1fr] min-h-screen bg-slate-50 text-slate-900 md:flex-row">
      <AccountLayoutClient />

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <div className="w-full p-5 md:p-8">{children}</div>
      </main>
    </div>
  );
}

export default AccountLayout;
