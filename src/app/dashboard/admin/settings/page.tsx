"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  photoUrl?: string;
  role: string;
  isActive: boolean;
}

export default function AdminSettingsPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (storedUser.id) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/dashboard/admin">
          <Button variant="ghost">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardTitle>Admin Settings</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {user && (
              <div className="space-y-6">
                {user.photoUrl && (
                  <div className="flex justify-center">
                    <img
                      src={user.photoUrl}
                      alt={user.firstName}
                      className="w-32 h-32 rounded-full object-cover border-4 border-purple-600"
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      First Name
                    </label>
                    <p className="text-lg font-semibold">{user.firstName}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Last Name
                    </label>
                    <p className="text-lg font-semibold">{user.lastName}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Email
                    </label>
                    <p className="text-lg">{user.email}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Role
                    </label>
                    <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 text-purple-800 mt-2">
                      {user.role}
                    </span>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h3 className="font-semibold mb-3">System Settings</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>📊 System Status: Operational</p>
                      <p>📦 Database: SQLite (dev.db)</p>
                      <p>🔐 Authentication: JWT (30 days)</p>
                      <p>🎨 Theme: Light Mode</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
