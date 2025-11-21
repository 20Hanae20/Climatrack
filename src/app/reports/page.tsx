'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'
import { 
  Download, 
  FileText, 
  Calendar,
  Users,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  PieChart,
  Filter,
  Search,
  Printer,
  BookOpen,
  Sparkles
} from 'lucide-react'

interface ReportData {
  totalStudents: number
  presentStudents: number
  absentStudents: number
  lateStudents: number
  attendanceRate: number
  period: string
}

interface CourseReport {
  courseName: string
  teacher: string
  totalStudents: number
  averageAttendance: number
  lastUpdated: string
}

interface StudentReport {
  studentId: string
  name: string
  totalDays: number
  presentDays: number
  absentDays: number
  lateDays: number
  attendanceRate: number
}

export default function ReportsPage() {
  const { toast } = useToast()
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedReport, setSelectedReport] = useState('attendance')
  const [searchTerm, setSearchTerm] = useState('')
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [courseReports, setCourseReports] = useState<CourseReport[]>([])
  const [studentReports, setStudentReports] = useState<StudentReport[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      // Simuler des données de rapports
      const mockReportData: ReportData = {
      totalStudents: 245,
      presentStudents: 198,
      absentStudents: 32,
      lateStudents: 15,
      attendanceRate: 81,
      period: selectedPeriod
    }

    const mockCourseReports: CourseReport[] = [
      {
        courseName: 'Mathématiques',
        teacher: 'M. Dubois',
        totalStudents: 30,
        averageAttendance: 92,
        lastUpdated: '2024-01-20'
      },
      {
        courseName: 'Physique',
        teacher: 'Mme Laurent',
        totalStudents: 25,
        averageAttendance: 88,
        lastUpdated: '2024-01-20'
      },
      {
        courseName: 'Informatique',
        teacher: 'M. Bernard',
        totalStudents: 28,
        averageAttendance: 95,
        lastUpdated: '2024-01-20'
      },
      {
        courseName: 'Histoire',
        teacher: 'Mme Petit',
        totalStudents: 32,
        averageAttendance: 85,
        lastUpdated: '2024-01-20'
      }
    ]

    const mockStudentReports: StudentReport[] = [
      {
        studentId: 'STU001',
        name: 'Marie Dupont',
        totalDays: 20,
        presentDays: 19,
        absentDays: 0,
        lateDays: 1,
        attendanceRate: 95
      },
      {
        studentId: 'STU002',
        name: 'Pierre Martin',
        totalDays: 20,
        presentDays: 17,
        absentDays: 2,
        lateDays: 1,
        attendanceRate: 85
      },
      {
        studentId: 'STU003',
        name: 'Sophie Bernard',
        totalDays: 20,
        presentDays: 18,
        absentDays: 1,
        lateDays: 1,
        attendanceRate: 90
      },
      {
        studentId: 'STU004',
        name: 'Lucas Petit',
        totalDays: 20,
        presentDays: 16,
        absentDays: 3,
        lateDays: 1,
        attendanceRate: 80
      },
      {
        studentId: 'STU005',
        name: 'Emma Rousseau',
        totalDays: 20,
        presentDays: 20,
        absentDays: 0,
        lateDays: 0,
        attendanceRate: 100
      }
    ]

      setReportData(mockReportData)
      setCourseReports(mockCourseReports)
      setStudentReports(mockStudentReports)
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [selectedPeriod])

  // Filtrer les rapports étudiants avec filtres optionnels
  const filteredStudentReports = studentReports.filter(student => {
    // Filtre par recherche - si un terme de recherche est fourni
    if (searchTerm && searchTerm.trim() !== '') {
      const searchLower = searchTerm.toLowerCase().trim()
      if (!student.name.toLowerCase().includes(searchLower) &&
          !student.studentId.toLowerCase().includes(searchLower)) {
        return false
      }
    }
    
    // Filtre par cours (si applicable)
    // Note: Dans une vraie app, on devrait avoir un champ courseId dans StudentReport
    // Pour l'instant, si un cours est sélectionné, on affiche tous les étudiants
    // car on ne peut pas filtrer par cours sans cette information
    
    return true
  })

  // Filtrer les rapports de cours
  const filteredCourseReports = courseReports.filter(course => {
    // Si un cours spécifique est sélectionné
    if (selectedCourse && selectedCourse !== 'all') {
      // Appliquer le filtre de cours si nécessaire
      const courseMap: Record<string, string> = {
        'math': 'Mathématiques',
        'physics': 'Physique',
        'computer': 'Informatique',
        'history': 'Histoire'
      }
      if (courseMap[selectedCourse] && course.courseName !== courseMap[selectedCourse]) {
        return false
      }
    }
    // Si aucun filtre n'est appliqué ou si "all" est sélectionné, retourner tous les cours
    return true
  })

  const exportToCSV = (type: string) => {
    toast({
      title: "Export réussi",
      description: `Le fichier CSV a été téléchargé avec succès.`,
    })
    let csvContent = ''
    let filename = ''

    switch (type) {
      case 'attendance':
        csvContent = [
          ['Statistique', 'Valeur'],
          ['Total Étudiants', reportData?.totalStudents.toString() || '0'],
          ['Présents', reportData?.presentStudents.toString() || '0'],
          ['Absents', reportData?.absentStudents.toString() || '0'],
          ['En Retard', reportData?.lateStudents.toString() || '0'],
          ['Taux de Présence', `${reportData?.attendanceRate || 0}%`]
        ].map(row => row.join(',')).join('\n')
        filename = 'rapport_presence.csv'
        break

      case 'courses':
        csvContent = [
          ['Cours', 'Enseignant', 'Total Étudiants', 'Présence Moyenne', 'Dernière Mise à Jour'],
          ...courseReports.map(course => [
            course.courseName,
            course.teacher,
            course.totalStudents.toString(),
            `${course.averageAttendance}%`,
            course.lastUpdated
          ])
        ].map(row => row.join(',')).join('\n')
        filename = 'rapport_cours.csv'
        break

      case 'students':
        csvContent = [
          ['ID Étudiant', 'Nom', 'Jours Total', 'Jours Présents', 'Jours Absents', 'Jours Retard', 'Taux de Présence'],
          ...filteredStudentReports.map(student => [
            student.studentId,
            student.name,
            student.totalDays.toString(),
            student.presentDays.toString(),
            student.absentDays.toString(),
            student.lateDays.toString(),
            `${student.attendanceRate}%`
          ])
        ].map(row => row.join(',')).join('\n')
        filename = 'rapport_etudiants.csv'
        break
    }

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const exportToPDF = async (type: string) => {
    try {
      // Dynamically import jsPDF
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF()
      
      // Configuration de base
      const pageWidth = doc.internal.pageSize.getWidth()
      const margin = 20
      let yPosition = margin
      const lineHeight = 7
      
      // Titre
      doc.setFontSize(18)
      doc.setTextColor(37, 99, 235) // Blue
      doc.text('Rapport de Présence - ISTA NTIC SM', margin, yPosition)
      yPosition += lineHeight * 2
      
      doc.setFontSize(12)
      doc.setTextColor(0, 0, 0)
      doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, margin, yPosition)
      yPosition += lineHeight
      doc.text(`Période: ${selectedPeriod}`, margin, yPosition)
      yPosition += lineHeight * 2
      
      switch (type) {
        case 'attendance':
          if (reportData) {
            doc.setFontSize(16)
            doc.text('Statistiques Globales', margin, yPosition)
            yPosition += lineHeight * 2
            
            doc.setFontSize(12)
            doc.text(`Total Étudiants: ${reportData.totalStudents}`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`Présents: ${reportData.presentStudents}`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`Absents: ${reportData.absentStudents}`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`En Retard: ${reportData.lateStudents}`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`Taux de Présence: ${reportData.attendanceRate}%`, margin, yPosition)
          }
          break
          
        case 'courses':
          doc.setFontSize(16)
          doc.text('Rapport par Cours', margin, yPosition)
          yPosition += lineHeight * 2
          
          doc.setFontSize(10)
          filteredCourseReports.forEach((course, index) => {
            if (yPosition > 280) {
              doc.addPage()
              yPosition = margin
            }
            doc.text(`${index + 1}. ${course.courseName}`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`   Enseignant: ${course.teacher}`, margin + 5, yPosition)
            yPosition += lineHeight
            doc.text(`   Total Étudiants: ${course.totalStudents}`, margin + 5, yPosition)
            yPosition += lineHeight
            doc.text(`   Présence Moyenne: ${course.averageAttendance}%`, margin + 5, yPosition)
            yPosition += lineHeight * 1.5
          })
          break
          
        case 'students':
          doc.setFontSize(16)
          doc.text('Rapport par Étudiant', margin, yPosition)
          yPosition += lineHeight * 2
          
          doc.setFontSize(10)
          filteredStudentReports.forEach((student, index) => {
            if (yPosition > 280) {
              doc.addPage()
              yPosition = margin
            }
            doc.text(`${index + 1}. ${student.name} (${student.studentId})`, margin, yPosition)
            yPosition += lineHeight
            doc.text(`   Jours Présents: ${student.presentDays}/${student.totalDays}`, margin + 5, yPosition)
            yPosition += lineHeight
            doc.text(`   Absents: ${student.absentDays}`, margin + 5, yPosition)
            yPosition += lineHeight
            doc.text(`   Retards: ${student.lateDays}`, margin + 5, yPosition)
            yPosition += lineHeight
            doc.text(`   Taux de Présence: ${student.attendanceRate}%`, margin + 5, yPosition)
            yPosition += lineHeight * 1.5
          })
          break
      }
      
      // Sauvegarder le PDF
      doc.save(`rapport_${type}_${new Date().toISOString().split('T')[0]}.pdf`)
      
      toast({
        title: "Export PDF réussi",
        description: `Le fichier PDF a été téléchargé avec succès.`,
      })
    } catch (error) {
      console.error('Error exporting PDF:', error)
      toast({
        title: "Erreur d'export PDF",
        description: "Une erreur est survenue lors de l'export PDF. Veuillez installer jsPDF.",
        variant: "destructive",
      })
    }
  }

  const printReport = () => {
    window.print()
    toast({
      title: "Impression",
      description: "Le rapport est prêt à être imprimé.",
    })
  }

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return 'text-green-600'
    if (rate >= 80) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getAttendanceBadge = (rate: number) => {
    if (rate >= 90) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>
    if (rate >= 80) return <Badge className="bg-yellow-100 text-yellow-800">Bon</Badge>
    return <Badge className="bg-red-100 text-red-800">À améliorer</Badge>
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Rapports et Statistiques
            </h1>
          </div>
          <p className="text-gray-600">Générez et consultez les rapports de présence</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          <Button 
            variant="outline" 
            onClick={printReport}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Printer className="w-4 h-4 mr-2" />
            Imprimer
          </Button>
          <Button 
            variant="outline" 
            onClick={() => exportToCSV(selectedReport)}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter CSV
          </Button>
          <Button 
            variant="outline" 
            onClick={() => exportToPDF(selectedReport)}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <FileText className="w-4 h-4 mr-2" />
            Exporter PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="period">Période</Label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Aujourd'hui</SelectItem>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                  <SelectItem value="semester">Ce semestre</SelectItem>
                  <SelectItem value="year">Cette année</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="course">Cours</Label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les cours</SelectItem>
                  <SelectItem value="math">Mathématiques</SelectItem>
                  <SelectItem value="physics">Physique</SelectItem>
                  <SelectItem value="computer">Informatique</SelectItem>
                  <SelectItem value="history">Histoire</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="search">Rechercher</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Nom ou ID étudiant..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Stats */}
      {reportData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Étudiants</CardTitle>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold transition-all duration-500">
                {isLoading ? '...' : reportData.totalStudents}
              </div>
              <p className="text-xs text-muted-foreground">
                Période: {selectedPeriod}
              </p>
            </CardContent>
          </Card>

          <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux de Présence</CardTitle>
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold transition-all duration-500 ${getAttendanceColor(reportData.attendanceRate)}`}>
                {isLoading ? '...' : `${reportData.attendanceRate}%`}
              </div>
              <p className="text-xs text-muted-foreground">
                {reportData.presentStudents} présents
              </p>
            </CardContent>
          </Card>

          <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-200 border-red-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Absences</CardTitle>
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="h-5 w-5 text-red-600 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 transition-all duration-500">
                {isLoading ? '...' : reportData.absentStudents}
              </div>
              <p className="text-xs text-muted-foreground">
                {Math.round((reportData.absentStudents / reportData.totalStudents) * 100)}% du total
              </p>
            </CardContent>
          </Card>

          <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left delay-300 border-yellow-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Retards</CardTitle>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600 animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600 transition-all duration-500">
                {isLoading ? '...' : reportData.lateStudents}
              </div>
              <p className="text-xs text-muted-foreground">
                {Math.round((reportData.lateStudents / reportData.totalStudents) * 100)}% du total
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Detailed Reports */}
      <Tabs value={selectedReport} onValueChange={setSelectedReport}>
        <TabsList>
          <TabsTrigger value="attendance">Présence Globale</TabsTrigger>
          <TabsTrigger value="courses">Rapport par Cours</TabsTrigger>
          <TabsTrigger value="students">Rapport par Étudiant</TabsTrigger>
        </TabsList>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Statistiques de Présence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Répartition de la Présence</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        Présents
                      </span>
                      <span className="font-medium">{reportData?.presentStudents}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-600" />
                        Absents
                      </span>
                      <span className="font-medium">{reportData?.absentStudents}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-yellow-600" />
                        En Retard
                      </span>
                      <span className="font-medium">{reportData?.lateStudents}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Tendances</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Comparaison semaine dernière</span>
                      <span className="flex items-center gap-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        +3%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Comparaison mois dernier</span>
                      <span className="flex items-center gap-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        +5%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Moyenne semestrielle</span>
                      <span className="font-medium">87%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Rapport par Cours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cours</TableHead>
                      <TableHead>Enseignant</TableHead>
                      <TableHead>Total Étudiants</TableHead>
                      <TableHead>Présence Moyenne</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Dernière Mise à Jour</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCourseReports.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          Aucun cours trouvé
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredCourseReports.map((course, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{course.courseName}</TableCell>
                          <TableCell>{course.teacher}</TableCell>
                          <TableCell>{course.totalStudents}</TableCell>
                          <TableCell>
                            <span className={getAttendanceColor(course.averageAttendance)}>
                              {course.averageAttendance}%
                            </span>
                          </TableCell>
                          <TableCell>{getAttendanceBadge(course.averageAttendance)}</TableCell>
                          <TableCell>{course.lastUpdated}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Rapport par Étudiant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID Étudiant</TableHead>
                      <TableHead>Nom</TableHead>
                      <TableHead>Jours Présents</TableHead>
                      <TableHead>Jours Absents</TableHead>
                      <TableHead>Retards</TableHead>
                      <TableHead>Taux de Présence</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudentReports.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          Aucun étudiant trouvé avec les filtres sélectionnés
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredStudentReports.map((student, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{student.studentId}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell className="text-green-600">{student.presentDays}</TableCell>
                        <TableCell className="text-red-600">{student.absentDays}</TableCell>
                        <TableCell className="text-yellow-600">{student.lateDays}</TableCell>
                        <TableCell>
                          <span className={getAttendanceColor(student.attendanceRate)}>
                            {student.attendanceRate}%
                          </span>
                        </TableCell>
                        <TableCell>{getAttendanceBadge(student.attendanceRate)}</TableCell>
                      </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}