"use client";

import { useState, useEffect } from "react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Upload,
  FileText,
  Users,
  Calendar,
  XCircle,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Download,
  Trash2,
  Plus,
  Brain,
  BarChart,
  Edit3,
  Check,
  X,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface AbsentTeacher {
  id: string;
  name: string;
  department: string;
  date: string;
  reason: string;
  substitute?: string;
}

interface ScheduleItem {
  id: string;
  course: string;
  teacher: string;
  group: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  session: string;
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const [absentTeachers, setAbsentTeachers] = useState<AbsentTeacher[]>([]);
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [newAbsentTeacher, setNewAbsentTeacher] = useState({
    name: "",
    department: "",
    date: "",
    reason: "",
    substitute: "",
  });
  // Search + filters (separate per table)
  const [searchScheduleTerm, setSearchScheduleTerm] = useState("");
  const [searchAbsentTerm, setSearchAbsentTerm] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [filteredAbsentTeachers, setFilteredAbsentTeachers] = useState<
    AbsentTeacher[]
  >([]);
  const [filteredScheduleItems, setFilteredScheduleItems] = useState<
    ScheduleItem[]
  >([]);

  // Inline edit states
  const [editingAbsentId, setEditingAbsentId] = useState<string | null>(null);
  const [editingAbsentData, setEditingAbsentData] = useState<
    Partial<AbsentTeacher>
  >({});
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(
    null
  );
  const [editingScheduleData, setEditingScheduleData] = useState<
    Partial<ScheduleItem>
  >({});

  useEffect(() => {
    // Charger les données existantes
    loadAbsentTeachers();
    loadSchedule();
  }, []);

  // keep filtered lists synced with source lists and filters
  useEffect(() => {
    // debounce search to avoid too many renders
    const t = setTimeout(() => {
      const termSched = searchScheduleTerm.trim().toLowerCase();
      const termAbsent = searchAbsentTerm.trim().toLowerCase();

      setFilteredAbsentTeachers(
        absentTeachers.filter((a) => {
          const matchesTerm =
            !termAbsent ||
            [a.name, a.department, a.reason, a.substitute]
              .join(" ")
              .toLowerCase()
              .includes(termAbsent);
          const matchesDate = !searchDate || a.date === searchDate;
          return matchesTerm && matchesDate;
        })
      );

      setFilteredScheduleItems(
        scheduleItems.filter((s) => {
          const matchesTerm =
            !termSched ||
            [s.course, s.teacher, s.group, s.room, s.session, s.day]
              .join(" ")
              .toLowerCase()
              .includes(termSched);
          // schedule items do not have an explicit date in this mock; attempt to match weekday strings
          const matchesDate =
            !searchDate ||
            s.day
              .toLowerCase()
              .includes(
                new Date(searchDate)
                  .toLocaleDateString("fr-FR", { weekday: "long" })
                  .toLowerCase()
              );
          return matchesTerm && matchesDate;
        })
      );
    }, 200);

    return () => clearTimeout(t);
  }, [
    searchScheduleTerm,
    searchAbsentTerm,
    searchDate,
    absentTeachers,
    scheduleItems,
  ]);

  const loadAbsentTeachers = () => {
    // Charger depuis localStorage si disponible, sinon utiliser les données mock
    const savedTeachers = localStorage.getItem("absentTeachers");
    if (savedTeachers) {
      try {
        const parsed = JSON.parse(savedTeachers);
        setAbsentTeachers(parsed);
        return;
      } catch (e) {
        console.error("Error parsing saved teachers:", e);
      }
    }

    // Simuler le chargement des professeurs absents
    const mockAbsentTeachers: AbsentTeacher[] = [
      {
        id: "1",
        name: "M. Dubois",
        department: "Mathématiques",
        date: "2024-01-20",
        reason: "Congé maladie",
        substitute: "Mme Martin",
      },
      {
        id: "2",
        name: "Mme Laurent",
        department: "Physique",
        date: "2024-01-21",
        reason: "Formation",
        substitute: "M. Bernard",
      },
    ];
    setAbsentTeachers(mockAbsentTeachers);
    localStorage.setItem("absentTeachers", JSON.stringify(mockAbsentTeachers));
  };

