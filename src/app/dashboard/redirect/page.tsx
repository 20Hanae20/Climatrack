"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!user?.role) {
      router.push("/auth/login");
      return;
    }

    // Redirect based on role
    const dashboardPath =
      user.role === "STUDENT"
        ? "/dashboard/student"
        : user.role === "TRAINER"
          ? "/dashboard/trainer"
          : "/dashboard/admin";

    router.push(dashboardPath);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p>Redirecting to your dashboard...</p>
      </div>
    </div>
  );
}
