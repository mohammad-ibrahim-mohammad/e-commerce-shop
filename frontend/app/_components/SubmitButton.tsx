"use client";
import { useFormStatus } from "react-dom";

interface Props {
  children: React.ReactNode;
  label: string;
}
function Button({ children, label }: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="mt-2 w-full rounded-xl bg-yellow-400 py-3 font-semibold text-gray-900 transition-all duration-200 hover:bg-yellow-500 active:scale-[0.98] cursor-pointer"
    >
      {pending ? label : children}
    </button>
  );
}

export default Button;
