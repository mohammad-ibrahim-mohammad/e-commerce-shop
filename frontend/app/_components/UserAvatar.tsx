import Image from "next/image";
import { User } from "../_helpers/types";

function UserAvatar({ user }: { user: User }) {
  const imageUrl = `${process.env.NEXT_PUBLIC_API_URL}/images/users/${user.avatar}`;

  return (
    <header className="mb-10 flex flex-wrap items-center gap-4">
      <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-slate-900">
        {user.avatar ? (
          <Image
            src={imageUrl}
            alt=""
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          user.name?.charAt(0)
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-xl font-semibold">{user.name}</h2>
        <p className="truncate text-sm text-slate-500">{user.email}</p>
      </div>

      <input
        type="file"
        name="avatar"
        accept="image/*"
        aria-label="Upload profile picture"
        className="w-full text-sm text-slate-500
      file:mr-3 file:cursor-pointer file:rounded-lg
      file:border-0 file:bg-yellow-400
      file:px-3 file:py-2
      file:font-semibold file:text-slate-900
      hover:file:bg-yellow-300
      sm:w-auto"
      />
    </header>
  );
}

export default UserAvatar;
