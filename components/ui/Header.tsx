"use client";

import Link from "next/link";
import { Button } from "./button";
import { useAuthStore } from "@/app/lib/stores/auth-store";

export default function Header() {
  const { isLoggedIn, login, logout } = useAuthStore();

  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  if (!hasHydrated) return null;

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
      <Link href="/" className="text-xl font-bold text-purple-700">
        My Profile App
      </Link>

      <div className="flex items-center space-x-4">
        {isLoggedIn && (
          <Link
            href="/edit-profile"
            className="text-sm font-medium hover:underline"
          >
            Edit Profile
          </Link>
        )}
        <Button
          variant={isLoggedIn ? "destructive" : "default"}
          onClick={isLoggedIn ? logout : login}
        >
          {isLoggedIn ? "Logout" : "Login"}
        </Button>
      </div>
    </header>
  );
}
