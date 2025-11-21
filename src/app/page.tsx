'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock,
  Camera,
  MessageCircle,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { toast } = useToast()
  
  // Vérifier si l'utilisateur est connecté
  useEffect(() => {
    const userRole = localStorage.getItem('userRole')
    if (!userRole) {
      router.push('/auth')
    }
  }, [router])
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0,
    lateToday: 0,
    totalCourses: 0,
    todayClasses: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  // Simuler des données pour le dashboard avec animation
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
    setStats({
      totalStudents: 245,
      presentToday: 198,
      absentToday: 32,
      lateToday: 15,
      totalCourses: 12,
      todayClasses: 8
    })
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const attendanceRate = stats.totalStudents > 0 
    ? Math.round((stats.presentToday / stats.totalStudents) * 100) 
    : 0

  const handleNavigation = (path: string, message: string) => {
    toast({
      title: "Redirection",
      description: message,
    })
    router.push(path)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white p-8 rounded-xl shadow-lg transform transition-all hover:scale-[1.01] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/50 to-blue-900/50 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-6 h-6 animate-pulse" />
            <h1 className="text-4xl font-bold mb-2 animate-in slide-in-from-top">
          ISTA NTIC SM - Système de Gestion de Présence
        </h1>
          </div>
          <p className="text-blue-100 text-lg animate-in slide-in-from-bottom delay-100">
          Automatisation de la gestion des présences avec reconnaissance faciale et chatbot intelligent - OFPPT
        </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Étudiants</CardTitle>
            <Users className="h-5 w-5 text-blue-600 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold transition-all duration-500">
              {isLoading ? '...' : stats.totalStudents}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Inscrits cette année
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left delay-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Présents Aujourd'hui</CardTitle>
            <CheckCircle className="h-5 w-5 text-green-600 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 transition-all duration-500">
              {isLoading ? '...' : stats.presentToday}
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

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left delay-200 border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absents Aujourd'hui</CardTitle>
            <XCircle className="h-5 w-5 text-red-600 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600 transition-all duration-500">
              {isLoading ? '...' : stats.absentToday}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Non présents
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left delay-300 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En Retard</CardTitle>
            <Clock className="h-5 w-5 text-yellow-600 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600 transition-all duration-500">
              {isLoading ? '...' : stats.lateToday}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Arrivées tardives
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:border-blue-500 animate-in slide-in-from-bottom delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Camera className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              Reconnaissance Faciale
            </CardTitle>
            <CardDescription>
              Marquez automatiquement la présence des étudiants avec reconnaissance faciale
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full group-hover:bg-blue-700 transition-all duration-300"
              onClick={() => handleNavigation('/recognition', 'Redirection vers la reconnaissance faciale...')}
            >
              Démarrer la Reconnaissance
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:border-purple-500 animate-in slide-in-from-bottom delay-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <MessageCircle className="h-5 w-5 text-purple-600 group-hover:scale-110 transition-transform" />
              </div>
              Chatbot Assistant
            </CardTitle>
            <CardDescription>
              Interagissez avec l'assistant IA pour consulter les présences et emplois du temps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              className="w-full group-hover:border-purple-500 group-hover:text-purple-600 transition-all duration-300"
              onClick={() => handleNavigation('/chatbot', 'Ouverture du chatbot...')}
            >
              Ouvrir le Chatbot
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>

        <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:border-green-500 animate-in slide-in-from-bottom delay-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                <Camera className="h-5 w-5 text-green-600 group-hover:scale-110 transition-transform" />
              </div>
              Test Reconnaissance
            </CardTitle>
            <CardDescription>
              Testez la reconnaissance faciale et accédez automatiquement à votre espace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              className="w-full group-hover:border-green-500 group-hover:text-green-600 transition-all duration-300"
              onClick={() => handleNavigation('/recognition/test', 'Redirection vers le test de reconnaissance...')}
            >
              Tester la Reconnaissance
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="animate-in slide-in-from-bottom delay-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Activité Récente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg transform transition-all hover:scale-[1.02] hover:shadow-md border border-green-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-200 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-900">Marie Dupont marquée présente</p>
                  <p className="text-sm text-green-700">Mathématiques - 08:30</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-green-200 text-green-800">Il y a 5 min</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg transform transition-all hover:scale-[1.02] hover:shadow-md border border-yellow-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-200 rounded-full">
                <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-yellow-900">Pierre Martin en retard</p>
                  <p className="text-sm text-yellow-700">Physique - 09:15</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-yellow-200 text-yellow-800">Il y a 15 min</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg transform transition-all hover:scale-[1.02] hover:shadow-md border border-red-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-200 rounded-full">
                <XCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-red-900">Sophie Bernard absente</p>
                  <p className="text-sm text-red-700">Histoire - 10:00</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-red-200 text-red-800">Il y a 30 min</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Card className="animate-in slide-in-from-bottom delay-600">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-600 animate-pulse" />
            Alertes du Jour
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 border-l-4 border-orange-400 rounded-lg transform transition-all hover:scale-[1.01] hover:shadow-md">
              <p className="text-sm font-medium text-orange-800 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                3 étudiants avec plus de 3 absences ce mois-ci
              </p>
            </div>
            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-400 rounded-lg transform transition-all hover:scale-[1.01] hover:shadow-md">
              <p className="text-sm font-medium text-blue-800 flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Cours d'Informatique : 85% de présence cette semaine
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}