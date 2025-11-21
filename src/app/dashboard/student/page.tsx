"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertCircle,
  Camera,
  CheckCircle,
  Clock,
  LogOut,
  Menu,
  MessageSquare,
  RefreshCw,
  Settings,
  User,
  X,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface StudentDashboardProps {
  studentId: string;
}

interface Course {
  id: string;
  name: string;
  module: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  room?: string;
  trainer?: {
    user?: {
      firstName: string;
      lastName: string;
    };
  };
}

interface Attendance {
  id: string;
  date: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
  method: string;
  confidenceScore?: number;
  course?: Course;
}

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
}

export default function StudentDashboard() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [student, setStudent] = useState<any>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [confidenceScore, setConfidenceScore] = useState(0);

  // Fetch student data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        if (!user?.id) {
          router.push("/auth/login");
          return;
        }

        // Get student data
        const res = await fetch(`/api/students/${user.id}`);
        if (!res.ok) throw new Error("Failed to fetch student data");
        const data = await res.json();

        setStudent(data.student);
        setCourses(
          data.student?.courseEnrollments?.map((e: any) => e.course) || []
        );
        setAttendances(data.student?.attendances || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch student data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  // Start camera for facial recognition
  const startCamera = async () => {
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError("Failed to access camera");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach((track) => track.stop());
    setCameraActive(false);
  };

  // Capture and process facial recognition
  const captureAndCheckIn = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const context = canvasRef.current.getContext("2d");
    if (!context) return;

    // Draw video frame to canvas
    context.drawImage(videoRef.current, 0, 0, 320, 240);

    // In a real app, you'd send this to a facial recognition API
    // For demo, simulate successful recognition
    setFaceDetected(true);
    setConfidenceScore(94);

    // Simulate check-in after 2 seconds
    setTimeout(() => {
      recordAttendance("FACIAL_RECOGNITION");
    }, 1500);
  };

  const recordAttendance = async (method: string) => {
    try {
      const firstCourse = courses[0];
      if (!firstCourse) {
        setError("No courses enrolled");
        return;
      }

      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: student.id,
          courseId: firstCourse.id,
          date: new Date().toISOString(),
          status: "PRESENT",
          method: method,
          confidenceScore: method === "FACIAL_RECOGNITION" ? 94 : undefined,
        }),
      });

      if (!res.ok) throw new Error("Failed to record attendance");

      stopCamera();
      setFaceDetected(false);
      alert("Check-in successful!");
      // Refresh attendances
      location.reload();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to record attendance"
      );
    }
  };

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

  const presentCount = attendances.filter(
    (a) => a.status === "PRESENT"
  ).length;
  const absentCount = attendances.filter((a) => a.status === "ABSENT").length;
  const attendancePercentage =
    attendances.length > 0
      ? Math.round((presentCount / attendances.length) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Workshop AI
            </h1>
            <span className="text-sm text-gray-600">Student Dashboard</span>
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
                <Link href="/dashboard/student/profile">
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
            <Link href="/dashboard/student/profile">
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
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
          <CardHeader>
            <CardTitle>
              Welcome back, {student?.user?.firstName}! 👋
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Today is a great day to learn. Let's start with attendance!</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Facial Recognition Check-in */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-blue-600" />
                Facial Recognition
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!cameraActive ? (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Use your camera to check-in with facial recognition
                  </p>
                  <Button
                    onClick={startCamera}
                    className="w-full bg-blue-600"
                  >
                    Start Camera
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <video
                      ref={videoRef}
                      className="w-full rounded-lg bg-black"
                      autoPlay
                      playsInline
                    />
                    <canvas
                      ref={canvasRef}
                      width={320}
                      height={240}
                      className="hidden"
                    />
                  </div>

                  {faceDetected && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm font-semibold text-green-700 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Face Detected!
                      </p>
                      <p className="text-xs text-green-600 mt-1">
                        Confidence: {confidenceScore}%
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      onClick={captureAndCheckIn}
                      className="flex-1 bg-green-600"
                    >
                      Capture
                    </Button>
                    <Button
                      onClick={stopCamera}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Attendance Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Attendance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {attendancePercentage}%
                </div>
                <p className="text-sm text-gray-600">Attendance Rate</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Present:</span>
                  <span className="font-semibold text-green-600">
                    {presentCount}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Absent:</span>
                  <span className="font-semibold text-red-600">
                    {absentCount}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-purple-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/dashboard/student/chatbot">
                <Button className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Ask Chatbot
                </Button>
              </Link>
              <Link href="/dashboard/student/schedule">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  My Schedule
                </Button>
              </Link>
              <Link href="/dashboard/student/notifications">
                <Button variant="outline" className="w-full justify-start">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Notifications
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses */}
        <Card>
          <CardHeader>
            <CardTitle>Enrolled Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {courses.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No courses enrolled yet
              </p>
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
                      {course.room && <p>📍 Room: {course.room}</p>}
                      {course.trainer?.user && (
                        <p>
                          👨‍🏫{" "}
                          {course.trainer.user.firstName +
                            " " +
                            course.trainer.user.lastName}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            {attendances.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No attendance records yet
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Date</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Method</th>
                      <th className="text-left py-2">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendances.slice(0, 5).map((attendance) => (
                      <tr key={attendance.id} className="border-b">
                        <td className="py-2">
                          {new Date(attendance.date).toLocaleDateString()}
                        </td>
                        <td className="py-2">
                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold ${
                              attendance.status === "PRESENT"
                                ? "bg-green-100 text-green-800"
                                : attendance.status === "ABSENT"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {attendance.status}
                          </span>
                        </td>
                        <td className="py-2">{attendance.method}</td>
                        <td className="py-2">
                          {attendance.confidenceScore
                            ? `${attendance.confidenceScore}%`
                            : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
