"use client";

import { logout } from "@/app/actions/auth";
import { useFormStatus } from "react-dom";

function LogoutButtonContent() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Signing Out..." : "Sign Out"}
    </button>
  );
}

export default function LogoutButton() {
  return (
    <form action={logout}>
      <LogoutButtonContent />
    </form>
  );
}