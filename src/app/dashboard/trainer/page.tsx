"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertCircle,
  LogOut,
  Menu,
  MessageSquare,
  RefreshCw,
  User,
  X,
  Users,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Course {
  id: string;
  name: string;
  module: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  group: string;
  room?: string;
}

interface Student {
  id: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
    photoUrl?: string;
  };
  group: string;
}

export default function TrainerDashboard() {
  const router = useRouter();

  const [trainer, setTrainer] = useState<any>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        if (!user?.id) {
          router.push("/auth/login");
          return;
        }

        // Fetch trainer data
        const trainerRes = await fetch(`/api/trainers/${user.id}`);
        if (!trainerRes.ok) throw new Error("Failed to fetch trainer data");
        const trainerData = await trainerRes.json();

        setTrainer(trainerData.trainer);
        setCourses(trainerData.trainer?.courses || []);
        setStudents(trainerData.trainer?.students || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch trainer data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    localStorage.removeItem("user");
    router.push("/auth/login");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Workshop AI
            </h1>
            <span className="text-sm text-gray-600">Trainer Dashboard</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <RefreshCw className="h-5 w-5" />
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            {!menuOpen && (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/dashboard/trainer/profile">
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                </Link>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t p-4 space-y-2">
            <Link href="/dashboard/trainer/profile">
              <Button className="w-full justify-start">
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </Link>
            <Button
              className="w-full justify-start"
              variant="destructive"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Welcome Card */}
        <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0">
          <CardHeader>
            <CardTitle>
              Welcome, {trainer?.user?.firstName}! 👋
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              Manage your classes, students, and keep track of attendance
              records
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Courses Summary */}
          <Card>
            <CardHeader>
              <CardTitle>My Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {courses.length}
              </div>
              <p className="text-sm text-gray-600">Active courses</p>
              <Link href="/dashboard/trainer/schedule">
                <Button className="w-full mt-4">View Schedule</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Students Summary */}
          <Card>
            <CardHeader>
              <CardTitle>My Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {students.length}
              </div>
              <p className="text-sm text-gray-600">Total students</p>
              <Link href="/dashboard/trainer/students">
                <Button className="w-full mt-4">Manage Students</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/dashboard/trainer/chatbot">
                <Button className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Ask Chatbot
                </Button>
              </Link>
              <Link href="/dashboard/trainer/attendance">
                <Button variant="outline" className="w-full justify-start">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Attendance
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* My Courses */}
        <Card>
          <CardHeader>
            <CardTitle>My Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {courses.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No courses yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 border rounded-lg hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-lg">{course.name}</h3>
                    <p className="text-sm text-gray-600">{course.module}</p>
                    <div className="mt-3 space-y-1 text-sm">
                      <p>
                        📅 {course.dayOfWeek} - {course.startTime} to{" "}
                        {course.endTime}
                      </p>
                      <p>👥 Group: {course.group}</p>
                      {course.room && <p>📍 Room: {course.room}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* My Students */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              My Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            {students.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No students yet
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {students.map((student) => (
                  <div key={student.id} className="p-4 border rounded-lg">
                    {student.user.photoUrl && (
                      <img
                        src={student.user.photoUrl}
                        alt={student.user.firstName}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                    )}
                    <h3 className="font-semibold">
                      {student.user.firstName} {student.user.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {student.user.email}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Group: {student.group}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
