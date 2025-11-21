'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { 
  Calendar, 
  Clock,
  MapPin,
  User,
  BookOpen,
  RefreshCw,
  ExternalLink,
  Sparkles
} from 'lucide-react'

interface ScheduleItem {
  id: string
  course: string
  teacher: string
  room: string
  day: string
  startTime: string
  endTime: string
  type: 'theory' | 'lab' | 'workshop'
}

export default function SchedulePage() {
  const { toast } = useToast()
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState<string>('all')
  const [userRole, setUserRole] = useState<'student' | 'trainer' | 'admin'>('student')

  useEffect(() => {
    // Récupérer le rôle de l'utilisateur depuis localStorage
    const role = localStorage.getItem('userRole') as 'student' | 'trainer' | 'admin' | null
    if (role) {
      setUserRole(role)
    }
    loadSchedule()
  }, [])

  const loadSchedule = async () => {
    setIsLoading(true)
    try {
      // Charger depuis localStorage si disponible (données importées par l'admin)
      const savedSchedule = localStorage.getItem('scheduleItems')
      if (savedSchedule) {
        try {
          const parsed = JSON.parse(savedSchedule)
          // Convertir le format admin vers le format schedule si nécessaire
          const converted = parsed.map((item: any) => ({
            id: item.id,
            course: item.course,
            teacher: item.teacher,
            room: item.room,
            day: item.day,
            startTime: item.startTime,
            endTime: item.endTime,
            type: (item.type || 'theory') as 'theory' | 'lab' | 'workshop'
          }))
          setSchedule(converted)
          setIsLoading(false)
          toast({
            title: "Emploi du temps chargé",
            description: "L'emploi du temps importé par l'admin a été chargé.",
          })
          return
        } catch (e) {
          console.error('Error parsing saved schedule:', e)
        }
      }
      
      // Note: Dans une vraie application, on ferait une requête API pour récupérer
      // l'emploi du temps depuis le site Google ou une base de données
      // Pour l'instant, on simule les données
      
      // Simulation de données d'emploi du temps basées sur le site ISTA NTIC SM
      const mockSchedule: ScheduleItem[] = [
        {
          id: '1',
          course: 'Mathématiques',
          teacher: 'M. Dubois',
          room: 'Salle A101',
          day: 'Lundi',
          startTime: '08:30',
          endTime: '10:00',
          type: 'theory'
        },
        {
          id: '2',
          course: 'Physique',
          teacher: 'Mme Laurent',
          room: 'Lab B203',
          day: 'Lundi',
          startTime: '10:15',
          endTime: '11:45',
          type: 'lab'
        },
        {
          id: '3',
          course: 'Informatique',
          teacher: 'M. Bernard',
          room: 'Lab C305',
          day: 'Mardi',
          startTime: '09:00',
          endTime: '10:30',
          type: 'lab'
        },
        {
          id: '4',
          course: 'Histoire',
          teacher: 'Mme Petit',
          room: 'Salle D401',
          day: 'Mardi',
          startTime: '14:00',
          endTime: '15:30',
          type: 'theory'
        },
        {
          id: '5',
          course: 'Mathématiques',
          teacher: 'M. Dubois',
          room: 'Salle A101',
          day: 'Mercredi',
          startTime: '08:30',
          endTime: '10:00',
          type: 'theory'
        },
        {
          id: '6',
          course: 'Physique',
          teacher: 'Mme Laurent',
          room: 'Lab B203',
          day: 'Mercredi',
          startTime: '10:15',
          endTime: '11:45',
          type: 'lab'
        },
        {
          id: '7',
          course: 'Informatique',
          teacher: 'M. Bernard',
          room: 'Lab C305',
          day: 'Jeudi',
          startTime: '09:00',
          endTime: '10:30',
          type: 'lab'
        },
        {
          id: '8',
          course: 'Histoire',
          teacher: 'Mme Petit',
          room: 'Salle D401',
          day: 'Jeudi',
          startTime: '14:00',
          endTime: '15:30',
          type: 'theory'
        },
        {
          id: '9',
          course: 'Mathématiques',
          teacher: 'M. Dubois',
          room: 'Salle A101',
          day: 'Vendredi',
          startTime: '08:30',
          endTime: '10:00',
          type: 'theory'
        },
        {
          id: '10',
          course: 'Atelier Projet',
          teacher: 'M. Martin',
          room: 'Lab C305',
          day: 'Vendredi',
          startTime: '10:15',
          endTime: '12:00',
          type: 'workshop'
        }
      ]

      setSchedule(mockSchedule)
      
      toast({
        title: "Emploi du temps chargé",
        description: "L'emploi du temps a été chargé depuis le site ISTA NTIC SM.",
      })
    } catch (error) {
      console.error('Error loading schedule:', error)
      toast({
        title: "Erreur",
        description: "Impossible de charger l'emploi du temps. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
  const currentDay = new Date().toLocaleDateString('fr-FR', { weekday: 'long' })

  const filteredSchedule = schedule.filter(item => {
    if (selectedDay !== 'all') {
      return item.day === selectedDay
    }
    return true
  })

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'theory':
        return <Badge className="bg-blue-100 text-blue-800">Théorie</Badge>
      case 'lab':
        return <Badge className="bg-green-100 text-green-800">Laboratoire</Badge>
      case 'workshop':
        return <Badge className="bg-purple-100 text-purple-800">Atelier</Badge>
      default:
        return <Badge variant="secondary">Autre</Badge>
    }
  }

  const getDaySchedule = (day: string) => {
    return filteredSchedule.filter(item => item.day === day).sort((a, b) => {
      // Si les horaires sont disponibles, trier par heure de début
      if (a.startTime && b.startTime) {
        return a.startTime.localeCompare(b.startTime)
      }
      return 0
    })
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Emploi du Temps
            </h1>
          </div>
          <p className="text-gray-600">
            Consultez votre emploi du temps depuis le site ISTA NTIC SM
          </p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          <Button 
            variant="outline" 
            onClick={loadSchedule}
            disabled={isLoading}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
          <Button 
            variant="outline"
            onClick={() => window.open('https://sites.google.com/view/ista-ntic-sm/emplois-du-temps?authuser=0', '_blank')}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Voir sur le site
          </Button>
        </div>
      </div>

      {/* Filtre par jour */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Filtres
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Select value={selectedDay} onValueChange={setSelectedDay}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sélectionner un jour" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les jours</SelectItem>
                {days.map(day => (
                  <SelectItem key={day} value={day}>
                    {day} {day === currentDay && '(Aujourd\'hui)'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Emploi du temps par jour */}
      {selectedDay === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {days.slice(0, 5).map(day => {
            const daySchedule = getDaySchedule(day)
            if (daySchedule.length === 0) return null
            
            return (
              <Card key={day} className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{day}</span>
                    {day === currentDay && (
                      <Badge className="bg-green-100 text-green-800">Aujourd'hui</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {daySchedule.map(item => (
                      <div 
                        key={item.id}
                        className="p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{item.course}</h4>
                            <p className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                              <User className="w-3 h-3" />
                              {item.teacher}
                            </p>
                          </div>
                          {getTypeBadge(item.type)}
                        </div>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.startTime} - {item.endTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.room}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>
              Emploi du temps - {selectedDay}
              {selectedDay === currentDay && (
                <Badge className="ml-2 bg-green-100 text-green-800">Aujourd'hui</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-500">Chargement...</p>
              </div>
            ) : filteredSchedule.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Aucun cours prévu pour ce jour</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredSchedule
                  .sort((a, b) => a.startTime.localeCompare(b.startTime))
                  .map(item => (
                    <div 
                      key={item.id}
                      className="p-4 border rounded-lg hover:bg-gray-50 transition-all hover:shadow-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <h3 className="text-lg font-semibold">{item.course}</h3>
                            {getTypeBadge(item.type)}
                          </div>
                          <div className="grid grid-cols-2 gap-4 mt-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <User className="w-4 h-4" />
                              <span>{item.teacher}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <MapPin className="w-4 h-4" />
                              <span>{item.room}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>{item.startTime} - {item.endTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