  const loadSchedule = () => {
    // Charger depuis localStorage si disponible, sinon utiliser les données mock
    const savedSchedule = localStorage.getItem("scheduleItems");
    if (savedSchedule) {
      try {
        const parsed = JSON.parse(savedSchedule);
        setScheduleItems(parsed);
        return;
      } catch (e) {
        console.error("Error parsing saved schedule:", e);
      }
    }

    // Simuler le chargement de l'emploi du temps
    const mockSchedule: ScheduleItem[] = [
      {
        id: "1",
        course: "Mathématiques",
        teacher: "M. Dubois",
        group: "Groupe A",
        day: "Lundi",
        startTime: "08:30",
        endTime: "10:00",
        room: "Salle A101",
        session: "Session 1",
      },
      {
        id: "2",
        course: "Physique",
        teacher: "Mme Laurent",
        group: "Groupe B",
        day: "Lundi",
        startTime: "10:15",
        endTime: "11:45",
        room: "Lab B203",
        session: "Session 2",
      },
    ];
    setScheduleItems(mockSchedule);
    localStorage.setItem("scheduleItems", JSON.stringify(mockSchedule));
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      // Simuler le traitement du fichier avec AI
      // Dans une vraie application, on enverrait le fichier au backend
      // qui utiliserait l'IA (OCR, NLP) pour extraire les informations

      toast({
        title: "Traitement en cours",
        description: "L'IA analyse le fichier et extrait les informations...",
      });

      // Simuler le traitement progressif
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Simulation de l'extraction avec IA - données plus réalistes
      // L'IA détecte automatiquement: cours, professeurs, groupes, horaires, salles, sessions
      const extractedSchedule: ScheduleItem[] = [
        {
          id: `extracted-${Date.now()}-1`,
          course: "Informatique",
          teacher: "M. Bernard",
          group: "Groupe C",
          day: "Mardi",
          startTime: "09:00",
          endTime: "10:30",
          room: "Lab C305",
          session: "Session 3",
        },
        {
          id: `extracted-${Date.now()}-2`,
          course: "Histoire",
          teacher: "Mme Petit",
          group: "Groupe D",
          day: "Mardi",
          startTime: "14:00",
          endTime: "15:30",
          room: "Salle D401",
          session: "Session 4",
        },
        {
          id: `extracted-${Date.now()}-3`,
          course: "Mathématiques Avancées",
          teacher: "M. Dubois",
          group: "Groupe A",
          day: "Mercredi",
          startTime: "08:30",
          endTime: "10:00",
          room: "Salle A101",
          session: "Session 5",
        },
        {
          id: `extracted-${Date.now()}-4`,
          course: "Physique Quantique",
          teacher: "Mme Laurent",
          group: "Groupe B",
          day: "Mercredi",
          startTime: "10:15",
          endTime: "11:45",
          room: "Lab B203",
          session: "Session 6",
        },
        {
          id: `extracted-${Date.now()}-5`,
          course: "Développement Web",
          teacher: "M. Martin",
          group: "Groupe E",
          day: "Jeudi",
          startTime: "09:00",
          endTime: "12:00",
          room: "Lab C305",
          session: "Session 7",
        },
      ];

      setScheduleItems((prev) => {
        const updated = [...prev, ...extractedSchedule];
        // Sauvegarder dans localStorage pour que les autres pages puissent y accéder
        localStorage.setItem("scheduleItems", JSON.stringify(updated));
        return updated;
      });

      toast({
        title: "Fichier importé avec succès",
        description: `L'IA a détecté ${
          extractedSchedule.length
        } séances avec les informations suivantes :\n• ${
          extractedSchedule.length
        } cours\n• ${
          new Set(extractedSchedule.map((s) => s.teacher)).size
        } professeurs\n• ${
          new Set(extractedSchedule.map((s) => s.group)).size
        } groupes\n• ${
          new Set(extractedSchedule.map((s) => s.day)).size
        } jours\n\nLes données sont maintenant disponibles dans toutes les sections.`,
      });
    } catch (error) {
      toast({
        title: "Erreur d'import",
        description:
          "Une erreur est survenue lors de l'import du fichier. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddAbsentTeacher = () => {
    if (!newAbsentTeacher.name || !newAbsentTeacher.date) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    const newTeacher: AbsentTeacher = {
      id: Date.now().toString(),
      ...newAbsentTeacher,
    };

    setAbsentTeachers((prev) => {
      const updated = [...prev, newTeacher];
      // Sauvegarder dans localStorage pour que les autres pages puissent y accéder
      localStorage.setItem("absentTeachers", JSON.stringify(updated));
      return updated;
    });
    setNewAbsentTeacher({
      name: "",
      department: "",
      date: "",
      reason: "",
      substitute: "",
    });

    toast({
      title: "Professeur absent ajouté",
      description:
        "Le professeur absent a été enregistré avec succès. Les informations sont maintenant disponibles dans toutes les sections.",
    });
  };

  const handleDeleteAbsentTeacher = (id: string) => {
    if (!confirm("Confirmer la suppression du professeur absent ?")) return;
    setAbsentTeachers((prev) => {
      const updated = prev.filter((teacher) => teacher.id !== id);
      localStorage.setItem("absentTeachers", JSON.stringify(updated));
      return updated;
    });
    toast({
      title: "Professeur absent supprimé",
      description: "Le professeur absent a été supprimé de la liste.",
    });
  };

  const handleDeleteScheduleItem = (id: string) => {
    if (!confirm("Confirmer la suppression de cette séance ?")) return;
    setScheduleItems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem("scheduleItems", JSON.stringify(updated));
      return updated;
    });
    toast({
      title: "Séance supprimée",
      description: "La séance a été supprimée de l'emploi du temps.",
    });
  };

