/* Development-only page: recognition test
   Moved out of `src/app` so production build does not include it.
   To view this page in development, import it into a dev route or run it via a small dev-only server.
*/

"use client";

import { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import {
  Camera,
  CameraOff,
  User,
  CheckCircle,
  XCircle,
  RefreshCw,
  Sparkles,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

interface RecognizedPerson {
  id: string;
  name: string;
  role: "student" | "trainer" | "admin";
  studentId?: string;
  confidence: number;
  timestamp: Date;
}

export default function DevRecognitionTest() {
  const { toast } = useToast();
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);
  const [recognizedPerson, setRecognizedPerson] =
    useState<RecognizedPerson | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Liste simulée des personnes enregistrées
  const mockPersons = [
    {
      id: "1",
      name: "Marie Dupont",
      role: "student" as const,
      studentId: "STU001",
    },
    {
      id: "2",
      name: "Pierre Martin",
      role: "student" as const,
      studentId: "STU002",
    },
    { id: "3", name: "M. Dubois", role: "trainer" as const },
    { id: "4", name: "Mme Laurent", role: "trainer" as const },
    { id: "5", name: "Admin System", role: "admin" as const },
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: 640,
          height: 480,
          facingMode: "user",
        },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        setError(null);
      }
    } catch (err) {
      setError(
        "Impossible d'accéder à la caméra. Veuillez vérifier les permissions."
      );
      console.error("Camera error:", err);
      toast({
        title: "Erreur de caméra",
        description:
          "Impossible d'accéder à la caméra. Veuillez vérifier les permissions.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  };

  const startTestRecognition = () => {
    if (!cameraActive) {
      setError("Veuillez d'abord activer la caméra");
      return;
    }

    setIsScanning(true);
    setScanProgress(0);
    setError(null);
    setRecognizedPerson(null);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      const randomPerson =
        mockPersons[Math.floor(Math.random() * mockPersons.length)];
      const confidence = 85 + Math.random() * 14;

      const recognized: RecognizedPerson = {
        ...randomPerson,
        confidence: Math.round(confidence),
        timestamp: new Date(),
      };

      setRecognizedPerson(recognized);
      setIsScanning(false);
      setScanProgress(0);

      toast({
        title: "Personne reconnue",
        description: `${recognized.name} a été identifié(e) avec ${Math.round(
          confidence
        )}% de confiance.`,
      });
      if (confidence >= 85) {
        setTimeout(() => {
          localStorage.setItem("userRole", recognized.role);
          localStorage.setItem(
            "userEmail",
            `${recognized.name.toLowerCase().replace(/\s+/g, ".")}@ista-ntic.ma`
          );
          localStorage.setItem("userName", recognized.name);
          if (recognized.studentId) {
            localStorage.setItem("studentId", recognized.studentId);
          }

          if (recognized.role === "student") {
            router.push("/student/dashboard");
          } else if (recognized.role === "trainer") {
            router.push("/dashboard");
          } else {
            router.push("/admin/dashboard");
          }
        }, 3000);
      }
    }, 2000);
  };

  const handleNavigateToRole = () => {
    if (!recognizedPerson) return;

    localStorage.setItem("userRole", recognizedPerson.role);
    localStorage.setItem(
      "userEmail",
      `${recognizedPerson.name.toLowerCase().replace(/\s+/g, ".")}@ista-ntic.ma`
    );
    localStorage.setItem("userName", recognizedPerson.name);
    if (recognizedPerson.studentId) {
      localStorage.setItem("studentId", recognizedPerson.studentId);
    }

    toast({
      title: "Redirection",
      description: `Redirection vers votre espace ${
        recognizedPerson.role === "student"
          ? "Stagiaire"
          : recognizedPerson.role === "trainer"
          ? "Formateur"
          : "Admin"
      }`,
    });

    setTimeout(() => {
      if (recognizedPerson.role === "student") {
        router.push("/student/dashboard");
      } else if (recognizedPerson.role === "trainer") {
        router.push("/dashboard");
      } else {
        router.push("/admin/dashboard");
      }
    }, 1000);
  };

  const resetTest = () => {
    setRecognizedPerson(null);
    setScanProgress(0);
    setError(null);
    toast({
      title: "Test réinitialisé",
      description: "Vous pouvez recommencer le test de reconnaissance.",
    });
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "student":
        return <Badge className="bg-blue-100 text-blue-800">Stagiaire</Badge>;
      case "trainer":
        return (
          <Badge className="bg-purple-100 text-purple-800">Formateur</Badge>
        );
      case "admin":
        return <Badge className="bg-red-100 text-red-800">Admin</Badge>;
      default:
        return <Badge variant="secondary">Inconnu</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Content omitted for brevity in dev file - use the original page content if needed */}
      <div className="p-8 bg-white rounded shadow">
        Development-only recognition test (move this file into a route to use)
      </div>
    </div>
  );
}
