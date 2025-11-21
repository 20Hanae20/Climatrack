'use client'

// Importation des hooks React et des composants UI
import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/hooks/use-toast'
import { 
  
  Camera, 
  CameraOff, 
  User, 
  CheckCircle, 
  XCircle, 
  Clock,
  RefreshCw,
  Users,
  Settings,
  Sparkles,
  TrendingUp
} from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Définition des types pour les étudiants reconnus
interface RecognizedStudent {
  id: string
  firstName: string
  lastName: string
  studentId: string
  confidence: number
  timestamp: Date
}

export default function FacialRecognition() {
  const { toast } = useToast()
  // Déclaration des états nécessaires pour gérer la caméra et la reconnaissance
  const [isScanning, setIsScanning] = useState(false)
  const [recognizedStudents, setRecognizedStudents] = useState<RecognizedStudent[]>([])
  const [currentStudent, setCurrentStudent] = useState<RecognizedStudent | null>(null)
  const [scanProgress, setScanProgress] = useState(0)
  const [cameraActive, setCameraActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settings, setSettings] = useState({
    confidenceThreshold: 85,
    autoMarkAttendance: true,
    cameraResolution: '640x480',
    recognitionMode: 'automatic',
    soundEnabled: true
  })
  const videoRef = useRef<HTMLVideoElement>(null) // Référence au flux vidéo
  const canvasRef = useRef<HTMLCanvasElement>(null) // Référence au canevas pour capturer l'image

  // Liste simulée des étudiants pour la reconnaissance
  const mockStudents = [
    { id: '1', firstName: 'Marie', lastName: 'Dupont', studentId: 'STU001' },
    { id: '2', firstName: 'Pierre', lastName: 'Martin', studentId: 'STU002' },
    { id: '3', firstName: 'Sophie', lastName: 'Bernard', studentId: 'STU003' },
    { id: '4', firstName: 'Lucas', lastName: 'Petit', studentId: 'STU004' },
    { id: '5', firstName: 'Emma', lastName: 'Rousseau', studentId: 'STU005' },
  ]

  // Fonction pour démarrer la caméra
  const startCamera = async () => {
    try {
      // Demande l'accès à la caméra
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user' // Utilise la caméra frontale
        } 
      })
      // Si la caméra est activée, l'affiche dans le composant vidéo
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
        setError(null)
      }
    } catch (err) {
      setError('Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.')
      console.error('Camera error:', err)
    }
  }

  // Fonction pour arrêter la caméra
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop()) // Arrêter tous les flux de la caméra
      videoRef.current.srcObject = null
      setCameraActive(false)
    }
  }

  // Fonction pour démarrer la reconnaissance faciale
  const startScanning = () => {
    if (!cameraActive) {
      setError('Veuillez d\'abord activer la caméra')
      return
    }

    setIsScanning(true) // Déclenche l'animation de scan
    setScanProgress(0) // Réinitialise le progrès
    setError(null)

    // Simulation du processus de reconnaissance en augmentant progressivement le progrès
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Simule la reconnaissance après 2 secondes
    setTimeout(() => {
      const randomStudent = mockStudents[Math.floor(Math.random() * mockStudents.length)]
      const confidence = 85 + Math.random() * 14 // Valeur aléatoire entre 85 et 99%
      
      const recognized: RecognizedStudent = {
        ...randomStudent,
        confidence: Math.round(confidence),
        timestamp: new Date()
      }

      setCurrentStudent(recognized) // Met à jour l'étudiant reconnu
      setRecognizedStudents(prev => [recognized, ...prev].slice(0, 10)) // Garder les 10 derniers étudiants reconnus
      setIsScanning(false) // Arrête le scan
      setScanProgress(0) // Réinitialise le progrès

      toast({
        title: "Étudiant reconnu",
        description: `${recognized.firstName} ${recognized.lastName} a été identifié avec ${Math.round(confidence)}% de confiance.`,
      })

      // Simule un enregistrement automatique de la présence
      setTimeout(() => {
        setCurrentStudent(null) // Réinitialise l'étudiant actuel après 3 secondes
      }, 3000)
    }, 2000)
  }

  // Fonction pour capturer l'image de la vidéo dans un canevas
  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        // L'image pourrait être envoyée au backend pour la reconnaissance faciale
      }
    }
  }

  // Réinitialisation de l'état de la reconnaissance
  const resetScanning = () => {
    setRecognizedStudents([]) // Vide la liste des étudiants reconnus
    setCurrentStudent(null) // Réinitialise l'étudiant actuel
    setScanProgress(0) // Réinitialise le progrès
    setError(null) // Supprime le message d'erreur
    toast({
      title: "Réinitialisation",
      description: "Les données de reconnaissance ont été réinitialisées.",
    })
  }

  // Effet de nettoyage pour arrêter la caméra lorsque le composant est démonté
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  // Fonction pour déterminer la couleur du texte en fonction de la confiance
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return 'text-green-600' // Confiance élevée
    if (confidence >= 85) return 'text-yellow-600' // Confiance moyenne
    return 'text-red-600' // Confiance faible
  }

  // Fonction pour afficher un badge en fonction du niveau de confiance
  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 95) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>
    if (confidence >= 85) return <Badge className="bg-yellow-100 text-yellow-800">Bon</Badge>
    return <Badge className="bg-red-100 text-red-800">Faible</Badge>
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Section du titre et des actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Reconnaissance Faciale
            </h1>
          </div>
          <p className="text-gray-600">Identifiez automatiquement les étudiants et enregistrez leur présence</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          {/* Boutons pour réinitialiser et ouvrir les paramètres */}
          <Button 
            variant="outline" 
            onClick={resetScanning}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Réinitialiser
          </Button>
          <Button 
            variant="outline"
            onClick={() => setSettingsOpen(true)}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Settings className="w-4 h-4 mr-2" />
            Paramètres
          </Button>
        </div>
      </div>

      {/* Section de la caméra et de la reconnaissance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section de la caméra */}
        <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                <Camera className="w-5 h-5 text-white animate-pulse" />
              </div>
              Caméra de Reconnaissance
            </CardTitle>
            <CardDescription>
              Positionnez le visage de l'étudiant devant la caméra
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Flux vidéo */}
            <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {!cameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                  <div className="text-center">
                    <CameraOff className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-400">Caméra désactivée</p>
                  </div>
                </div>
              )}
              
              {/* Superposition pendant la reconnaissance */}
              {isScanning && (
                <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 border-4 border-blue-500 rounded-full animate-pulse mb-4" />
                    <p className="text-white font-medium">Reconnaissance en cours...</p>
                    <Progress value={scanProgress} className="w-48 mt-2" />
                  </div>
                </div>
              )}

              {/* Superposition de succès */}
              {currentStudent && (
                <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                  <div className="text-center bg-white rounded-lg p-6">
                    <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                    <p className="font-medium text-lg">
                      {currentStudent.firstName} {currentStudent.lastName}
                    </p>
                    <p className="text-gray-600">{currentStudent.studentId}</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <span className={`font-medium ${getConfidenceColor(currentStudent.confidence)}`}>
                        {currentStudent.confidence}%
                      </span>
                      {getConfidenceBadge(currentStudent.confidence)}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Présence enregistrée</p>
                  </div>
                </div>
              )}
            </div>

            {/* Canevas caché pour la capture d'image */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Contrôles de la caméra */}
            <div className="flex gap-2">
              {!cameraActive ? (
                <Button 
                  onClick={startCamera} 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 hover:shadow-lg"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Activer la Caméra
                </Button>
              ) : (
                <>
                  <Button 
                    onClick={stopCamera} 
                    variant="outline" 
                    className="flex-1 transform transition-all hover:scale-105 hover:shadow-md"
                  >
                    <CameraOff className="w-4 h-4 mr-2" />
                    Désactiver
                  </Button>
                  <Button 
                    onClick={startScanning} 
                    disabled={isScanning}
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transform transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
                  >
                    {isScanning ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyse...
                      </>
                    ) : (
                      'Démarrer la Reconnaissance'
                    )}
                  </Button>
                </>
              )}
            </div>

            {/* Message d'erreur */}
            {error && (
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Liste des reconnaissances récentes */}
        <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg">
                <Users className="w-5 h-5 text-white animate-pulse" />
              </div>
              Reconnaissances Récentes
            </CardTitle>
            <CardDescription>
              Les 10 dernières identifications réussies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recognizedStudents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <User className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Aucune reconnaissance pour le moment</p>
                  <p className="text-sm">Démarrez la reconnaissance pour voir les résultats</p>
                </div>
              ) : (
                recognizedStudents.map((student, index) => (
                  <div 
                    key={`${student.id}-${index}`} 
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg transform transition-all hover:scale-[1.02] hover:shadow-md border border-gray-200 animate-in slide-in-from-right"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-md transform transition-all hover:scale-110">
                        <span className="text-sm font-bold text-white">
                          {student.firstName[0]}{student.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="text-sm text-gray-600">{student.studentId}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-medium ${getConfidenceColor(student.confidence)}`}>
                        {student.confidence}%
                      </div>
                      <div className="text-xs text-gray-500">
                        {student.timestamp.toLocaleTimeString('fr-FR')}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section des statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-400 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reconnaissances aujourd'hui</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold transition-all duration-500">{recognizedStudents.length}</div>
            <p className="text-xs text-muted-foreground">
              Étudiants identifiés
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-500 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Précision moyenne</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600 transition-all duration-500">
              {recognizedStudents.length > 0 
                ? Math.round(recognizedStudents.reduce((acc, s) => acc + s.confidence, 0) / recognizedStudents.length)
                : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Taux de confiance moyen
            </p>
          </CardContent>
        </Card>

        <Card className="transform transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom delay-600 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temps moyen</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="h-5 w-5 text-purple-600 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 transition-all duration-500">2.3s</div>
            <p className="text-xs text-muted-foreground">
              Temps de reconnaissance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Dialog des paramètres */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-[600px] animate-in zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Paramètres de Reconnaissance Faciale
            </DialogTitle>
            <DialogDescription>
              Configurez les paramètres de la reconnaissance faciale
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-mark">Marquage automatique de présence</Label>
                <p className="text-sm text-gray-500">Marquer automatiquement la présence après reconnaissance</p>
              </div>
              <Switch
                id="auto-mark"
                checked={settings.autoMarkAttendance}
                onCheckedChange={(checked) => setSettings({...settings, autoMarkAttendance: checked})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confidence">Seuil de confiance ({settings.confidenceThreshold}%)</Label>
              <Input
                id="confidence"
                type="range"
                min="70"
                max="99"
                value={settings.confidenceThreshold}
                onChange={(e) => setSettings({...settings, confidenceThreshold: parseInt(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>70% (Plus permissif)</span>
                <span>99% (Plus strict)</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resolution">Résolution de la caméra</Label>
              <Select
                value={settings.cameraResolution}
                onValueChange={(value) => setSettings({...settings, cameraResolution: value})}
              >
                <SelectTrigger id="resolution">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="640x480">640x480 (Standard)</SelectItem>
                  <SelectItem value="1280x720">1280x720 (HD)</SelectItem>
                  <SelectItem value="1920x1080">1920x1080 (Full HD)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mode">Mode de reconnaissance</Label>
              <Select
                value={settings.recognitionMode}
                onValueChange={(value) => setSettings({...settings, recognitionMode: value})}
              >
                <SelectTrigger id="mode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="automatic">Automatique (continu)</SelectItem>
                  <SelectItem value="manual">Manuel (bouton)</SelectItem>
                  <SelectItem value="interval">Par intervalle (toutes les 5s)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sound">Activer les sons</Label>
                <p className="text-sm text-gray-500">Jouer un son lors de la reconnaissance</p>
              </div>
              <Switch
                id="sound"
                checked={settings.soundEnabled}
                onCheckedChange={(checked) => setSettings({...settings, soundEnabled: checked})}
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setSettingsOpen(false)}
              >
                Annuler
              </Button>
              <Button
                onClick={() => {
                  toast({
                    title: "Paramètres enregistrés",
                    description: "Les paramètres ont été enregistrés avec succès.",
                  })
                  setSettingsOpen(false)
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Enregistrer
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
