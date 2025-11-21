import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChatbotComponent from "@/components/ChatbotComponent";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TrainerChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/dashboard/trainer">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <CardTitle>Trainer Assistant</CardTitle>
            <p className="text-sm text-green-100 mt-2">
              Ask questions about your classes, students, schedule, and events
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <ChatbotComponent />
          </CardContent>
        </Card>

        <Card className="bg-green-50">
          <CardHeader>
            <CardTitle className="text-base">How can I help?</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 space-y-2">
            <p>📅 Manage your course schedule</p>
            <p>👥 Get information about your students</p>
            <p>📊 View class attendance</p>
            <p>🗓️ Plan events and announcements</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
