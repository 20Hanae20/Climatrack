"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Clock, MapPin } from "lucide-react";
import Link from "next/link";

interface Course {
  id: string;
  name: string;
  module: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  room?: string;
  group: string;
  trainer?: {
    user?: {
      firstName: string;
      lastName: string;
    };
  };
}

export default function SchedulePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const res = await fetch(`/api/students/${user.id}`);
        if (res.ok) {
          const data = await res.json();
          const enrolledCourses = data.student?.courseEnrollments?.map(
            (e: any) => e.course
          );
          setCourses(enrolledCourses || []);
        }
      } catch (err) {
        console.error("Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const daysOrder = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const coursesByDay = daysOrder.reduce(
    (acc, day) => {
      acc[day] = courses.filter((c) => c.dayOfWeek === day);
      return acc;
    },
    {} as Record<string, Course[]>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link href="/dashboard/student">
          <Button variant="ghost">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <CardTitle>My Schedule</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {loading ? (
              <p>Loading schedule...</p>
            ) : courses.length === 0 ? (
              <p className="text-center text-gray-600 py-8">
                No courses scheduled
              </p>
            ) : (
              <div className="space-y-6">
                {daysOrder.map((day) => (
                  <div key={day}>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      {day}
                    </h3>
                    {coursesByDay[day].length === 0 ? (
                      <p className="text-sm text-gray-500">No classes</p>
                    ) : (
                      <div className="space-y-2">
                        {coursesByDay[day].map((course) => (
                          <div
                            key={course.id}
                            className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg hover:shadow-md transition"
                          >
                            <h4 className="font-semibold text-blue-900">
                              {course.name}
                            </h4>
                            <p className="text-sm text-gray-700 mb-2">
                              {course.module}
                            </p>

                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock className="h-4 w-4" />
                                <span>
                                  {course.startTime} - {course.endTime}
                                </span>
                              </div>
                              {course.room && (
                                <div className="flex items-center gap-2 text-gray-600">
                                  <MapPin className="h-4 w-4" />
                                  <span>{course.room}</span>
                                </div>
                              )}
                              <div className="text-gray-600">
                                👥 {course.group}
                              </div>
                            </div>

                            {course.trainer?.user && (
                              <div className="mt-2 text-sm text-gray-700">
                                <strong>Trainer:</strong>{" "}
                                {course.trainer.user.firstName}{" "}
                                {course.trainer.user.lastName}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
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
