'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { 
  User, 
  GraduationCap, 
  Shield, 
  Camera,
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff
} from 'lucide-react'

type UserRole = 'student' | 'trainer' | 'admin'

export default function AuthPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    studentId: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleRoleSelection = (role: UserRole) => {
    setSelectedRole(role)
    toast({
      title: "Rôle sélectionné",
      description: `Vous avez choisi ${role === 'student' ? 'Stagiaire' : role === 'trainer' ? 'Formateur' : 'Admin'}`,
    })
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simuler l'authentification
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Stocker le rôle dans localStorage pour la session
      if (selectedRole) {
        localStorage.setItem('userRole', selectedRole)
        localStorage.setItem('userEmail', formData.email)
        
        toast({
          title: "Connexion réussie",
          description: `Bienvenue en tant que ${selectedRole === 'student' ? 'Stagiaire' : selectedRole === 'trainer' ? 'Formateur' : 'Admin'}`,
        })

        // Rediriger selon le rôle - Toujours passer par la reconnaissance faciale d'abord
        if (selectedRole === 'student') {
          // Pour les étudiants, vérifier s'ils ont enregistré leur photo
          const photoRegistered = localStorage.getItem('photoRegistered')
          if (!photoRegistered) {
            router.push('/student/register-photo')
          } else {
            // Rediriger vers la page de test de reconnaissance pour vérification
            router.push('/recognition/test')
          }
        } else if (selectedRole === 'trainer') {
          // Pour les formateurs, vérifier la reconnaissance
          const trainerPhotoRegistered = localStorage.getItem('trainerPhotoRegistered')
          if (!trainerPhotoRegistered) {
            router.push('/trainer/register-photo')
          } else {
            router.push('/recognition/test')
          }
        } else {
          // Pour les admins, vérifier la reconnaissance
          const adminPhotoRegistered = localStorage.getItem('adminPhotoRegistered')
          if (!adminPhotoRegistered) {
            router.push('/admin/register-photo')
          } else {
            router.push('/recognition/test')
          }
        }
      }
    } catch (error) {
      toast({
        title: "Erreur de connexion",
        description: "Veuillez vérifier vos identifiants",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Si aucun rôle n'est sélectionné, afficher la sélection du workshop
  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl space-y-8 animate-in fade-in duration-500">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full shadow-lg mb-4">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 bg-clip-text text-transparent">
              ISTA NTIC SM
            </h1>
            <p className="text-xl text-gray-700 font-semibold">
              OFPPT - Système de Gestion de Présence
            </p>
            <p className="text-gray-600">
              Veuillez sélectionner votre profil pour accéder au système
            </p>
            <div className="flex gap-4 justify-center mt-4">
              <Button
                variant="outline"
                onClick={() => router.push('/auth/register')}
                className="bg-white hover:bg-blue-50"
              >
                Créer un compte
              </Button>
            </div>
          </div>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stagiaire */}
            <Card 
              className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer border-2 hover:border-blue-500 animate-in slide-in-from-left"
              onClick={() => handleRoleSelection('student')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Stagiaire</CardTitle>
                <CardDescription>
                  Accédez à votre tableau de bord, consultez vos présences et votre emploi du temps
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    Consultation des présences
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    Emploi du temps
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    Reconnaissance faciale
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    Chatbot assistant
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Formateur */}
            <Card 
              className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer border-2 hover:border-purple-500 animate-in slide-in-from-bottom delay-100"
              onClick={() => handleRoleSelection('trainer')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-2xl">Formateur</CardTitle>
                <CardDescription>
                  Gérez les présences, consultez les rapports et administrez les cours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-purple-600" />
                    Gestion des présences
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-purple-600" />
                    Rapports et statistiques
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-purple-600" />
                    Reconnaissance faciale
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-purple-600" />
                    Gestion des étudiants
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Admin */}
            <Card 
              className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer border-2 hover:border-pink-500 animate-in slide-in-from-right delay-200"
              onClick={() => handleRoleSelection('admin')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-pink-600" />
                </div>
                <CardTitle className="text-2xl">Admin</CardTitle>
                <CardDescription>
                  Administration complète du système et gestion des utilisateurs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-pink-600" />
                    Administration système
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-pink-600" />
                    Gestion des utilisateurs
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-pink-600" />
                    Rapports complets
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-pink-600" />
                    Paramètres système
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Afficher le formulaire de connexion
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md animate-in zoom-in-95 duration-200">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-900 rounded-full flex items-center justify-center">
            {selectedRole === 'student' && <User className="w-8 h-8 text-white" />}
            {selectedRole === 'trainer' && <GraduationCap className="w-8 h-8 text-white" />}
            {selectedRole === 'admin' && <Shield className="w-8 h-8 text-white" />}
          </div>
          <CardTitle className="text-2xl">
            Connexion {selectedRole === 'student' ? 'Stagiaire' : selectedRole === 'trainer' ? 'Formateur' : 'Admin'}
          </CardTitle>
          <CardDescription>
            Veuillez entrer vos identifiants pour accéder au système
          </CardDescription>
          <div className="flex gap-2 justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedRole(null)}
              className="mt-2"
            >
              ← Retour à la sélection
            </Button>
          </div>
          <div className="text-center mt-2">
            <Button
              variant="link"
              size="sm"
              onClick={() => router.push('/auth/register')}
              className="text-blue-700"
            >
              Créer un compte
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {selectedRole === 'student' && (
              <div>
                <Label htmlFor="studentId">ID Stagiaire</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="studentId"
                    type="text"
                    placeholder="STU001"
                    value={formData.studentId}
                    onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="exemple@ista-ntic.ma"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Connexion...
                </>
              ) : (
                <>
                  Se connecter
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

