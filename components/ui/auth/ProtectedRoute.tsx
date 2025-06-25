"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/app/lib/stores/auth-store";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const router = useRouter();

  useEffect(() => {
    if (hasHydrated && !isLoggedIn) {
      router.replace("/profile");
    }
  }, [hasHydrated, isLoggedIn, router]);

  if (!hasHydrated) return null;

  if (!isLoggedIn) return null;

  return <>{children}</>;
}
