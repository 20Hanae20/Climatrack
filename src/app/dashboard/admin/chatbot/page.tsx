import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChatbotComponent from "@/components/ChatbotComponent";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AdminChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/dashboard/admin">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardTitle>Admin Assistant</CardTitle>
            <p className="text-sm text-purple-100 mt-2">
              Ask questions about user management, schedules, and system
              operations
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <ChatbotComponent />
          </CardContent>
        </Card>

        <Card className="bg-purple-50">
          <CardHeader>
            <CardTitle className="text-base">How can I help?</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-700 space-y-2">
            <p>👥 Manage users and accounts</p>
            <p>📅 Manage schedules and uploads</p>
            <p>⚠️ Handle absences and notifications</p>
            <p>📊 View system statistics</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
