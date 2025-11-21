'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import { 
  Camera, 
  CameraOff, 
  User, 
  CheckCircle, 
  XCircle, 
  Upload,
  Sparkles,
  AlertCircle
} from 'lucide-react'

export default function RegisterPhotoPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [cameraActive, setCameraActive] = useState(false)
  const [photoCaptured, setPhotoCaptured] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [studentInfo, setStudentInfo] = useState({
    name: 'Marie Dupont',
    studentId: 'STU001',
    email: 'marie.dupont@ista-ntic.ma'
  })
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const photoDataRef = useRef<string | null>(null)

  useEffect(() => {
    // Récupérer les informations de l'étudiant depuis localStorage ou l'API
    const storedStudentId = localStorage.getItem('studentId')
    const storedEmail = localStorage.getItem('userEmail')
    if (storedStudentId) {
      setStudentInfo(prev => ({
        ...prev,
        studentId: storedStudentId,
        email: storedEmail || prev.email
      }))
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
        setError(null)
      }
    } catch (err) {
      setError('Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.')
      console.error('Camera error:', err)
      toast({
        title: "Erreur de caméra",
        description: "Impossible d'accéder à la caméra. Veuillez vérifier les permissions.",
        variant: "destructive",
      })
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
      setCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0)
        const photoData = canvas.toDataURL('image/jpeg', 0.8)
        photoDataRef.current = photoData
        setPhotoCaptured(true)
        stopCamera()
        toast({
          title: "Photo capturée",
          description: "Votre photo a été capturée avec succès. Vous pouvez maintenant l'enregistrer.",
        })
      }
    }
  }

  const retakePhoto = () => {
    setPhotoCaptured(false)
    photoDataRef.current = null
    startCamera()
  }

  const uploadPhoto = async () => {
    if (!photoDataRef.current) {
      toast({
        title: "Erreur",
        description: "Aucune photo à enregistrer.",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)
    setUploadProgress(0)
    setError(null)

    try {
      // Simuler l'upload de la photo
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 200)

      // Simuler l'envoi au backend
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Ici, on enverrait la photo au backend pour l'enregistrement
      // const response = await fetch('/api/students/photo', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     studentId: studentInfo.studentId,
      //     photo: photoDataRef.current
      //   })
      // })

      clearInterval(interval)
      setUploadProgress(100)

      // Marquer que la photo est enregistrée
      localStorage.setItem('photoRegistered', 'true')

      toast({
        title: "Photo enregistrée",
        description: "Votre photo a été enregistrée avec succès. Vous pouvez maintenant utiliser la reconnaissance faciale.",
      })

      // Rediriger vers le tableau de bord après 2 secondes
      setTimeout(() => {
        router.push('/student/dashboard')
      }, 2000)
    } catch (error) {
      console.error('Error uploading photo:', error)
      setError('Une erreur est survenue lors de l\'enregistrement de la photo.')
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer la photo. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Enregistrement de Photo
            </h1>
          </div>
          <p className="text-gray-600">Enregistrez votre photo pour activer la reconnaissance faciale</p>
        </div>
      </div>

      {/* Student Info */}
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

      {/* Instructions */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Instructions :</strong> Pour enregistrer votre photo, veuillez :
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Activer votre caméra</li>
            <li>Positionner votre visage au centre de l'écran</li>
            <li>Assurez-vous d'avoir un bon éclairage</li>
            <li>Regardez directement la caméra</li>
            <li>Capturez votre photo</li>
          </ul>
        </AlertDescription>
      </Alert>

      {/* Camera Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                <Camera className="w-5 h-5 text-white animate-pulse" />
              </div>
              {photoCaptured ? 'Photo Capturée' : 'Caméra'}
            </CardTitle>
            <CardDescription>
              {photoCaptured 
                ? 'Votre photo a été capturée. Vous pouvez la récupérer ou l\'enregistrer.'
                : 'Activez la caméra pour capturer votre photo'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
              {!photoCaptured ? (
                <>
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
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-900">
                  {photoDataRef.current && (
                    <img 
                      src={photoDataRef.current} 
                      alt="Captured photo" 
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              )}
            </div>

            <canvas ref={canvasRef} className="hidden" />

            <div className="flex gap-2">
              {!cameraActive && !photoCaptured ? (
                <Button 
                  onClick={startCamera} 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 hover:shadow-lg"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Activer la Caméra
                </Button>
              ) : photoCaptured ? (
                <>
                  <Button 
                    onClick={retakePhoto} 
                    variant="outline" 
                    className="flex-1 transform transition-all hover:scale-105 hover:shadow-md"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Reprendre
                  </Button>
                  <Button 
                    onClick={uploadPhoto}
                    disabled={isUploading}
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transform transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50"
                  >
                    {isUploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Enregistrement...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Enregistrer la Photo
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    onClick={stopCamera} 
                    variant="outline" 
                    className="flex-1 transform transition-all hover:scale-105 hover:shadow-md"
                  >
                    <CameraOff className="w-4 h-4 mr-2" />
                    Arrêter
                  </Button>
                  <Button 
                    onClick={capturePhoto} 
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transform transition-all hover:scale-105 hover:shadow-lg"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Capturer
                  </Button>
                </>
              )}
            </div>

            {isUploading && (
              <div className="space-y-2">
                <Progress value={uploadProgress} className="w-full" />
                <p className="text-sm text-gray-600 text-center">
                  Enregistrement en cours... {uploadProgress}%
                </p>
              </div>
            )}

            {error && (
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="transform transition-all hover:shadow-xl animate-in slide-in-from-bottom delay-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Pourquoi enregistrer ma photo ?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Reconnaissance faciale</h4>
                  <p className="text-sm text-gray-600">
                    Votre photo sera utilisée pour vous identifier automatiquement lors de la prise de présence.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Prise de présence rapide</h4>
                  <p className="text-sm text-gray-600">
                    Plus besoin de scanner un code QR ou de signer. Votre présence sera enregistrée automatiquement.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Sécurité</h4>
                  <p className="text-sm text-gray-600">
                    Votre photo est stockée de manière sécurisée et n'est utilisée que pour la reconnaissance faciale.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

