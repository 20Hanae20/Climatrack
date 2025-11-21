'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { 
  Settings, 
  Bell, 
  Shield, 
  Database,
  Globe,
  Camera,
  MessageCircle,
  Users,
  Save,
  RotateCcw,
  Download,
  Upload,
  Sparkles,
  CheckCircle
} from 'lucide-react'

interface SystemSettings {
  language: string
  timezone: string
  autoBackup: boolean
  backupFrequency: string
  notifications: boolean
  emailNotifications: boolean
  facialRecognition: boolean
  confidenceThreshold: number
  chatbotEnabled: boolean
  chatbotModel: string
  dataRetention: string
}

export default function SettingsPage() {
  const { toast } = useToast()
  const [settings, setSettings] = useState<SystemSettings>({
    language: 'fr',
    timezone: 'Europe/Paris',
    autoBackup: true,
    backupFrequency: 'daily',
    notifications: true,
    emailNotifications: true,
    facialRecognition: true,
    confidenceThreshold: 85,
    chatbotEnabled: true,
    chatbotModel: 'gpt-3.5-turbo',
    dataRetention: '365'
  })

  const [isLoading, setIsLoading] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  const handleSave = async () => {
    setIsLoading(true)
    setSaveStatus('saving')

    // Simuler une sauvegarde
    await new Promise(resolve => setTimeout(resolve, 1500))

    try {
      // Simuler une sauvegarde réussie
      setSaveStatus('saved')
      toast({
        title: "Paramètres sauvegardés",
        description: "Vos paramètres ont été enregistrés avec succès.",
      })
      setTimeout(() => setSaveStatus('idle'), 3000)
    } catch (error) {
      setSaveStatus('error')
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la sauvegarde.",
        variant: "destructive",
      })
      setTimeout(() => setSaveStatus('idle'), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?')) {
      setSettings({
        language: 'fr',
        timezone: 'Europe/Paris',
        autoBackup: true,
        backupFrequency: 'daily',
        notifications: true,
        emailNotifications: true,
        facialRecognition: true,
        confidenceThreshold: 85,
        chatbotEnabled: true,
        chatbotModel: 'gpt-3.5-turbo',
        dataRetention: '365'
      })
      toast({
        title: "Paramètres réinitialisés",
        description: "Tous les paramètres ont été réinitialisés aux valeurs par défaut.",
      })
    }
  }

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'settings.json'

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
    toast({
      title: "Export réussi",
      description: "Les paramètres ont été exportés avec succès.",
    })
  }

  const importSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedSettings = JSON.parse(e.target?.result as string)
          setSettings(importedSettings)
          toast({
            title: "Import réussi",
            description: "Les paramètres ont été importés avec succès.",
          })
        } catch (error) {
          toast({
            title: "Erreur d'import",
            description: "Une erreur est survenue lors de l'importation des paramètres.",
            variant: "destructive",
          })
        }
      }
      reader.readAsText(file)
    }
  }

  const getSaveButtonColor = () => {
    switch (saveStatus) {
      case 'saving': return 'bg-yellow-600 hover:bg-yellow-700'
      case 'saved': return 'bg-green-600 hover:bg-green-700'
      case 'error': return 'bg-red-600 hover:bg-red-700'
      default: return ''
    }
  }

  const getSaveButtonText = () => {
    switch (saveStatus) {
      case 'saving': return 'Sauvegarde...'
      case 'saved': return 'Sauvegardé !'
      case 'error': return 'Erreur'
      default: return 'Sauvegarder les paramètres'
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="animate-in slide-in-from-left">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Paramètres
            </h1>
          </div>
          <p className="text-gray-600">Configurez les paramètres de l'application</p>
        </div>
        <div className="flex gap-2 animate-in slide-in-from-right">
          <Button 
            variant="outline" 
            onClick={exportSettings}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
          <Button 
            variant="outline" 
            onClick={() => document.getElementById('import-settings')?.click()}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <Upload className="w-4 h-4 mr-2" />
            Importer
          </Button>
          <Button 
            variant="outline" 
            onClick={handleReset}
            className="transform transition-all hover:scale-105 hover:shadow-md"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Réinitialiser
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={isLoading}
            className={`${getSaveButtonColor()} transform transition-all hover:scale-105 hover:shadow-lg disabled:opacity-50`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sauvegarde...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                {getSaveButtonText()}
              </>
            )}
          </Button>
        </div>
      </div>

      <input
        id="import-settings"
        type="file"
        accept=".json"
        onChange={importSettings}
        className="hidden"
      />

      <Tabs defaultValue="general" className="space-y-4 animate-in slide-in-from-bottom delay-200">
        <TabsList className="transform transition-all">
          <TabsTrigger value="general" className="transform transition-all hover:scale-105">Général</TabsTrigger>
          <TabsTrigger value="recognition" className="transform transition-all hover:scale-105">Reconnaissance</TabsTrigger>
          <TabsTrigger value="chatbot" className="transform transition-all hover:scale-105">Chatbot</TabsTrigger>
          <TabsTrigger value="notifications" className="transform transition-all hover:scale-105">Notifications</TabsTrigger>
          <TabsTrigger value="data" className="transform transition-all hover:scale-105">Données</TabsTrigger>
          <TabsTrigger value="security" className="transform transition-all hover:scale-105">Sécurité</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                  <Globe className="w-5 h-5 text-white animate-pulse" />
                </div>
                Paramètres Généraux
              </CardTitle>
              <CardDescription>
                Configurez les paramètres de base de l'application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="language">Langue</Label>
                  <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="de">Deutsch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timezone">Fuseau Horaire</Label>
                  <Select value={settings.timezone} onValueChange={(value) => setSettings({...settings, timezone: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Europe/Paris">Europe/Paris</SelectItem>
                      <SelectItem value="America/New_York">America/New_York</SelectItem>
                      <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
                      <SelectItem value="Australia/Sydney">Australia/Sydney</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recognition" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg">
                  <Camera className="w-5 h-5 text-white animate-pulse" />
                </div>
                Reconnaissance Faciale
              </CardTitle>
              <CardDescription>
                Configurez les paramètres de reconnaissance faciale
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Activer la reconnaissance faciale</Label>
                  <p className="text-sm text-gray-600">Permet l'identification automatique des étudiants</p>
                </div>
                <Switch
                  checked={settings.facialRecognition}
                  onCheckedChange={(checked) => setSettings({...settings, facialRecognition: checked})}
                />
              </div>
              <div>
                <Label htmlFor="confidence">Seuil de confiance ({settings.confidenceThreshold}%)</Label>
                <Input
                  id="confidence"
                  type="range"
                  min="70"
                  max="99"
                  value={settings.confidenceThreshold}
                  onChange={(e) => setSettings({...settings, confidenceThreshold: parseInt(e.target.value)})}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>70% (Plus permissif)</span>
                  <span>99% (Plus strict)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chatbot" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-white animate-pulse" />
                </div>
                Chatbot
              </CardTitle>
              <CardDescription>
                Configurez les paramètres du chatbot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Activer le chatbot</Label>
                  <p className="text-sm text-gray-600">Permet aux utilisateurs d'interagir avec l'assistant IA</p>
                </div>
                <Switch
                  checked={settings.chatbotEnabled}
                  onCheckedChange={(checked) => setSettings({...settings, chatbotEnabled: checked})}
                />
              </div>
              <div>
                <Label htmlFor="model">Modèle IA</Label>
                <Select value={settings.chatbotModel} onValueChange={(value) => setSettings({...settings, chatbotModel: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                    <SelectItem value="gpt-4">GPT-4</SelectItem>
                    <SelectItem value="claude-3">Claude 3</SelectItem>
                    <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg">
                  <Bell className="w-5 h-5 text-white animate-pulse" />
                </div>
                Notifications
              </CardTitle>
              <CardDescription>
                Configurez les préférences de notification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Notifications générales</Label>
                  <p className="text-sm text-gray-600">Recevoir des notifications dans l'application</p>
                </div>
                <Switch
                  checked={settings.notifications}
                  onCheckedChange={(checked) => setSettings({...settings, notifications: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Notifications par email</Label>
                  <p className="text-sm text-gray-600">Recevoir des notifications par email</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-lg">
                  <Database className="w-5 h-5 text-white animate-pulse" />
                </div>
                Gestion des Données
              </CardTitle>
              <CardDescription>
                Configurez la sauvegarde et la rétention des données
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Sauvegarde automatique</Label>
                  <p className="text-sm text-gray-600">Sauvegarder automatiquement les données</p>
                </div>
                <Switch
                  checked={settings.autoBackup}
                  onCheckedChange={(checked) => setSettings({...settings, autoBackup: checked})}
                />
              </div>
              <div>
                <Label htmlFor="backup">Fréquence de sauvegarde</Label>
                <Select value={settings.backupFrequency} onValueChange={(value) => setSettings({...settings, backupFrequency: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Toutes les heures</SelectItem>
                    <SelectItem value="daily">Quotidienne</SelectItem>
                    <SelectItem value="weekly">Hebdomadaire</SelectItem>
                    <SelectItem value="monthly">Mensuelle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="retention">Rétention des données (jours)</Label>
                <Input
                  id="retention"
                  type="number"
                  value={settings.dataRetention}
                  onChange={(e) => setSettings({...settings, dataRetention: e.target.value})}
                  placeholder="365"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4 animate-in slide-in-from-bottom delay-300">
          <Card className="transform transition-all hover:shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg">
                  <Shield className="w-5 h-5 text-white animate-pulse" />
                </div>
                Sécurité
              </CardTitle>
              <CardDescription>
                Configurez les paramètres de sécurité
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Sécurité des données</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Chiffrement des données sensibles</li>
                    <li>• Connexions HTTPS obligatoires</li>
                    <li>• Sauvegardes chiffrées</li>
                    <li>• Accès par rôle et permissions</li>
                  </ul>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Conformité RGPD</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Consentement explicite requis</li>
                    <li>• Droit à l'oubli respecté</li>
                    <li>• Portabilité des données</li>
                    <li>• Notification des violations</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Status Messages */}
      {saveStatus === 'saved' && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg animate-in slide-in-from-bottom delay-400 transform transition-all hover:scale-[1.02]">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 animate-pulse" />
            <p className="text-green-800 font-medium">✓ Paramètres sauvegardés avec succès</p>
          </div>
        </div>
      )}
      {saveStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg animate-in slide-in-from-bottom delay-400 transform transition-all hover:scale-[1.02]">
          <p className="text-red-800 font-medium">✗ Erreur lors de la sauvegarde des paramètres</p>
        </div>
      )}
    </div>
  )
}