  // --- Inline edit handlers for absent teachers ---
  const handleEditAbsent = (teacher: AbsentTeacher) => {
    setEditingAbsentId(teacher.id);
    setEditingAbsentData(teacher);
  };

  const handleSaveAbsentEdit = (id: string) => {
    // validation before save
    if (!editingAbsentData.name || !editingAbsentData.date) {
      toast({
        title: "Erreur",
        description: "Le nom et la date sont requis.",
        variant: "destructive",
      });
      return;
    }
    setAbsentTeachers((prev) => {
      const updated = prev.map((t) =>
        t.id === id
          ? { ...(t as AbsentTeacher), ...(editingAbsentData as AbsentTeacher) }
          : t
      );
      localStorage.setItem("absentTeachers", JSON.stringify(updated));
      return updated;
    });
    setEditingAbsentId(null);
    setEditingAbsentData({});
    toast({
      title: "Modifications enregistrées",
      description: "Les informations du professeur ont été mises à jour.",
    });
  };

  const handleCancelAbsentEdit = () => {
    setEditingAbsentId(null);
    setEditingAbsentData({});
  };

  // --- Inline edit handlers for schedule items (minimal fields) ---
  const handleEditSchedule = (item: ScheduleItem) => {
    setEditingScheduleId(item.id);
    setEditingScheduleData(item);
  };

  const handleSaveScheduleEdit = (id: string) => {
    // minimal validation
    if (!editingScheduleData.course || !editingScheduleData.teacher) {
      toast({
        title: "Erreur",
        description: "Le cours et le professeur sont requis.",
        variant: "destructive",
      });
      return;
    }
    setScheduleItems((prev) => {
      const updated = prev.map((s) =>
        s.id === id
          ? { ...(s as ScheduleItem), ...(editingScheduleData as ScheduleItem) }
          : s
      );
      localStorage.setItem("scheduleItems", JSON.stringify(updated));
      return updated;
    });
    setEditingScheduleId(null);
    setEditingScheduleData({});
    toast({
      title: "Séance mise à jour",
      description: "L'emploi du temps a été mis à jour.",
    });
  };

