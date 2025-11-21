'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'
import { 
  Home, 
  Users, 
  Calendar, 
  MessageCircle, 
  Camera, 
  Settings,
  FileText,
  Clock,
  User,
  LogOut
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'

const baseNavigation = [
  { name: 'Accueil', href: '/', icon: Home, roles: ['student', 'trainer', 'admin'] },
  { name: 'Chatbot', href: '/chatbot', icon: MessageCircle, roles: ['student', 'trainer', 'admin'] },
  { name: 'Emploi du temps', href: '/schedule', icon: Clock, roles: ['student', 'trainer', 'admin'] },
]

const studentNavigation = [
  { name: 'Mon Tableau de bord', href: '/student/dashboard', icon: User, roles: ['student'] },
  { name: 'Enregistrer ma photo', href: '/student/register-photo', icon: Camera, roles: ['student'] },
]

const trainerNavigation = [
  { name: 'Tableau de bord', href: '/dashboard', icon: Calendar, roles: ['trainer', 'admin'] },
  { name: 'Reconnaissance Faciale', href: '/recognition', icon: Camera, roles: ['trainer', 'admin'] },
  { name: 'Étudiants', href: '/students', icon: Users, roles: ['trainer', 'admin'] },
  { name: 'Rapports', href: '/reports', icon: FileText, roles: ['trainer', 'admin'] },
]

const adminNavigation = [
  { name: 'Tableau de bord Admin', href: '/admin/dashboard', icon: Calendar, roles: ['admin'] },
  { name: 'Paramètres', href: '/settings', icon: Settings, roles: ['admin'] },
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const [userRole, setUserRole] = useState<string | null>(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const role = localStorage.getItem('userRole')
    setUserRole(role)
    // Respect user's reduced motion preference
    try {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
      setReduceMotion(mq.matches)
      const onChange = () => setReduceMotion(mq.matches)
      if (mq.addEventListener) mq.addEventListener('change', onChange)
      else mq.addListener(onChange)
    } catch (e) {}
  }, [])

  const handleLogout = () => {
    // Nettoyer tous les éléments du localStorage
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('photoRegistered')
    localStorage.removeItem('trainerPhotoRegistered')
    localStorage.removeItem('adminPhotoRegistered')
    localStorage.removeItem('studentId')
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès. Retour à la page de sélection.",
    })
    router.push('/auth')
  }

  const getNavigation = () => {
    if (!userRole) return baseNavigation
    
    const allNav = [
      ...baseNavigation,
      ...(userRole === 'student' ? studentNavigation : []),
      ...(userRole === 'trainer' || userRole === 'admin' ? trainerNavigation : []),
      ...(userRole === 'admin' ? adminNavigation : []),
    ]
    
    return allNav.filter(item => item.roles.includes(userRole || ''))
  }

  const navigation = getNavigation()

  // Re-render / refresh navbar on global app events so it's always up-to-date and visible
  useEffect(() => {
    const onNavClick = () => {
      try {
        // force a router refresh to revalidate server components
        router.refresh?.()
      } catch (e) {}
    }

    const onDataUpdated = () => {
      try {
        router.refresh?.()
      } catch (e) {}
    }

    window.addEventListener('app:nav-click', onNavClick as EventListener)
    window.addEventListener('app:data-updated', onDataUpdated as EventListener)
    window.addEventListener('resize', onNavClick as EventListener)

    return () => {
      window.removeEventListener('app:nav-click', onNavClick as EventListener)
      window.removeEventListener('app:data-updated', onDataUpdated as EventListener)
      window.removeEventListener('resize', onNavClick as EventListener)
    }
  }, [router])

  return (
    <nav className={cn(
      'w-full bg-white/95 backdrop-blur-sm shadow-lg border-b sticky top-0 z-50 overflow-hidden',
      reduceMotion ? '' : 'animate-in fade-in'
    )}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">
                ISTA NTIC SM - OFPPT
              </h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navigation.map((item, index) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium transition-colors duration-200',
                      isActive
                        ? 'border-blue-700 text-blue-700 bg-blue-50 rounded-t-lg'
                        : 'border-transparent text-gray-500 hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50/50 rounded-t-lg'
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <item.icon className={cn(
                      'w-4 h-4 mr-2 transition-transform',
                      isActive && 'animate-pulse'
                    )} />
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
          {userRole && (
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-gray-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Déconnexion</span>
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="sm:hidden border-t">
        <div className="pt-2 pb-3 space-y-1 px-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors duration-150 rounded-r-lg',
                  isActive
                    ? 'bg-blue-50 border-blue-700 text-blue-700 shadow-md'
                    : 'border-transparent text-gray-600 hover:text-blue-700 hover:bg-blue-50/50 hover:border-blue-300'
                )}
              >
                <item.icon className="w-4 h-4 mr-2 inline" />
                {item.name}
              </Link>
            )
          })}
          {userRole && (
            <div className="px-4 py-2 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="w-full text-gray-600 hover:text-blue-700 hover:bg-blue-50 justify-start"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
