import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type Profile = {
  name: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
};

export default async function ProfilePage() {
  const res = await fetch("http://localhost:3000/api/profile", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  const profile: Profile = await res.json();

  return (
    <main className="flex justify-center mt-10">
      <Card className="w-full max-w-md p-6 space-y-4 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">👤 Public Profile</h2>
        {Object.entries(profile).map(([key, value]) => (
          <div key={key} className="space-y-2">
            <Label className="capitalize">{key}</Label>
            <p className="text-sm text-gray-700">{value}</p>
          </div>
        ))}
      </Card>
    </main>
  );
}
