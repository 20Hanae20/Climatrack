"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Bell } from "lucide-react";
import Link from "next/link";

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "EXAM",
      title: "Exam Scheduled",
      message: "Your React Fundamentals exam is scheduled for Dec 15, 2025",
      isRead: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      type: "TRAINER_ABSENCE",
      title: "Trainer Absence",
      message:
        "Your trainer John Smith will be absent on Dec 10. Class will be rescheduled.",
      isRead: false,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "3",
      type: "ANNOUNCEMENT",
      title: "New Module Available",
      message: "TypeScript Advanced Concepts is now available to enroll",
      isRead: true,
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case "EXAM":
        return "📝";
      case "TRAINER_ABSENCE":
        return "⚠️";
      case "ANNOUNCEMENT":
        return "📢";
      default:
        return "🔔";
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link href="/dashboard/student">
          <Button variant="ghost">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {notifications.length === 0 ? (
              <p className="text-center text-gray-600 py-8">
                No notifications
              </p>
            ) : (
              <div className="space-y-3">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 rounded-lg border-l-4 cursor-pointer transition ${
                      notif.isRead
                        ? "bg-gray-50 border-gray-300"
                        : "bg-blue-50 border-blue-600"
                    }`}
                    onClick={() => markAsRead(notif.id)}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{getIcon(notif.type)}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold">{notif.title}</h3>
                        <p className="text-sm text-gray-700 mt-1">
                          {notif.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(notif.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {!notif.isRead && (
                        <div className="w-3 h-3 bg-blue-600 rounded-full mt-2"></div>
                      )}
                    </div>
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
