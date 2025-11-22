# Système de Gestion de Présence Scolaire

Une application complète de gestion de présence scolaire avec reconnaissance faciale, chatbot intelligent et tableau de bord pour enseignants.

## 🚀 Fonctionnalités

### 🎯 Reconnaissance Faciale

- Identification automatique des étudiants via caméra
- Seuil de confiance configurable (70-99%)
- Support des accessoires (lunettes, etc.)
- Enregistrement automatique de la présence

### 📊 Tableau de Bord Enseignant

- Gestion des présences en temps réel
- Statistiques détaillées par cours et étudiant
- Modification manuelle des statuts
- Exportation des données (CSV/PDF)

### 🤖 Chatbot Intelligent

- Interface conversationnelle pour étudiants et enseignants
- Réponses aux questions sur les présences et emplois du temps
- Support multilingue (français/anglais)
- Intégration avec les modèles IA modernes

### 📈 Rapports et Statistiques

- Rapports de présence par période
- Statistiques par cours et par étudiant
- Taux de présence et tendances
- Exportation en plusieurs formats

### 🎓 Gestion des Étudiants

- Base de données complète des étudiants
- Photos et informations personnelles
- Historique des présences
- Inscription aux cours

## 🛠️ Technologies Utilisées

- **Framework**: Next.js 15 avec App Router
- **Langage**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Database**: MongoDB avec Mongoose
- **Authentication**: NextAuth.js v4
- **State Management**: Zustand
- **Real-time**: Socket.io

## 📋 Structure du Projet

```
src/
├── app/                    # Pages Next.js
│   ├── api/               # API endpoints
│   │   ├── students/      # Gestion des étudiants
│   │   ├── teachers/      # Gestion des enseignants
│   │   ├── courses/       # Gestion des cours
│   │   └── attendance/    # Gestion des présences
│   ├── dashboard/         # Tableau de bord
│   ├── students/          # Gestion étudiants
│   ├── recognition/       # Reconnaissance faciale
│   ├── chatbot/           # Chatbot
│   ├── reports/           # Rapports
│   └── settings/          # Paramètres
├── components/
│   ├── layout/           # Layout components
│   └── ui/               # shadcn/ui components
└── lib/
   ├── db.ts             # Mongoose connection helper
   └── utils.ts          # Utilitaires
```

## 🚀 Installation et Démarrage

1. **Cloner le projet**

   ```bash
   git clone <repository-url>
   cd school-management-system
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Configurer la base de données**

   ```bash
   export MONGODB_URI="mongodb://localhost:27017/school-management"
   npm run db:seed
   ```

4. **Démarrer le serveur de développement**

   ```bash
   npm run dev
   ```

5. **Accéder à l'application**
   Ouvrez [http://localhost:3000](http://localhost:3000)

## 📊 Modèle de Données

### Étudiants (Students)

- Informations personnelles (nom, prénom, email)
- Photo pour reconnaissance faciale
- ID étudiant unique
- Historique des présences

### Enseignants (Teachers)

- Informations personnelles
- Matières enseignées
- Cours assignés

### Cours (Courses)

- Nom et description
- Horaire et salle
- Enseignant responsable
- Étudiants inscrits

### Présences (Attendance)

- Statut (Présent, Absent, Retard, Excusé)
- Heure d'arrivée
- Méthode d'enregistrement
- Notes additionnelles

## 🔧 Configuration

### Variables d'Environnement

```env
MONGODB_URI="mongodb://localhost:27017/school-management"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### Paramètres Configurables

- Langue (Français/Anglais)
- Fuseau horaire
- Seuil de confiance reconnaissance faciale
- Fréquence de sauvegarde
- Préférences de notification

## 🎯 Utilisation

### Pour les Enseignants

1. **Tableau de bord**: Consultez les présences en temps réel
2. **Gestion**: Modifiez manuellement les statuts si nécessaire
3. **Rapports**: Générez des rapports détaillés
4. **Chatbot**: Posez des questions sur les statistiques

### Pour les Étudiants

1. **Reconnaissance faciale**: Présentez-vous devant la caméra
2. **Chatbot**: Consultez votre présence et emploi du temps
3. **Historique**: Vos données de présence sont enregistrées

## 🔒 Sécurité

- Chiffrement des données sensibles
- Connexions HTTPS obligatoires
- Contrôle d'accès par rôle
- Conformité RGPD
- Sauvegardes chiffrées

## 📱 Fonctionnalités Multilingues

L'application supporte:

- Français (par défaut)
- Anglais
- Espagnol
- Allemand

## 🔄 Sauvegarde et Restauration

- Sauvegarde automatique configurable
- Exportation des paramètres
- Importation de configuration
- Rétention des données paramétrable

## 🚀 Déploiement

### Production

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t school-management .
docker run -p 3000:3000 school-management
```

## 📈 Monitoring

- Logs détaillés des opérations
- Statistiques d'utilisation
- Performance des reconnaissances
- Taux de réussite du chatbot

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request
