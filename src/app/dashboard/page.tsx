"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  Users,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Plus,
  X,
} from "lucide-react";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  photoUrl?: string;
}

interface Course {
  id: string;
  name: string;
  schedule: string;
  room: string;
  teacher: string;
}

interface AttendanceRecord {
  id: string;
  student: Student;
  date: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
  checkInTime?: string;
  method: "MANUAL" | "FACIAL_RECOGNITION" | "QR_CODE";
}

export default function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [todayDate] = useState<string>(
    () => new Date().toISOString().split("T")[0]
  );
  const [selectedDate, setSelectedDate] = useState<string>(
    () => new Date().toISOString().split("T")[0]
  );
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [allAttendanceRecords, setAllAttendanceRecords] = useState<
    AttendanceRecord[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(
    null
  );
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const { toast } = useToast();

  // Simuler des données
  useEffect(() => {
    const mockStudents: Student[] = [
      {
        id: "1",
        firstName: "Marie",
        lastName: "Dupont",
        email: "marie.dupont@email.com",
        studentId: "STU001",
      },
      {
        id: "2",
        firstName: "Pierre",
        lastName: "Martin",
        email: "pierre.martin@email.com",
        studentId: "STU002",
      },
      {
        id: "3",
        firstName: "Sophie",
        lastName: "Bernard",
        email: "sophie.bernard@email.com",
        studentId: "STU003",
      },
      {
        id: "4",
        firstName: "Lucas",
        lastName: "Petit",
        email: "lucas.petit@email.com",
        studentId: "STU004",
      },
      {
        id: "5",
        firstName: "Emma",
        lastName: "Rousseau",
        email: "emma.rousseau@email.com",
        studentId: "STU005",
      },
    ];

    const mockCourses: Course[] = [
      {
        id: "1",
        name: "Mathématiques",
        schedule: "Lundi 08:30-10:00",
        room: "Salle A101",
        teacher: "M. Dubois",
      },
      {
        id: "2",
        name: "Physique",
        schedule: "Lundi 10:15-11:45",
        room: "Lab B203",
        teacher: "Mme Laurent",
      },
      {
        id: "3",
        name: "Informatique",
        schedule: "Mardi 09:00-10:30",
        room: "Lab C305",
        teacher: "M. Bernard",
      },
    ];

    const mockAttendance: AttendanceRecord[] = [
      {
        id: "1",
        student: mockStudents[0],
        date: selectedDate,
        status: "PRESENT",
        checkInTime: "08:28",
        method: "FACIAL_RECOGNITION",
      },
      {
        id: "2",
        student: mockStudents[1],
        date: selectedDate,
        status: "LATE",
        checkInTime: "08:35",
        method: "MANUAL",
      },
      {
        id: "3",
        student: mockStudents[2],
        date: selectedDate,
        status: "ABSENT",
        method: "MANUAL",
      },
      {
        id: "4",
        student: mockStudents[3],
        date: selectedDate,
        status: "PRESENT",
        checkInTime: "08:25",
        method: "FACIAL_RECOGNITION",
      },
      {
        id: "5",
        student: mockStudents[4],
        date: selectedDate,
        status: "PRESENT",
        checkInTime: "08:20",
        method: "QR_CODE",
      },
    ];

    setStudents(mockStudents);
    setCourses(mockCourses);
    setAllAttendanceRecords(mockAttendance);
  }, [selectedDate]);

  // Filtrer les enregistrements de présence
  const attendanceRecords = allAttendanceRecords.filter((record) => {
    // Filtre par cours
    if (selectedCourse !== "all") {
      // Note: Dans une vraie app, on devrait avoir un champ courseId dans AttendanceRecord
      // Pour l'instant, on filtre par tous les cours
    }

    // Filtre par recherche
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        record.student.firstName.toLowerCase().includes(searchLower) ||
        record.student.lastName.toLowerCase().includes(searchLower) ||
        record.student.studentId.toLowerCase().includes(searchLower) ||
        record.student.email.toLowerCase().includes(searchLower)
      );
    }

    return true;
  });

  const filteredStudents = students.filter(
    (student) =>
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PRESENT":
        return <Badge className="bg-green-100 text-green-800">Présent</Badge>;
      case "ABSENT":
        return <Badge className="bg-red-100 text-red-800">Absent</Badge>;
      case "LATE":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">En retard</Badge>
        );
      case "EXCUSED":
        return <Badge className="bg-blue-100 text-blue-800">Excusé</Badge>;
      default:
        return <Badge variant="secondary">Inconnu</Badge>;
    }
  };

  const getMethodBadge = (method: string) => {
    switch (method) {
      case "FACIAL_RECOGNITION":
        return <Badge variant="outline">Reconnaissance faciale</Badge>;
      case "MANUAL":
        return <Badge variant="outline">Manuel</Badge>;
      case "QR_CODE":
        return <Badge variant="outline">Code QR</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  const handleAttendanceChange = (studentId: string, newStatus: string) => {
    setAllAttendanceRecords((prev) =>
      prev.map((record) =>
        record.student.id === studentId
          ? { ...record, status: newStatus as any, method: "MANUAL" }
          : record
      )
    );
    toast({
      title: "Statut mis à jour",
      description: `Le statut de l'étudiant a été modifié avec succès.`,
    });
  };

  const saveAttendance = async () => {
    setLoading(true);
    try {
      // Simuler une sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast({
        title: "Succès",
        description: "Les présences ont été enregistrées avec succès!",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'enregistrement.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ["ID Étudiant", "Nom", "Prénom", "Statut", "Heure", "Méthode"],
      ...attendanceRecords.map((record) => [
        record.student.studentId,
        record.student.lastName,
        record.student.firstName,
        record.status,
        record.checkInTime || "",
        record.method,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `presence_${selectedDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast({
      title: "Export réussi",
      description: `Le fichier CSV a été téléchargé avec succès.`,
    });
  };

  const handleViewRecord = (record: AttendanceRecord) => {
    setSelectedRecord(record);
    setViewDialogOpen(true);
  };

  const handleEditRecord = (record: AttendanceRecord) => {
    setSelectedRecord(record);
    setEditDialogOpen(true);
  };

  const handleUpdateRecord = (newStatus: string) => {
    if (selectedRecord) {
      handleAttendanceChange(selectedRecord.student.id, newStatus);
      setEditDialogOpen(false);
      setSelectedRecord(null);
    }
  };

  const resetFilters = () => {
    setSelectedCourse("all");
    setSearchTerm("");
    setSelectedDate(todayDate);
    toast({
      title: "Filtres réinitialisés",
      description: "Tous les filtres ont été réinitialisés.",
    });
  };

  const stats = {
    total: attendanceRecords.length,
    present: attendanceRecords.filter((r) => r.status === "PRESENT").length,
    absent: attendanceRecords.filter((r) => r.status === "ABSENT").length,
    late: attendanceRecords.filter((r) => r.status === "LATE").length,
  };

  const attendanceRate =
    stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Tableau de Bord Enseignant
          </h1>
          <p className="text-gray-600 mt-2">
            Gérez les présences et consultez les statistiques
          </p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          <Button
            onClick={exportToCSV}
            variant="outline"
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter CSV
          </Button>
          <Button
            onClick={saveAttendance}
            disabled={loading}
            className="transform transition-all hover:scale-105 hover:shadow-md bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Enregistrement...
              </>
            ) : (
              "Enregistrer les présences"
            )}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Étudiants
            </CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-5 w-5 text-blue-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold transition-all duration-500">
              {stats.total}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Enregistrés</p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Présents</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 transition-all duration-500">
              {stats.present}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {attendanceRate}% de présence
            </p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${attendanceRate}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-200 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absents</CardTitle>
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="h-5 w-5 text-red-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600 transition-all duration-500">
              {stats.absent}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Non présents</p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-300 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Retard</CardTitle>
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600 transition-all duration-500">
              {stats.late}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Arrivées tardives
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            <span>Filtres</span>
          </CardTitle>
          {(selectedCourse !== "all" ||
            searchTerm ||
            selectedDate !== todayDate) && (
            <CardAction>
              <Button variant="outline" size="sm" onClick={resetFilters}>
                <X className="w-4 h-4 mr-2" />
                Réinitialiser
              </Button>
            </CardAction>
          )}
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="course">Cours</Label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un cours" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les cours</SelectItem>
                  {courses.map((course) => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="search">Rechercher un étudiant</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Nom, prénom ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                {searchTerm && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1 h-7 w-7 p-0"
                    onClick={() => setSearchTerm("")}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Liste de Présence</CardTitle>
          <CardDescription>
            Gérez la présence des étudiants pour le cours sélectionné
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <TableHead className="font-bold">Photo</TableHead>
                  <TableHead className="font-bold">ID Étudiant</TableHead>
                  <TableHead className="font-bold">Nom</TableHead>
                  <TableHead className="font-bold">Email</TableHead>
                  <TableHead className="font-bold">Statut</TableHead>
                  <TableHead className="font-bold">Heure</TableHead>
                  <TableHead className="font-bold">Méthode</TableHead>
                  <TableHead className="font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceRecords.map((record, index) => (
                  <TableRow
                    key={record.id}
                    className="transform transition-all hover:scale-[1.01] hover:shadow-md animate-in slide-in-from-left"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <TableCell>
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-md transform transition-all hover:scale-110">
                        <span className="text-sm font-bold text-white">
                          {record.student.firstName[0]}
                          {record.student.lastName[0]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      {record.student.studentId}
                    </TableCell>
                    <TableCell>
                      {record.student.firstName} {record.student.lastName}
                    </TableCell>
                    <TableCell>{record.student.email}</TableCell>
                    <TableCell>
                      <Select
                        value={record.status}
                        onValueChange={(value) =>
                          handleAttendanceChange(record.student.id, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            {getStatusBadge(record.status)}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PRESENT">Présent</SelectItem>
                          <SelectItem value="ABSENT">Absent</SelectItem>
                          <SelectItem value="LATE">En retard</SelectItem>
                          <SelectItem value="EXCUSED">Excusé</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>{record.checkInTime || "-"}</TableCell>
                    <TableCell>{getMethodBadge(record.method)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewRecord(record)}
                          title="Voir les détails"
                          className="transform transition-all hover:scale-110 hover:bg-blue-100 hover:text-blue-600"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditRecord(record)}
                          title="Modifier le statut"
                          className="transform transition-all hover:scale-110 hover:bg-purple-100 hover:text-purple-600"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Dialog pour voir les détails */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px] animate-in zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Détails de la présence
            </DialogTitle>
            <DialogDescription>
              Informations complètes sur l'enregistrement de présence
            </DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Étudiant
                  </Label>
                  <p className="text-sm font-semibold">
                    {selectedRecord.student.firstName}{" "}
                    {selectedRecord.student.lastName}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    ID Étudiant
                  </Label>
                  <p className="text-sm">{selectedRecord.student.studentId}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Email
                  </Label>
                  <p className="text-sm">{selectedRecord.student.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Date
                  </Label>
                  <p className="text-sm">
                    {new Date(selectedRecord.date).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Statut
                  </Label>
                  <div className="mt-1">
                    {getStatusBadge(selectedRecord.status)}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Heure d'arrivée
                  </Label>
                  <p className="text-sm">
                    {selectedRecord.checkInTime || "Non renseignée"}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">
                    Méthode
                  </Label>
                  <div className="mt-1">
                    {getMethodBadge(selectedRecord.method)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog pour modifier le statut */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] animate-in zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modifier le statut
            </DialogTitle>
            <DialogDescription>
              Modifiez le statut de présence de l'étudiant
            </DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Étudiant</Label>
                <p className="text-sm font-semibold mt-1">
                  {selectedRecord.student.firstName}{" "}
                  {selectedRecord.student.lastName}
                </p>
              </div>
              <div>
                <Label htmlFor="status-select" className="text-sm font-medium">
                  Nouveau statut
                </Label>
                <Select
                  value={selectedRecord.status}
                  onValueChange={handleUpdateRecord}
                >
                  <SelectTrigger id="status-select" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PRESENT">Présent</SelectItem>
                    <SelectItem value="ABSENT">Absent</SelectItem>
                    <SelectItem value="LATE">En retard</SelectItem>
                    <SelectItem value="EXCUSED">Excusé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
