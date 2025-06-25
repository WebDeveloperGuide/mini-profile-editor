import { ProtectedRoute } from "@/components/ui/auth/ProtectedRoute";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