  const handleCancelScheduleEdit = () => {
    setEditingScheduleId(null);
    setEditingScheduleData({});
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Tableau de Bord Admin
            </h1>
          </div>
          <p className="text-gray-600">
            Gérez les professeurs absents et les emplois du temps
          </p>
        </div>
      </div>

      {/* page controls (search moved into each table) */}

      {/* Statistics Card */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="w-5 h-5 text-gray-600" />
            Statistiques Clés
          </CardTitle>
          <CardDescription>
            Aperçu rapide des données du système.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-700">
                {scheduleItems.length}
              </p>
              <p className="text-sm text-gray-600">Séances Planifiées</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-700">
                {absentTeachers.length}
              </p>
              <p className="text-sm text-gray-600">Professeurs Absents</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-700">
                {new Set(scheduleItems.map((item) => item.teacher)).size}
              </p>
              <p className="text-sm text-gray-600">Professeurs Uniques</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-700">
                {new Set(scheduleItems.map((item) => item.group)).size}
              </p>
              <p className="text-sm text-gray-600">Groupes Uniques</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Import Emploi du Temps */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              <Brain className="w-5 h-5 text-purple-600 animate-pulse" />
            </div>
            Import Emploi du Temps avec IA
          </CardTitle>
          <CardDescription>
            Importez un fichier (PDF, Excel, Word) et l'IA détectera
            automatiquement les séances, groupes et professeurs.
            <br />
            <strong className="text-blue-700">
              Les données seront disponibles dans toutes les sections du
              système.
            </strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Fonctionnalité IA :</strong> L'intelligence artificielle
              analysera le fichier et extraira automatiquement :
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Les séances de cours</li>
                <li>Les groupes d'étudiants</li>
                <li>Les professeurs</li>
                <li>Les horaires (début et fin)</li>
                <li>Les salles</li>
                <li>Les jours de la semaine</li>
              </ul>
            </AlertDescription>
          </Alert>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <Label htmlFor="file-upload" className="cursor-pointer">
              <span className="text-blue-600 hover:text-blue-700 font-medium">
                Cliquez pour importer un fichier
              </span>
              <Input
                id="file-upload"
                type="file"
                accept=".pdf,.xlsx,.xls,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                disabled={isUploading}
              />
            </Label>
            <p className="text-sm text-gray-500 mt-2">
              Formats supportés: PDF, Excel, Word
            </p>
            {isUploading && (
              <div className="mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-sm text-gray-500 mt-2">
                  Traitement en cours avec IA...
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Analyse du fichier et extraction des informations...
                </p>
              </div>
            )}
          </div>

          {/* Liste des séances importées */}
          <div className="rounded-md border">
            {/* Schedule table controls */}
            <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Rechercher emplois (cours, prof, salle...)"
                  value={searchScheduleTerm}
                  onChange={(e) => setSearchScheduleTerm(e.target.value)}
                  className="w-full sm:w-64"
                />
                <Button
                  variant="ghost"
                  onClick={() => setSearchScheduleTerm("")}
                >
                  Effacer
                </Button>
              </div>
              <Badge className="hidden sm:block">
                {filteredScheduleItems.length} résultats
              </Badge>
            </div>
            <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
              <h3 className="font-semibold">Emploi du Temps Importé</h3>
              <Badge>{scheduleItems.length} séances</Badge>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cours</TableHead>
                  <TableHead>Professeur</TableHead>
                  <TableHead>Groupe</TableHead>
                  <TableHead>Jour</TableHead>
                  <TableHead>Heure</TableHead>
                  <TableHead>Salle</TableHead>
                  <TableHead>Session</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredScheduleItems.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="text-center py-8 text-gray-500"
                    >
                      {scheduleItems.length === 0
                        ? "Aucun emploi du temps importé"
                        : "Aucun résultat pour ce filtre"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredScheduleItems.map((item) => (
                    <TableRow key={item.id}>
                      {editingScheduleId === item.id ? (
                        <>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.course as string) ||
                                item.course
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  course: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.teacher as string) ||
                                item.teacher
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  teacher: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.group as string) ||
                                item.group
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  group: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.day as string) || item.day
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  day: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.startTime as string) ||
                                item.startTime
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  startTime: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.room as string) ||
                                item.room
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  room: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingScheduleData.session as string) ||
                                item.session
                              }
                              onChange={(e) =>
                                setEditingScheduleData((prev) => ({
                                  ...prev,
                                  session: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="space-x-2">
                            <Button
                              size="sm"
                              onClick={() => handleSaveScheduleEdit(item.id)}
                              className="bg-green-600 text-white hover:bg-green-700"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={handleCancelScheduleEdit}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell className="font-medium">
                            {item.course}
                          </TableCell>
                          <TableCell>{item.teacher}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.group}</Badge>
                          </TableCell>
                          <TableCell>{item.day}</TableCell>
                          <TableCell>
                            {item.startTime} - {item.endTime}
                          </TableCell>
                          <TableCell>{item.room}</TableCell>
                          <TableCell>{item.session}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditSchedule(item)}
                                className="text-blue-600 hover:bg-blue-50"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleDeleteScheduleItem(item.id)
                                }
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Gestion des Professeurs Absents */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Gestion des Professeurs Absents
          </CardTitle>
          <CardDescription>
            Ajoutez et gérez les professeurs absents
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Formulaire d'ajout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <Label htmlFor="teacherName">Nom du Professeur</Label>
              <Input
                id="teacherName"
                placeholder="M. Dubois"
                value={newAbsentTeacher.name}
                onChange={(e) =>
                  setNewAbsentTeacher({
                    ...newAbsentTeacher,
                    name: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="department">Département</Label>
              <Input
                id="department"
                placeholder="Mathématiques"
                value={newAbsentTeacher.department}
                onChange={(e) =>
                  setNewAbsentTeacher({
                    ...newAbsentTeacher,
                    department: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={newAbsentTeacher.date}
                onChange={(e) =>
                  setNewAbsentTeacher({
                    ...newAbsentTeacher,
                    date: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="reason">Raison</Label>
              <Input
                id="reason"
                placeholder="Congé maladie"
                value={newAbsentTeacher.reason}
                onChange={(e) =>
                  setNewAbsentTeacher({
                    ...newAbsentTeacher,
                    reason: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <Label htmlFor="substitute">Remplaçant (optionnel)</Label>
              <Input
                id="substitute"
                placeholder="Mme Martin"
                value={newAbsentTeacher.substitute}
                onChange={(e) =>
                  setNewAbsentTeacher({
                    ...newAbsentTeacher,
                    substitute: e.target.value,
                  })
                }
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={handleAddAbsentTeacher}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
            </div>
          </div>

          {/* Liste des professeurs absents */}
          <div className="rounded-md border">
            {/* Absent teachers controls */}
            <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Rechercher absences (nom, département...)"
                  value={searchAbsentTerm}
                  onChange={(e) => setSearchAbsentTerm(e.target.value)}
                  className="w-full sm:w-64"
                />
                <Label className="text-sm">Date :</Label>
                <Input
                  type="date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="w-auto"
                />
                <Button
                  variant="ghost"
                  onClick={() => {
                    setSearchAbsentTerm("");
                    setSearchDate("");
                  }}
                >
                  Effacer
                </Button>
              </div>
              <Badge className="hidden sm:block">
                {filteredAbsentTeachers.length} résultats
              </Badge>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Département</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Raison</TableHead>
                  <TableHead>Remplaçant</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAbsentTeachers.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-8 text-gray-500"
                    >
                      {absentTeachers.length === 0
                        ? "Aucun professeur absent enregistré"
                        : "Aucun résultat pour ce filtre"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAbsentTeachers.map((teacher) => (
                    <TableRow key={teacher.id}>
                      {editingAbsentId === teacher.id ? (
                        <>
                          <TableCell>
                            <Input
                              value={
                                (editingAbsentData.name as string) ||
                                teacher.name
                              }
                              onChange={(e) =>
                                setEditingAbsentData((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingAbsentData.department as string) ||
                                teacher.department
                              }
                              onChange={(e) =>
                                setEditingAbsentData((prev) => ({
                                  ...prev,
                                  department: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="date"
                              value={
                                (editingAbsentData.date as string) ||
                                teacher.date
                              }
                              onChange={(e) =>
                                setEditingAbsentData((prev) => ({
                                  ...prev,
                                  date: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingAbsentData.reason as string) ||
                                teacher.reason
                              }
                              onChange={(e) =>
                                setEditingAbsentData((prev) => ({
                                  ...prev,
                                  reason: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={
                                (editingAbsentData.substitute as string) ||
                                teacher.substitute ||
                                ""
                              }
                              onChange={(e) =>
                                setEditingAbsentData((prev) => ({
                                  ...prev,
                                  substitute: e.target.value,
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="space-x-2">
                            <Button
                              size="sm"
                              onClick={() => handleSaveAbsentEdit(teacher.id)}
                              className="bg-green-600 text-white hover:bg-green-700"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={handleCancelAbsentEdit}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell className="font-medium">
                            {teacher.name}
                          </TableCell>
                          <TableCell>{teacher.department}</TableCell>
                          <TableCell>
                            {new Date(teacher.date).toLocaleDateString("fr-FR")}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{teacher.reason}</Badge>
                          </TableCell>
                          <TableCell>{teacher.substitute || "-"}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditAbsent(teacher)}
                                className="text-blue-600 hover:bg-blue-50"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleDeleteAbsentTeacher(teacher.id)
                                }
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
