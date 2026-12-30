import ProfileForm from "@/app/_components/ProfileForm";
import UpdatePasswordForm from "@/app/_components/UpdatePasswordForm";
import { getCurrentUser } from "@/app/_lib/auth";
import { redirect } from "next/navigation";

async function Account() {
  const user = await getCurrentUser();

  if (!user) redirect("/login");
  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Account Settings</h1>
      </header>
      <ProfileForm user={user} />
      <UpdatePasswordForm />
    </>
  );
}

export default Account;
