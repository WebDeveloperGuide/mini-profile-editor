"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useEffect } from "react";
import { ProfileFormData, profileSchema } from "@/app/lib/validators/profile";
import { useToastStore } from "@/app/lib/stores/toast-store";

export default function EditProfilePage() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await fetch("/api/profile");
      if (!res.ok) throw new Error("Failed to load profile");
      return res.json();
    },
  });

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: async (updatedData: ProfileFormData) => {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (!res.ok) throw new Error("Failed to update");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      useToastStore.getState().showToast("Profile updated successfully!");
    },
  });

  const onSubmit = (formData: ProfileFormData) => {
    mutation.mutate(formData);
  };

  if (isLoading) return <p className="p-4 text-center">Loading profile...</p>;
  if (isError)
    return (
      <p className="p-4 text-center text-red-500">
        Error loading profile. Please try again.
      </p>
    );

  return (
    <main className="flex justify-center mt-10">
      <Card className="w-full max-w-md p-6 space-y-4 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">✏️ Edit Profile</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {["name", "bio", "email", "phone", "location"].map((field) => (
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="capitalize">
                {field}
              </Label>
              {field === "bio" ? (
                <Textarea
                  id={field}
                  {...register(field as keyof ProfileFormData)}
                />
              ) : (
                <Input
                  id={field}
                  {...register(field as keyof ProfileFormData)}
                />
              )}
              {errors[field as keyof ProfileFormData] && (
                <p className="text-red-500 text-sm">
                  {errors[field as keyof ProfileFormData]?.message?.toString()}
                </p>
              )}
            </div>
          ))}
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full"
          >
            {mutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
