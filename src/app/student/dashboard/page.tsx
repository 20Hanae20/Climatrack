'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useToast } from '@/hooks/use-toast'
import { 
  User, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock,
  Search,
  Filter,
  Camera,
  TrendingUp,
  Sparkles
} from 'lucide-react'

interface AttendanceRecord {
  id: string
  date: string
  course: string
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'
  checkInTime?: string
  method: 'MANUAL' | 'FACIAL_RECOGNITION' | 'QR_CODE'
}

export default function StudentDashboard() {
  const { toast } = useToast()
  const [selectedCourse, setSelectedCourse] = useState<string>('all')
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [studentInfo, setStudentInfo] = useState({
    name: 'Marie Dupont',
    studentId: 'STU001',
    email: 'marie.dupont@ista-ntic.ma'
  })

  const courses = [
    { id: '1', name: 'Mathématiques' },
    { id: '2', name: 'Physique' },
    { id: '3', name: 'Informatique' },
    { id: '4', name: 'Histoire' },
  ]

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      const mockRecords: AttendanceRecord[] = [
        { id: '1', date: '2024-01-20', course: 'Mathématiques', status: 'PRESENT', checkInTime: '08:28', method: 'FACIAL_RECOGNITION' },
        { id: '2', date: '2024-01-20', course: 'Physique', status: 'PRESENT', checkInTime: '10:15', method: 'FACIAL_RECOGNITION' },
        { id: '3', date: '2024-01-19', course: 'Mathématiques', status: 'LATE', checkInTime: '08:35', method: 'MANUAL' },
        { id: '4', date: '2024-01-19', course: 'Informatique', status: 'PRESENT', checkInTime: '14:02', method: 'FACIAL_RECOGNITION' },
        { id: '5', date: '2024-01-18', course: 'Histoire', status: 'ABSENT', method: 'MANUAL' },
        { id: '6', date: '2024-01-18', course: 'Mathématiques', status: 'PRESENT', checkInTime: '08:25', method: 'FACIAL_RECOGNITION' },
      ]
      setAttendanceRecords(mockRecords)
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  // Filtrer les enregistrements
  const filteredRecords = attendanceRecords.filter(record => {
    // Filtre par cours
    if (selectedCourse !== 'all') {
      const course = courses.find(c => c.id === selectedCourse)
      if (course && record.course !== course.name) {
        return false
      }
    }
    
    // Filtre par date - si aucune date n'est sélectionnée, afficher tous les enregistrements
    if (selectedDate && record.date !== selectedDate) {
      return false
    }
    
    // Filtre par recherche
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      if (!(
        record.course.toLowerCase().includes(searchLower) ||
        record.status.toLowerCase().includes(searchLower) ||
        record.checkInTime?.toLowerCase().includes(searchLower)
      )) {
        return false
      }
    }
    
    return true
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PRESENT':
        return <Badge className="bg-green-100 text-green-800">Présent</Badge>
      case 'ABSENT':
        return <Badge className="bg-red-100 text-red-800">Absent</Badge>
      case 'LATE':
        return <Badge className="bg-yellow-100 text-yellow-800">En retard</Badge>
      case 'EXCUSED':
        return <Badge className="bg-blue-100 text-blue-800">Excusé</Badge>
      default:
        return <Badge variant="secondary">Inconnu</Badge>
    }
  }

  const getMethodBadge = (method: string) => {
    switch (method) {
      case 'FACIAL_RECOGNITION':
        return <Badge variant="outline">Reconnaissance faciale</Badge>
      case 'MANUAL':
        return <Badge variant="outline">Manuel</Badge>
      case 'QR_CODE':
        return <Badge variant="outline">Code QR</Badge>
      default:
        return <Badge variant="outline">Inconnu</Badge>
    }
  }

  const stats = {
    total: attendanceRecords.length,
    present: attendanceRecords.filter(r => r.status === 'PRESENT').length,
    absent: attendanceRecords.filter(r => r.status === 'ABSENT').length,
    late: attendanceRecords.filter(r => r.status === 'LATE').length,
  }

  const attendanceRate = stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Tableau de Bord Étudiant
            </h1>
          </div>
          <p className="text-gray-600">Consultez vos présences et statistiques</p>
        </div>
      </div>

      {/* Student Info Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-md">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{studentInfo.name}</h2>
              <p className="text-gray-600">ID: {studentInfo.studentId}</p>
              <p className="text-sm text-gray-500">{studentInfo.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Présences</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold transition-all duration-500">{stats.total}</div>
            <p className="text-xs text-muted-foreground mt-1">Enregistrements</p>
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
            <div className="text-3xl font-bold text-green-600 transition-all duration-500">{stats.present}</div>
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
            <div className="text-3xl font-bold text-red-600 transition-all duration-500">{stats.absent}</div>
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
            <div className="text-3xl font-bold text-yellow-600 transition-all duration-500">{stats.late}</div>
            <p className="text-xs text-muted-foreground mt-1">Arrivées tardives</p>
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
                  {courses.map(course => (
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
              <Label htmlFor="search">Rechercher</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Cours ou statut..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Mes Présences</CardTitle>
          <CardDescription>
            Historique de vos présences pour les cours
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Cours</TableHead>
                  <TableHead className="font-bold">Statut</TableHead>
                  <TableHead className="font-bold">Heure</TableHead>
                  <TableHead className="font-bold">Méthode</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      Aucune présence trouvée
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRecords.map((record, index) => (
                    <TableRow 
                      key={record.id}
                      className="transform transition-all hover:scale-[1.01] hover:shadow-md animate-in slide-in-from-left"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <TableCell className="font-medium">
                        {new Date(record.date).toLocaleDateString('fr-FR')}
                      </TableCell>
                      <TableCell>{record.course}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>{record.checkInTime || '-'}</TableCell>
                      <TableCell>{getMethodBadge(record.method)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

