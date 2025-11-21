import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChatbotComponent from "@/components/ChatbotComponent";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function StudentChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/dashboard/student">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <CardTitle>Student Assistant</CardTitle>
            <p className="text-sm text-blue-100 mt-2">
              Ask questions about your schedule, attendance, courses, and more
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <ChatbotComponent />
          </CardContent>
        </Card>

        <Card className="bg-blue-50">
          <CardHeader>
            <CardTitle className="text-base">How can I help?</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 space-y-2">
            <p>📅 Ask about your course schedule</p>
            <p>✅ Check your attendance records</p>
            <p>📢 Get announcements and notifications</p>
            <p>👨‍🏫 Learn about your trainers</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
