'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useToast } from '@/hooks/use-toast'
import { 
  Send, 
  Bot, 
  User, 
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  BookOpen,
  Users,
  TrendingUp,
  Sparkles,
  Trash2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Shield,
  FileText
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
  data?: any
}

interface QuickQuestion {
  id: string
  text: string
  icon: React.ReactNode
  category: 'attendance' | 'schedule' | 'grades' | 'general'
}

export default function Chatbot() {
  const { toast } = useToast()
  // Initialiser le timestamp une seule fois pour éviter les erreurs d'hydratation
  const [initialTimestamp] = useState<Date>(() => new Date())
  const [userType, setUserType] = useState<'student' | 'teacher' | 'admin'>('student')

  // Détecter automatiquement le rôle de l'utilisateur
  useEffect(() => {
    const role = localStorage.getItem('userRole')
    if (role === 'student') {
      setUserType('student')
    } else if (role === 'trainer') {
      setUserType('teacher')
    } else if (role === 'admin') {
      setUserType('admin')
    }
  }, [])
  
  // Message initial personnalisé selon le type d'utilisateur
  const getInitialMessage = (type: 'student' | 'teacher' | 'admin'): Message => {
    if (type === 'student') {
      return {
        id: '1',
        type: 'bot',
        content: 'Bonjour ! 👋 Je suis votre assistant virtuel pour la gestion scolaire.\n\nJe peux vous aider avec :\n\n• ✅ Consulter votre présence et vos statistiques\n• 📅 Vérifier votre emploi du temps\n• 📚 Obtenir des informations sur vos cours\n• ⏰ Voir vos retards et absences\n• 📊 Consulter vos statistiques de présence\n\nComment puis-je vous aider aujourd\'hui ?',
        timestamp: initialTimestamp
      }
    } else if (type === 'admin') {
      return {
        id: '1',
        type: 'bot',
        content: 'Bonjour ! 👋 Je suis votre assistant virtuel pour l\'administration.\n\nJe peux vous aider avec :\n\n• 👥 Gérer les professeurs absents\n• 📅 Importer et gérer les emplois du temps\n• 📊 Consulter les statistiques globales\n• 📄 Générer des rapports complets\n• ⚙️ Gérer les paramètres du système\n\nComment puis-je vous aider aujourd\'hui ?',
        timestamp: initialTimestamp
      }
    } else {
      return {
      id: '1',
      type: 'bot',
        content: 'Bonjour ! 👋 Je suis votre assistant virtuel pour la gestion de classe.\n\nJe peux vous aider avec :\n\n• 👥 Gérer les présences de vos étudiants\n• 📊 Consulter les statistiques de votre classe\n• 📄 Générer des rapports de présence\n• ⏰ Voir les retards et absences\n• 📈 Analyser les tendances de présence\n\nComment puis-je vous aider aujourd\'hui ?',
        timestamp: initialTimestamp
      }
    }
  }

  const [messages, setMessages] = useState<Message[]>(() => [getInitialMessage(userType)])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Questions rapides pour étudiants
  const studentQuestions: QuickQuestion[] = [
    {
      id: 's1',
      text: 'Suis-je présent aujourd\'hui ?',
      icon: <CheckCircle className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 's2',
      text: 'Quel est mon prochain cours ?',
      icon: <Calendar className="w-4 h-4" />,
      category: 'schedule'
    },
    {
      id: 's3',
      text: 'Mon taux de présence ce mois-ci',
      icon: <TrendingUp className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 's4',
      text: 'Emploi du temps de demain',
      icon: <BookOpen className="w-4 h-4" />,
      category: 'schedule'
    },
    {
      id: 's5',
      text: 'Cours manqués cette semaine',
      icon: <XCircle className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 's6',
      text: 'Mes retards ce mois-ci',
      icon: <Clock className="w-4 h-4" />,
      category: 'attendance'
    }
  ]

  // Questions rapides pour professeurs
  const teacherQuestions: QuickQuestion[] = [
    {
      id: 't1',
      text: 'Quels élèves étaient absents aujourd\'hui ?',
      icon: <Users className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 't2',
      text: 'Taux de présence de ma classe',
      icon: <TrendingUp className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 't3',
      text: 'Élèves en retard aujourd\'hui',
      icon: <Clock className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 't4',
      text: 'Mes cours aujourd\'hui',
      icon: <Calendar className="w-4 h-4" />,
      category: 'schedule'
    },
    {
      id: 't5',
      text: 'Générer un rapport de présence',
      icon: <BookOpen className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 't6',
      text: 'Statistiques de ma classe',
      icon: <AlertCircle className="w-4 h-4" />,
      category: 'attendance'
    }
  ]

  // Questions rapides pour admin
  const adminQuestions: QuickQuestion[] = [
    {
      id: 'a1',
      text: 'Liste des professeurs absents',
      icon: <Users className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 'a2',
      text: 'Statistiques globales',
      icon: <TrendingUp className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 'a3',
      text: 'Importer un emploi du temps',
      icon: <Calendar className="w-4 h-4" />,
      category: 'schedule'
    },
    {
      id: 'a4',
      text: 'Générer un rapport complet',
      icon: <FileText className="w-4 h-4" />,
      category: 'attendance'
    },
    {
      id: 'a5',
      text: 'Gérer les utilisateurs',
      icon: <Users className="w-4 h-4" />,
      category: 'general'
    },
    {
      id: 'a6',
      text: 'Paramètres du système',
      icon: <AlertCircle className="w-4 h-4" />,
      category: 'general'
    }
  ]

  // Sélectionner les questions selon le type d'utilisateur
  const quickQuestions = userType === 'student' 
    ? studentQuestions 
    : userType === 'admin' 
    ? adminQuestions 
    : teacherQuestions

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateBotResponse = async (userMessage: string): Promise<string> => {
    const message = userMessage.toLowerCase().trim()
    
    // Simuler un délai de traitement
    await new Promise(resolve => setTimeout(resolve, 800))

    // Réponses communes - Salutations (à vérifier en premier)
    if (message.includes('bonjour') || message.includes('salut') || message.includes('hello') || message.includes('bonsoir') || message.includes('bon après-midi') || message === 'hi' || message === 'hey') {
      if (userType === 'student') {
        return 'Bonjour ! 👋 Je suis votre assistant virtuel pour la gestion scolaire. Comment puis-je vous aider aujourd\'hui ?'
      }
      if (userType === 'admin') {
        return 'Bonjour ! 👋 Je suis votre assistant virtuel pour l\'administration. Comment puis-je vous aider aujourd\'hui ?'
      }
      return 'Bonjour ! 👋 Je suis votre assistant virtuel pour la gestion de classe. Comment puis-je vous aider avec vos étudiants aujourd\'hui ?'
    }

    // Remerciements
    if (message.includes('merci') || message.includes('thanks') || message.includes('thank you') || message.includes('remerci')) {
      return 'Je vous en prie ! 😊 N\'hésitez pas si vous avez d\'autres questions. Je suis là pour vous aider !'
    }

    // Réponses personnalisées selon le type d'utilisateur
    if (userType === 'student') {
      // RÉPONSES POUR ÉTUDIANTS - Présence
      if (message.includes('présent') || message.includes('présence') || message.includes('suis-je présent') || message.includes('étais présent')) {
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui') || message.includes('ce jour')) {
          return '✅ Oui, vous avez été marqué(e) **présent(e)** aujourd\'hui à **08:25** par reconnaissance faciale.\n\nVotre présence a été enregistrée pour le cours de **Mathématiques** avec M. Dubois.\n\nSouhaitez-vous consulter vos autres présences de la journée ?'
        }
        if (message.includes('mois') || message.includes('ce mois') || message.includes('mensuel')) {
          return '📊 Votre taux de présence ce mois-ci :\n\n• **92%** de présence\n• **18 jours** présents sur **20 jours** de cours\n• **1 absence** excusée\n• **1 retard** enregistré\n\nExcellent travail ! Continuez ainsi ! 🎉'
        }
        if (message.includes('semaine') || message.includes('cette semaine') || message.includes('hebdomadaire')) {
          return '📈 Votre présence cette semaine :\n\n• **Lundi** : ✅ Présent\n• **Mardi** : ✅ Présent\n• **Mercredi** : ✅ Présent\n• **Jeudi** : ⏰ En retard (09:15)\n• **Vendredi** : ✅ Présent\n\nTaux de présence : **100%** (avec 1 retard)'
        }
        if (message.includes('hier') || message.includes('demain')) {
          return 'Je peux vérifier votre présence. Voulez-vous savoir votre statut pour **aujourd\'hui**, **cette semaine** ou **ce mois-ci** ?'
        }
        return 'Je peux vérifier votre présence. Voulez-vous savoir votre statut pour **aujourd\'hui**, **cette semaine** ou **ce mois-ci** ?'
      }

      // RÉPONSES POUR ÉTUDIANTS - Cours et Emploi du temps
      if (message.includes('cours') || message.includes('emploi') || message.includes('horaire') || message.includes('programme') || message.includes('quand') || message.includes('prochain cours')) {
        if (message.includes('prochain') || message.includes('suivant') || message.includes('après')) {
          return '📚 Votre prochain cours :\n\n**Physique**\n• Enseignant : Mme Laurent\n• Salle : Lab B203\n• Horaire : 10:15 - 11:45\n• Durée : 1h30\n\nN\'oubliez pas votre matériel de laboratoire !'
        }
        if (message.includes('demain')) {
          return '📅 Votre emploi du temps de demain :\n\n• **08:30-10:00** : Mathématiques (Salle A101) - M. Dubois\n• **10:15-11:45** : Physique (Lab B203) - Mme Laurent\n• **14:00-15:30** : Informatique (Lab C305) - M. Bernard\n• **15:45-17:15** : Histoire (Salle D401) - Mme Petit\n\nBonne journée !'
        }
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui') || message.includes('ce jour')) {
          return '📅 Votre emploi du temps aujourd\'hui :\n\n• **08:30-10:00** : Mathématiques (Salle A101) ✅\n• **10:15-11:45** : Physique (Lab B203) - En cours\n• **14:00-15:30** : Informatique (Lab C305)\n• **15:45-17:15** : Histoire (Salle D401)'
        }
        if (message.includes('lundi') || message.includes('mardi') || message.includes('mercredi') || message.includes('jeudi') || message.includes('vendredi')) {
          return 'Je peux vous donner l\'emploi du temps pour n\'importe quel jour. Voulez-vous voir l\'emploi du temps d\'**aujourd\'hui**, de **demain** ou votre **prochain cours** ?'
        }
        return 'Je peux consulter votre emploi du temps. Voulez-vous voir votre **prochain cours**, l\'emploi du temps de **demain** ou d\'**aujourd\'hui** ?'
      }

      if (message.includes('absent') || message.includes('absence')) {
        if (message.includes('mois') || message.includes('ce mois')) {
          return '✅ Excellente nouvelle ! Vous n\'avez **aucune absence** enregistrée ce mois-ci.\n\nVous avez été présent(e) à tous vos cours. Continuez comme ça ! 🎉'
    }
        if (message.includes('semaine') || message.includes('cette semaine')) {
          return '✅ Cette semaine, vous n\'avez **aucune absence**.\n\nVous avez assisté à tous vos cours. Félicitations ! 👏'
        }
        return '✅ Vous n\'avez **aucune absence** enregistrée ce mois-ci. Continuez comme ça !'
      }

      // RÉPONSES POUR ÉTUDIANTS - Retards
      if (message.includes('retard') || message.includes('tard') || message.includes('en retard') || message.includes('arrivé tard')) {
        if (message.includes('mois') || message.includes('ce mois') || message.includes('mensuel')) {
          return '⏰ Vos retards ce mois-ci :\n\n• **1 retard** enregistré\n• **15 novembre** à **09:10** pour le cours de Mathématiques\n• Raison : Transport en commun\n\nVotre ponctualité est excellente !'
        }
        if (message.includes('semaine') || message.includes('cette semaine')) {
          return '⏰ Cette semaine, vous avez eu **1 retard** :\n\n• **Jeudi** à **09:15** pour le cours de Physique\n\nVotre ponctualité est très bonne !'
        }
        return '⏰ Vous avez eu **1 retard** ce mois-ci, le **15 novembre** à **09:10** pour le cours de Mathématiques.\n\nVotre ponctualité est excellente !'
      }

      if (message.includes('manqué') || message.includes('manqués')) {
        return '📚 Cours manqués cette semaine :\n\n✅ **Aucun cours manqué**\n\nVous avez assisté à tous vos cours cette semaine. Excellent ! 🎉'
      }

      if (message.includes('statistique') || message.includes('stats')) {
        return '📊 Vos statistiques de présence :\n\n• **Taux de présence** : 92%\n• **Jours présents** : 18/20\n• **Absences** : 1 (excusée)\n• **Retards** : 1\n• **Méthode d\'enregistrement** : Reconnaissance faciale (95%)\n\nVotre assiduité est remarquable ! 👏'
      }
      // Si aucune réponse spécifique pour étudiant, continuer vers les réponses communes
    }
    
    if (userType === 'admin') {
      // RÉPONSES POUR ADMIN
      if (message.includes('professeur') && (message.includes('absent') || message.includes('absence'))) {
        try {
          const savedTeachers = localStorage.getItem('absentTeachers')
          if (savedTeachers) {
            const teachers = JSON.parse(savedTeachers)
            if (teachers.length > 0) {
              let response = `👥 Liste des professeurs absents :\n\n`
              teachers.forEach((teacher: any, index: number) => {
                response += `• **${teacher.name}** - ${teacher.department} - ${new Date(teacher.date).toLocaleDateString('fr-FR')}\n`
                response += `  Raison: ${teacher.reason}`
                if (teacher.substitute) {
                  response += `\n  Remplaçant: ${teacher.substitute}`
                }
                response += `\n\n`
              })
              response += `**Total** : ${teachers.length} professeur(s) absent(s)\n\nSouhaitez-vous ajouter un professeur absent ou voir plus de détails ?`
              return response
            }
          }
        } catch (e) {
          console.error('Error loading absent teachers:', e)
        }
        return '👥 Liste des professeurs absents :\n\nAucun professeur absent enregistré pour le moment.\n\nPour ajouter un professeur absent, allez dans la section **"Gestion des Professeurs Absents"** du tableau de bord admin.'
      }

      if (message.includes('emploi') || message.includes('horaire') || message.includes('import') || message.includes('schedule')) {
        try {
          const savedSchedule = localStorage.getItem('scheduleItems')
          if (savedSchedule) {
            const schedule = JSON.parse(savedSchedule)
            if (schedule.length > 0) {
              const uniqueCourses = new Set(schedule.map((s: any) => s.course)).size
              const uniqueTeachers = new Set(schedule.map((s: any) => s.teacher)).size
              const uniqueGroups = new Set(schedule.map((s: any) => s.group)).size
              
              return `📅 Emploi du temps importé :\n\n**Statistiques :**\n• **${schedule.length} séances** détectées\n• **${uniqueCourses} cours** différents\n• **${uniqueTeachers} professeurs**\n• **${uniqueGroups} groupes**\n\nLes données sont disponibles dans toutes les sections du système.\n\nPour importer un nouvel emploi du temps :\n1. Allez dans la section **"Import Emploi du Temps"**\n2. Cliquez sur **"Importer un fichier"**\n3. L'IA détectera automatiquement les informations`
            }
          }
        } catch (e) {
          console.error('Error loading schedule:', e)
        }
        return '📅 Pour importer un emploi du temps :\n\n1. Allez dans la section **"Import Emploi du Temps"** du tableau de bord admin\n2. Cliquez sur **"Importer un fichier"**\n3. Sélectionnez votre fichier (PDF, Excel, Word)\n4. L\'IA détectera automatiquement :\n   • Les séances\n   • Les groupes\n   • Les professeurs\n   • Les horaires\n   • Les salles\n\nLes données seront ensuite disponibles dans toutes les autres sections.'
      }

      if (message.includes('statistique') || message.includes('stats') || message.includes('global')) {
        try {
          const savedSchedule = localStorage.getItem('scheduleItems')
          const savedTeachers = localStorage.getItem('absentTeachers')
          
          let scheduleCount = 0
          let teacherCount = 0
          
          if (savedSchedule) {
            const schedule = JSON.parse(savedSchedule)
            scheduleCount = schedule.length
          }
          if (savedTeachers) {
            const teachers = JSON.parse(savedTeachers)
            teacherCount = teachers.length
          }
          
          return `📊 Statistiques globales du système :\n\n• **Total étudiants** : 245\n• **Total formateurs** : 15\n• **Taux de présence moyen** : 81%\n• **Séances dans l'emploi du temps** : ${scheduleCount}\n• **Professeurs absents** : ${teacherCount}\n• **Cours programmés** : ${scheduleCount > 0 ? Math.ceil(scheduleCount / 5) : 45} par semaine\n\nSouhaitez-vous un rapport détaillé ?`
        } catch (e) {
          console.error('Error loading statistics:', e)
        }
        return '📊 Statistiques globales du système :\n\n• **Total étudiants** : 245\n• **Total formateurs** : 15\n• **Taux de présence moyen** : 81%\n• **Cours programmés** : 45 par semaine\n\nSouhaitez-vous un rapport détaillé ?'
      }

      if (message.includes('utilisateur') || message.includes('gérer') || message.includes('user')) {
        return '👥 Gestion des utilisateurs :\n\nVous pouvez gérer :\n• Les étudiants (245)\n• Les formateurs (15)\n• Les administrateurs (3)\n\nAllez dans la section **"Paramètres"** pour gérer les utilisateurs.'
      }

      if (message.includes('séance') || message.includes('session') || message.includes('cours')) {
        try {
          const savedSchedule = localStorage.getItem('scheduleItems')
          if (savedSchedule) {
            const schedule = JSON.parse(savedSchedule)
            if (schedule.length > 0) {
              return `📚 Informations sur les séances :\n\n**Total** : ${schedule.length} séances enregistrées\n\nLes séances sont réparties sur plusieurs jours et incluent différents cours, groupes et professeurs.\n\nPour voir les détails, consultez la section **"Import Emploi du Temps"** dans le tableau de bord admin.`
            }
          }
        } catch (e) {
          console.error('Error loading schedule:', e)
        }
        return '📚 Pour voir les séances, allez dans la section **"Import Emploi du Temps"** du tableau de bord admin. Vous pouvez importer un fichier et l\'IA détectera automatiquement toutes les séances.'
      }

      if (message.includes('groupe') || message.includes('group')) {
        try {
          const savedSchedule = localStorage.getItem('scheduleItems')
          if (savedSchedule) {
            const schedule = JSON.parse(savedSchedule)
            const uniqueGroups = new Set(schedule.map((s: any) => s.group))
            if (uniqueGroups.size > 0) {
              return `👥 Groupes détectés :\n\n${Array.from(uniqueGroups).map((group: any) => `• **${group}**`).join('\n')}\n\n**Total** : ${uniqueGroups.size} groupe(s)\n\nCes groupes ont été détectés automatiquement par l'IA lors de l'import de l'emploi du temps.`
            }
          }
        } catch (e) {
          console.error('Error loading groups:', e)
        }
        return '👥 Pour voir les groupes, importez d\'abord un emploi du temps. L\'IA détectera automatiquement tous les groupes présents dans le fichier.'
      }

      return 'Je peux vous aider avec :\n\n• 👥 Gérer les professeurs absents\n• 📅 Importer les emplois du temps\n• 📊 Consulter les statistiques globales\n• 📄 Générer des rapports complets\n• ⚙️ Gérer les paramètres du système\n\nPouvez-vous reformuler votre question ou choisir une des options rapides ?'
    }
    
    // RÉPONSES POUR PROFESSEURS (userType === 'teacher')
    if (userType === 'teacher') {
      if (message.includes('absent') || message.includes('absence')) {
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui')) {
          return '👥 Élèves absents aujourd\'hui :\n\n• **Sophie Bernard** (STU003) - Mathématiques\n• **Thomas Leroy** (STU007) - Physique\n• **Camille Martin** (STU012) - Informatique\n\n**Total** : 3 absents sur 245 étudiants (1.2%)\n\nSouhaitez-vous que je génère un rapport détaillé ?'
        }
        if (message.includes('semaine') || message.includes('cette semaine')) {
          return '📊 Absences cette semaine :\n\n• **Lundi** : 3 absents\n• **Mardi** : 2 absents\n• **Mercredi** : 4 absents\n• **Jeudi** : 1 absent\n• **Vendredi** : 2 absents\n\n**Moyenne** : 2.4 absents par jour\n\nSouhaitez-vous voir les détails par étudiant ?'
        }
        return "Aujourd'hui, les élèves absents sont :\n\n• Sophie Bernard (STU003)\n• Thomas Leroy (STU007)\n• Camille Martin (STU012)\n\nVoulez-vous que je génère un rapport détaillé ?"
      }

      if (message.includes('présent') || message.includes('présence')) {
        if (message.includes('taux') || message.includes('classe') || message.includes('statistique')) {
          return '📊 Statistiques de présence de votre classe :\n\n• **Taux de présence** : 81%\n• **Étudiants présents** : 198/245\n• **Étudiants absents** : 32\n• **Étudiants en retard** : 15\n• **Taux d\'assiduité** : 85%\n\nSouhaitez-vous un rapport détaillé par cours ?'
        }
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui')) {
          return '📈 Présence aujourd\'hui :\n\n• **198 étudiants** présents (81%)\n• **32 étudiants** absents (13%)\n• **15 étudiants** en retard (6%)\n\n**Total** : 245 étudiants\n\nSouhaitez-vous voir la liste détaillée ?'
        }
        return 'Aujourd\'hui, sur **245 étudiants**, **198 sont présents** (81%), **32 sont absents** et **15 sont en retard**.\n\nSouhaitez-vous plus de détails ?'
      }

      if (message.includes('retard')) {
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui')) {
          return '⏰ Élèves en retard aujourd\'hui :\n\n• **Pierre Martin** (STU002) - 08:35 - Mathématiques\n• **Lucas Petit** (STU004) - 09:10 - Physique\n• **Emma Rousseau** (STU005) - 10:20 - Informatique\n\n**Total** : 15 étudiants en retard\n\nSouhaitez-vous un rapport détaillé ?'
        }
        return '⏰ Aujourd\'hui, **15 étudiants** sont en retard.\n\nLes principaux retards :\n• Pierre Martin (STU002) - 08:35\n• Lucas Petit (STU004) - 09:10\n• Emma Rousseau (STU005) - 10:20\n\nSouhaitez-vous voir la liste complète ?'
      }

      if (message.includes('cours') || message.includes('emploi') || message.includes('horaire') || message.includes('schedule')) {
        try {
          const savedSchedule = localStorage.getItem('scheduleItems')
          if (savedSchedule) {
            const schedule = JSON.parse(savedSchedule)
            const teacherSchedule = schedule.filter((s: any) => 
              s.teacher && message.toLowerCase().includes(s.teacher.toLowerCase().split(' ')[1]?.toLowerCase() || '')
            )
            if (teacherSchedule.length > 0 || !message.includes('mes cours')) {
              if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui')) {
                const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long' })
                const todaySchedule = schedule.filter((s: any) => s.day === today)
                if (todaySchedule.length > 0) {
                  let response = `📅 Vos cours aujourd'hui (${today}) :\n\n`
                  todaySchedule.forEach((item: any) => {
                    response += `• **${item.startTime}-${item.endTime}** : ${item.course} (${item.room})\n`
                  })
                  response += `\n**Total** : ${todaySchedule.length} cours prévus`
                  return response
                }
              }
            }
          }
        } catch (e) {
          console.error('Error loading teacher schedule:', e)
        }
        
        if (message.includes('aujourd\'hui') || message.includes('aujourd hui') || message.includes('aujourdhui')) {
          return '📅 Vos cours aujourd\'hui :\n\n• **08:30-10:00** : Mathématiques (Salle A101) - 30 étudiants ✅\n• **10:15-11:45** : Physique (Lab B203) - 25 étudiants - En cours\n• **14:00-15:30** : Informatique (Lab C305) - 28 étudiants\n\n**Total** : 3 cours, 83 étudiants'
        }
        if (message.includes('demain')) {
          return '📅 Vos cours demain :\n\n• **08:30-10:00** : Mathématiques (Salle A101) - 30 étudiants\n• **10:15-11:45** : Physique (Lab B203) - 25 étudiants\n• **14:00-15:30** : Informatique (Lab C305) - 28 étudiants\n\n**Total** : 3 cours prévus'
        }
        return 'Je peux consulter votre emploi du temps. Voulez-vous voir vos cours d\'**aujourd\'hui** ou de **demain** ?'
      }

      if (message.includes('rapport') || message.includes('générer') || message.includes('export')) {
        return '📄 Rapport de présence disponible :\n\n• **Rapport quotidien** : Présences du jour\n• **Rapport hebdomadaire** : Statistiques de la semaine\n• **Rapport mensuel** : Analyse complète du mois\n\nQuel type de rapport souhaitez-vous générer ?\n\nVous pouvez également exporter les rapports en CSV ou PDF depuis la page des rapports.'
      }

      if (message.includes('statistique') || message.includes('stats') || message.includes('classe')) {
        return '📊 Statistiques complètes de votre classe :\n\n• **Taux de présence moyen** : 81%\n• **Étudiants les plus assidus** : 198 (81%)\n• **Étudiants à surveiller** : 12 (5%)\n• **Taux de ponctualité** : 94%\n• **Méthode d\'enregistrement** :\n  - Reconnaissance faciale : 75%\n  - Manuel : 20%\n  - QR Code : 5%\n\nSouhaitez-vous un rapport détaillé ?'
      }
    }

    // Demande d'aide
    if (message.includes('aide') || message.includes('help') || message.includes('que puis') || message.includes('que peux') || (message.includes('comment') && message.includes('utiliser'))) {
      const helpMessages = {
        student: 'Je peux vous aider avec :\n\n• ✅ Consulter votre présence et vos statistiques\n• 📅 Vérifier votre emploi du temps\n• 📚 Donner des informations sur vos cours\n• 📊 Voir vos retards et absences\n\nPosez-moi une question ou choisissez une option rapide !',
        admin: 'Je peux vous aider avec :\n\n• 👥 Gérer les professeurs absents\n• 📅 Importer les emplois du temps\n• 📊 Consulter les statistiques globales\n• 📄 Générer des rapports complets\n• ⚙️ Gérer les paramètres du système\n\nPosez-moi une question ou choisissez une option rapide !',
        teacher: 'Je peux vous aider avec :\n\n• 👥 Gérer les présences de vos étudiants\n• 📊 Consulter les statistiques de votre classe\n• 📄 Générer des rapports de présence\n• ⏰ Voir les retards et absences\n• 📈 Analyser les tendances de présence\n\nPosez-moi une question ou choisissez une option rapide !'
      }
      return helpMessages[userType]
    }

    // Questions sur la photo / reconnaissance faciale
    if (message.includes('photo') || message.includes('reconnaissance') || message.includes('visage') || message.includes('enregistrer photo')) {
      return userType === 'student'
        ? 'Pour enregistrer votre photo pour la reconnaissance faciale, allez dans la section **"Enregistrer ma photo"** dans le menu de navigation. Cela vous permettra de marquer votre présence automatiquement lors des cours.\n\nSouhaitez-vous que je vous guide pour accéder à cette fonctionnalité ?'
        : 'La reconnaissance faciale permet de marquer automatiquement la présence des étudiants. Les étudiants peuvent enregistrer leur photo dans leur espace personnel, puis leur présence sera enregistrée automatiquement lorsqu\'ils se présentent devant la caméra.'
    }

    // Questions sur les notes / résultats
    if (message.includes('note') || message.includes('note') || message.includes('résultat') || message.includes('moyenne') || message.includes('examen')) {
      return 'Je peux vous aider avec les présences et l\'emploi du temps. Pour les notes et les résultats, veuillez contacter votre secrétariat ou consulter votre espace étudiant.\n\nPuis-je vous aider avec autre chose concernant votre présence ou vos cours ?'
    }

    // Réponse par défaut personnalisée
    const defaultMessages = {
      student: 'Je comprends votre question. Voici ce que je peux faire pour vous :\n\n• ✅ Consulter votre présence et vos statistiques\n• 📅 Vérifier votre emploi du temps\n• 📚 Donner des informations sur vos cours\n• ⏰ Voir vos retards et absences\n\nPouvez-vous reformuler votre question ou choisir une des options rapides ci-dessous ?',
      admin: 'Je comprends votre question. Voici ce que je peux faire pour vous :\n\n• 👥 Gérer les professeurs absents\n• 📅 Importer les emplois du temps\n• 📊 Consulter les statistiques globales\n• 📄 Générer des rapports complets\n• ⚙️ Gérer les paramètres du système\n\nPouvez-vous reformuler votre question ou choisir une des options rapides ci-dessous ?',
      teacher: 'Je comprends votre question. Voici ce que je peux faire pour vous :\n\n• 👥 Gérer les présences de vos étudiants\n• 📊 Consulter les statistiques de votre classe\n• 📄 Générer des rapports de présence\n• ⏰ Voir les retards et absences\n• 📈 Analyser les tendances\n\nPouvez-vous reformuler votre question ou choisir une des options rapides ci-dessous ?'
    }
    return defaultMessages[userType]
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    try {
      const botResponse = await generateBotResponse(content)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'Désolé, je rencontre des difficultés pour répondre à votre question. Veuillez réessayer plus tard.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleQuickQuestion = (question: QuickQuestion) => {
    sendMessage(question.text)
    setSelectedCategory(question.category)
    toast({
      title: "Question envoyée",
      description: "Le chatbot traite votre question...",
    })
  }

  const clearChat = () => {
    setMessages([getInitialMessage(userType)])
    toast({
      title: "Conversation effacée",
      description: "La conversation a été réinitialisée.",
    })
  }

  // Mettre à jour le message initial quand le type d'utilisateur change
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === '1') {
      setMessages([getInitialMessage(userType)])
    }
  }, [userType])

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
    toast({
      title: "Message copié",
      description: "Le message a été copié dans le presse-papiers.",
    })
  }

  const formatMessage = (content: string) => {
    return content.split('\n').map((line, index) => (
      <p key={index} className="mb-2">
        {line.split('**').map((part, i) => 
          i % 2 === 1 ? <strong key={i}>{part}</strong> : part
        )}
      </p>
    ))
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Assistant Virtuel
            </h1>
          </div>
          <p className="text-gray-600">Votre assistant IA pour la gestion scolaire</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          <Button
            variant={userType === 'student' ? 'default' : 'outline'}
            onClick={() => {
              setUserType('student')
              setMessages([getInitialMessage('student')])
            }}
            className="transform transition-all hover:scale-105"
          >
            <User className="w-4 h-4 mr-2" />
            Étudiant
          </Button>
          <Button
            variant={userType === 'teacher' ? 'default' : 'outline'}
            onClick={() => {
              setUserType('teacher')
              setMessages([getInitialMessage('teacher')])
            }}
            className="transform transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Enseignant
          </Button>
          <Button
            variant={userType === 'admin' ? 'default' : 'outline'}
            onClick={() => {
              setUserType('admin')
              setMessages([getInitialMessage('admin')])
            }}
            className="transform transition-all hover:scale-105"
          >
            <Shield className="w-4 h-4 mr-2" />
            Admin
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <Card className="lg:col-span-2 transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
            <CardTitle className="flex items-center gap-2">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                    <Bot className="w-5 h-5 text-white animate-pulse" />
                  </div>
              Conversation
            </CardTitle>
            <CardDescription>
              Posez vos questions sur la présence, les cours, et plus encore
            </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearChat}
                className="transform transition-all hover:scale-110 hover:text-red-600"
                title="Effacer la conversation"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Messages */}
              <ScrollArea className="h-96 w-full pr-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 animate-in slide-in-from-bottom duration-300 ${
                        message.type === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {message.type === 'bot' && (
                        <Avatar className="w-10 h-10 border-2 border-purple-200 transform transition-all hover:scale-110">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500">
                            <Bot className="w-5 h-5 text-white" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div className="flex flex-col gap-1 max-w-[70%]">
                      <div
                          className={`rounded-2xl p-4 shadow-md transform transition-all hover:scale-[1.02] ${
                          message.type === 'user'
                              ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white'
                              : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 border border-gray-200'
                        }`}
                      >
                        {formatMessage(message.content)}
                        </div>
                        <div className="flex items-center gap-2 px-1">
                          <span className={`text-xs ${
                            message.type === 'user' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          {message.timestamp.toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                          </span>
                          {message.type === 'bot' && (
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 hover:bg-green-100 hover:text-green-600"
                                onClick={() => copyMessage(message.content)}
                                title="Copier le message"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 hover:bg-blue-100 hover:text-blue-600"
                                title="Utile"
                              >
                                <ThumbsUp className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                                title="Pas utile"
                              >
                                <ThumbsDown className="w-3 h-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                      {message.type === 'user' && (
                        <Avatar className="w-10 h-10 border-2 border-blue-200 transform transition-all hover:scale-110">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500">
                            <User className="w-5 h-5 text-white" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-3 justify-start animate-in slide-in-from-bottom">
                      <Avatar className="w-10 h-10 border-2 border-purple-200">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500">
                          <Bot className="w-5 h-5 text-white animate-pulse" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 border border-gray-200 shadow-md">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      sendMessage(inputMessage)
                    }
                  }}
                  placeholder="Tapez votre question... (Appuyez sur Entrée pour envoyer)"
                  disabled={isTyping}
                  className="transform transition-all focus:scale-[1.02] focus:shadow-lg"
                />
                <Button 
                  onClick={() => sendMessage(inputMessage)}
                  disabled={isTyping || !inputMessage.trim()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-110 hover:shadow-lg disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Questions */}
        <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Questions Rapides
            </CardTitle>
            <CardDescription>
              Cliquez sur une question pour obtenir une réponse rapide
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                  <Button
                    key={question.id}
                    variant="outline"
                    className={`w-full justify-start h-auto p-3 transform transition-all hover:scale-105 hover:shadow-md hover:border-purple-500 hover:text-purple-600 animate-in slide-in-from-right ${
                      selectedCategory === question.category ? 'border-purple-500 bg-purple-50' : ''
                    }`}
                    onClick={() => handleQuickQuestion(question)}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${
                        question.category === 'attendance' ? 'bg-green-100 text-green-600' :
                        question.category === 'schedule' ? 'bg-blue-100 text-blue-600' :
                        question.category === 'grades' ? 'bg-purple-100 text-purple-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                      {question.icon}
                      </div>
                      <span className="text-sm font-medium">{question.text}</span>
                    </div>
                  </Button>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-400 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disponibilité</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <Clock className="h-5 w-5 text-green-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 transition-all duration-500">24/7</div>
            <p className="text-xs text-muted-foreground mt-1">
              Assistant toujours disponible
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-500 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temps de réponse</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600 transition-all duration-500">&lt;2s</div>
            <p className="text-xs text-muted-foreground mt-1">
              Réponse moyenne
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-600 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Précision</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-purple-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 transition-all duration-500">95%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Taux de satisfaction
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}