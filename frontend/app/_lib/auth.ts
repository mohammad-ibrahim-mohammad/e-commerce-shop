import { cookies } from "next/headers";

export async function getCurrentUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get("jwt")?.value;

  if (!token) return null;

  const res = await fetch("http://localhost:2000/users/me", {
    headers: {
      Cookie: `jwt=${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) return null;

  const { data } = await res.json();

  return data.user;
}
