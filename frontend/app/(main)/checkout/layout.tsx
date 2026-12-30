import { getCurrentUser } from "@/app/_lib/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

async function CheckoutLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  return <>{children}</>;
}

export default CheckoutLayout;
