"use client";

import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Upload,
  UserPlus,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  photoUrl?: string;
  createdAt: string;
  updatedAt: string;
  attendances?: any[];
  courseEnrollments?: any[];
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function StudentsPage() {
  const { toast } = useToast();
  const [role, setRole] = useState<"student" | "trainer">("student");
  const [students, setStudents] = useState<Student[]>([]);
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    studentId: "",
    department: "",
    photoUrl: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debounceRef = useRef<number | undefined>(undefined);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [toDeleteId, setToDeleteId] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailsStudent, setDetailsStudent] = useState<Student | null>(null);

  // Simuler des données
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const mockTrainers = [
        {
          id: "t1",
          firstName: "Marc",
          lastName: "Guilbert",
          email: "marc.guilbert@ista-ntic.ma",
          department: "Informatique",
          createdAt: "2024-01-10T09:00:00Z",
        },
        {
          id: "t2",
          firstName: "Anne",
          lastName: "Moreau",
          email: "anne.moreau@ista-ntic.ma",
          department: "Mathématiques",
          createdAt: "2024-02-05T11:20:00Z",
        },
      ];
      const mockStudents: Student[] = [
        {
          id: "1",
          firstName: "Marie",
          lastName: "Dupont",
          email: "marie.dupont@email.com",
          studentId: "STU001",
          photoUrl: "",
          createdAt: "2024-01-15T10:30:00Z",
          updatedAt: "2024-01-15T10:30:00Z",
        },
        {
          id: "2",
          firstName: "Pierre",
          lastName: "Martin",
          email: "pierre.martin@email.com",
          studentId: "STU002",
          photoUrl: "",
          createdAt: "2024-01-16T14:20:00Z",
          updatedAt: "2024-01-16T14:20:00Z",
        },
        {
          id: "3",
          firstName: "Sophie",
          lastName: "Bernard",
          email: "sophie.bernard@email.com",
          studentId: "STU003",
          photoUrl: "",
          createdAt: "2024-01-17T09:15:00Z",
          updatedAt: "2024-01-17T09:15:00Z",
        },
        {
          id: "4",
          firstName: "Lucas",
          lastName: "Petit",
          email: "lucas.petit@email.com",
          studentId: "STU004",
          photoUrl: "",
          createdAt: "2024-01-18T11:45:00Z",
          updatedAt: "2024-01-18T11:45:00Z",
        },
        {
          id: "5",
          firstName: "Emma",
          lastName: "Rousseau",
          email: "emma.rousseau@email.com",
          studentId: "STU005",
          photoUrl: "",
          createdAt: "2024-01-19T16:30:00Z",
          updatedAt: "2024-01-19T16:30:00Z",
        },
      ];

      setStudents(mockStudents);
      setTrainers(mockTrainers);
      setPagination({
        page: 1,
        limit: 10,
        total: mockStudents.length,
        pages: 1,
      });
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // debounce search input to reduce re-filtering
  useEffect(() => {
    window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 250) as unknown as number;
    return () => window.clearTimeout(debounceRef.current);
  }, [searchTerm]);

  const filteredStudents = students.filter(
    (student) =>
      student.firstName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      student.lastName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      student.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      student.studentId.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.firstName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      trainer.lastName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      trainer.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      (trainer.department || "")
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
  );

  const displayedItems =
    role === "student" ? filteredStudents : filteredTrainers;

  const handleAddStudent = () => {
    setEditingStudent(null);
    // Prepare an empty form depending on role
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      studentId: "",
      department: "",
      photoUrl: "",
    });
    setIsAddDialogOpen(true);
  };

  const handleEditStudent = (user: any) => {
    if (!user) return;
    setEditingStudent(user);
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      studentId: user.studentId || "",
      department: user.department || "",
      photoUrl: user.photoUrl || "",
    });
    setIsAddDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (role === "student") {
        if (editingStudent) {
          // Update existing student
          const updatedStudents = students.map((student) =>
            student.id === editingStudent.id
              ? { ...student, ...formData, updatedAt: new Date().toISOString() }
              : student
          );
          setStudents(updatedStudents);
          toast({
            title: "Étudiant modifié",
            description: `${formData.firstName} ${formData.lastName} a été modifié avec succès.`,
          });
        } else {
          // Add new student
          const newStudent: Student = {
            id: Date.now().toString(),
            ...formData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setStudents([...students, newStudent]);
          toast({
            title: "Étudiant ajouté",
            description: `${formData.firstName} ${formData.lastName} a été ajouté avec succès.`,
          });
        }
      } else {
        // trainer
        if (editingStudent) {
          const updated = trainers.map((t) =>
            t.id === editingStudent.id
              ? { ...t, ...formData, updatedAt: new Date().toISOString() }
              : t
          );
          setTrainers(updated);
          toast({
            title: "Formateur modifié",
            description: `${formData.firstName} ${formData.lastName} modifié.`,
          });
        } else {
          const newTrainer = {
            id: Date.now().toString(),
            ...formData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setTrainers([...trainers, newTrainer]);
          toast({
            title: "Formateur ajouté",
            description: `${formData.firstName} ${formData.lastName} ajouté.`,
          });
        }
      }

      setIsAddDialogOpen(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        studentId: "",
        department: "",
        photoUrl: "",
      });
    } catch (error) {
      console.error("Error saving student:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'enregistrement.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    setToDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!toDeleteId) return;
    if (role === "student") {
      const student = students.find((s) => s.id === toDeleteId);
      setStudents((prev) => prev.filter((s) => s.id !== toDeleteId));
      toast({
        title: "Étudiant supprimé",
        description: `${student?.firstName} ${student?.lastName} a été supprimé.`,
      });
    } else {
      const trainer = trainers.find((t) => t.id === toDeleteId);
      setTrainers((prev) => prev.filter((t) => t.id !== toDeleteId));
      toast({
        title: "Formateur supprimé",
        description: `${trainer?.firstName} ${trainer?.lastName} a été supprimé.`,
      });
    }
    setToDeleteId(null);
    setIsDeleteDialogOpen(false);
  };

  const handleViewStudent = (student: any) => {
    setDetailsStudent(student);
    setIsDetailsOpen(true);
  };

  const exportToCSV = () => {
    if (role === "student") {
      const csvContent = [
        ["ID Étudiant", "Prénom", "Nom", "Email", "Date de création"],
        ...students.map((student) => [
          student.studentId,
          student.firstName,
          student.lastName,
          student.email,
          new Date(student.createdAt).toLocaleDateString("fr-FR"),
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n");

      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "etudiants.csv";
      a.click();
      window.URL.revokeObjectURL(url);
      toast({
        title: "Export réussi",
        description: "Le fichier CSV a été téléchargé.",
      });
    } else {
      const csvContent = [
        [
          "ID Formateur",
          "Prénom",
          "Nom",
          "Email",
          "Département",
          "Date de création",
        ],
        ...trainers.map((t) => [
          t.id,
          t.firstName,
          t.lastName,
          t.email,
          t.department || "",
          new Date(t.createdAt).toLocaleDateString("fr-FR"),
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n");
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "formateurs.csv";
      a.click();
      window.URL.revokeObjectURL(url);
      toast({
        title: "Export réussi",
        description: "Le fichier CSV a été téléchargé.",
      });
    }
  };

  const getAttendanceStats = (studentId: string) => {
    // Simuler des statistiques de présence
    const total = 20;
    const present = 18;
    const absent = 1;
    const late = 1;
    const rate = Math.round((present / total) * 100);

    return { total, present, absent, late, rate };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Gestion des {role === "student" ? "Étudiants" : "Formateurs"}
            </h1>
          </div>
          <p className="text-gray-600">
            Consultez et gérez la liste des étudiants
          </p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right items-center">
          <Select
            onValueChange={(v) => setRole(v as "student" | "trainer")}
            defaultValue={role}
          >
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Stagiaire</SelectItem>
              <SelectItem value="trainer">Formateur</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={exportToCSV}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter {role === "student" ? "étudiants" : "formateurs"}
          </Button>
          <Button
            onClick={handleAddStudent}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 hover:shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            {role === "student"
              ? "Ajouter un Stagiaire"
              : "Ajouter un Formateur"}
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
              {isLoading ? "..." : students.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Inscrits cette année
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Présence Moyenne
            </CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 transition-all duration-500">
              92%
            </div>
            <p className="text-xs text-muted-foreground">Taux de présence</p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-200 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nouveaux</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <UserPlus className="h-5 w-5 text-blue-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600 transition-all duration-500">
              5
            </div>
            <p className="text-xs text-muted-foreground">Ce mois-ci</p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-300 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Actifs</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-purple-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 transition-all duration-500">
              {isLoading ? "..." : students.length}
            </div>
            <p className="text-xs text-muted-foreground">Étudiants actifs</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Recherche et Filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par nom, email ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 transform transition-all focus:scale-[1.02] focus:shadow-lg"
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

      {/* Students Table */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Gestion des Utilisateurs
          </CardTitle>
          <CardDescription>
            <div className="flex items-center gap-3">
              <div>{displayedItems.length} résultat(s)</div>
              <div className="text-sm text-muted-foreground">
                Type:{" "}
                <strong className="ml-1">
                  {role === "student" ? "Stagiaire" : "Formateur"}
                </strong>
              </div>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <TableHead className="font-bold">Photo</TableHead>
                  <TableHead className="font-bold">
                    ID {role === "student" ? "Étudiant" : "Formateur"}
                  </TableHead>
                  <TableHead className="font-bold">Nom</TableHead>
                  <TableHead className="font-bold">Email</TableHead>
                  <TableHead className="font-bold">Présence</TableHead>
                  <TableHead className="font-bold">Statut</TableHead>
                  <TableHead className="font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedItems.map((student: any, index: number) => {
                  const stats = getAttendanceStats(student.id);
                  return (
                    <TableRow
                      key={student.id}
                      className="transform transition-all hover:scale-[1.01] hover:shadow-md animate-in slide-in-from-left"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <TableCell>
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-md transform transition-all hover:scale-110">
                          <span className="text-sm font-bold text-white">
                            {student.firstName[0]}
                            {student.lastName[0]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {role === "student" ? student.studentId : student.id}
                      </TableCell>
                      <TableCell>
                        {student.firstName} {student.lastName}
                      </TableCell>
                      <TableCell>{student.email}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{stats.rate}%</span>
                          <div className="text-xs text-gray-500">
                            ({stats.present}/{stats.total})
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {role === "student" ? (
                          <Badge className="bg-green-100 text-green-800">
                            Actif
                          </Badge>
                        ) : (
                          <Badge className="bg-blue-100 text-blue-800">
                            {student.department || "N/A"}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewStudent(student)}
                            className="transform transition-all hover:scale-110 hover:bg-blue-100 hover:text-blue-600"
                            title="Voir les détails"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditStudent(student)}
                            className="transform transition-all hover:scale-110 hover:bg-purple-100 hover:text-purple-600"
                            title="Modifier"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteStudent(student.id)}
                            className="transform transition-all hover:scale-110 hover:bg-red-100 hover:text-red-600"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Student Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] animate-in zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {editingStudent
                ? role === "student"
                  ? "Modifier le Stagiaire"
                  : "Modifier le Formateur"
                : role === "student"
                ? "Ajouter un Stagiaire"
                : "Ajouter un Formateur"}
            </DialogTitle>
            <DialogDescription>
              {editingStudent
                ? role === "student"
                  ? "Modifiez les informations du stagiaire"
                  : "Modifiez les informations du formateur"
                : role === "student"
                ? "Ajoutez un nouvel stagiaire au système"
                : "Ajoutez un nouveau formateur au système"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  required
                  className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  required
                  className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
              />
            </div>
            <div>
              <Label htmlFor="studentId">ID Étudiant</Label>
              <Input
                id="studentId"
                value={formData.studentId}
                onChange={(e) =>
                  setFormData({ ...formData, studentId: e.target.value })
                }
                required={role === "student"}
                className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
              />
            </div>
            {role === "trainer" && (
              <div>
                <Label htmlFor="department">Département</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  required={role === "trainer"}
                  className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
                />
              </div>
            )}
            <div>
              <Label htmlFor="photoUrl">URL Photo (optionnel)</Label>
              <Input
                id="photoUrl"
                type="url"
                value={formData.photoUrl}
                onChange={(e) =>
                  setFormData({ ...formData, photoUrl: e.target.value })
                }
                className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
                className="transform transition-all hover:scale-105"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Enregistrement...
                  </>
                ) : editingStudent ? (
                  "Modifier"
                ) : (
                  "Ajouter"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      {/* Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[560px]">
          <DialogHeader>
            <DialogTitle>Détails de l'utilisateur</DialogTitle>
            <DialogDescription>Informations et statistiques</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {detailsStudent ? (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                    {detailsStudent.firstName[0]}
                    {detailsStudent.lastName[0]}
                  </div>
                  <div>
                    <div className="font-medium text-lg">
                      {detailsStudent.firstName} {detailsStudent.lastName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {detailsStudent.email}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {detailsStudent.studentId || detailsStudent.id}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-gray-50 rounded">
                    Créé: {new Date(detailsStudent.createdAt).toLocaleString()}
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    Mis à jour:{" "}
                    {new Date(detailsStudent.updatedAt).toLocaleString()}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium">Présence</h4>
                  <div className="text-sm text-muted-foreground">
                    {(() => {
                      const s = getAttendanceStats(detailsStudent.id);
                      return `${s.present}/${s.total} présent (${s.rate}%)`;
                    })()}
                  </div>
                </div>
              </>
            ) : (
              <div>Aucun détail sélectionné.</div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setToDeleteId(null);
              }}
            >
              Annuler
            </Button>
            <Button className="bg-red-600 text-white" onClick={confirmDelete}>
              Supprimer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
