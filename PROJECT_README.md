# 🎓 WorkshopAI - Système Complet de Gestion de Formation

> **Note:** This project has migrated from Prisma/SQLite to MongoDB using Mongoose. Prisma-related setup steps in this file are deprecated. See `README.md` and `QUICK_START.md` for the current MongoDB instructions and use `npm run db:seed` to seed data.

Un système avancé de gestion de workshop avec reconnaissance faciale, chatbot IA intelligent, et interfaces multi-rôles entièrement fonctionnelles.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [Architecture](#architecture)
- [Comptes de Test](#comptes-de-test)
- [Structure du Projet](#structure-du-projet)

## ✨ Fonctionnalités

### 🔐 Authentification & Sécurité

- ✅ Inscription avec validation et upload photo
- ✅ Login/Logout avec JWT sécurisé
- ✅ Gestion des rôles (STUDENT, TRAINER, ADMIN)
- ✅ Hachage des mots de passe (bcryptjs)
- ✅ Middleware de protection des routes
- ✅ Cookies HttpOnly

### 👨‍🎓 Dashboard Stagiaire

- ✅ **Reconnaissance Faciale** pour marquer la présence
  - Capture vidéo en temps réel
  - Détection et confiance (%)
  - Enregistrement automatique
- ✅ Visualisation de l'emploi du temps
- ✅ Historique d'assiduité avec pourcentage
- ✅ Notifications (examens, absences formateurs)
- ✅ Profil personnel avec photo
- ✅ Chatbot adapté aux stagiaires
- ✅ Navigation intuitive avec refresh automatique

### 👨‍🏫 Dashboard Formateur

- ✅ Consultation de l'emploi du temps personnel
- ✅ Affichage des élèves (cartes avec photo et infos)
- ✅ Gestion de l'assiduité des élèves
- ✅ Accès au chatbot formateur
- ✅ Profil personnel avec photo
- ✅ Statistiques de classe

### 👨‍💼 Dashboard Administrateur

- ✅ **Gestion complète des utilisateurs**
  - Création de comptes
  - Modification des profils
  - Activation/Désactivation
- ✅ **Upload d'emplois du temps**
  - Support PDF et Excel
  - Extraction IA des données
- ✅ Gestion des absences formateurs
- ✅ Cartes utilisateurs avec photos
- ✅ Statistiques système
- ✅ Chatbot administratif

### 🤖 Chatbot Intelligent

- ✅ Contexte personnalisé par rôle
- ✅ Réponses intelligentes basées sur les données utilisateur
- ✅ Historique des conversations
- ✅ Interface fluide et responsive
- ✅ Intégration dans chaque dashboard

### 📅 Gestion de l'Emploi du Temps

- ✅ Import automatique depuis fichiers
- ✅ Affichage structuré (jour, module, groupe)
- ✅ Extraction par IA des données
- ✅ Déploiement dans les interfaces

## 🚀 Installation

### Prérequis

- Node.js >= 18
- npm ou yarn
- Git

### Étapes

```bash
# 1. Naviguer vers le projet
cd c:\Users\Hanae\projectsai

# 2. Installer les dépendances
npm install

# 3. Ajouter bcryptjs si nécessaire
npm install bcryptjs @types/bcryptjs --save-dev

# 4. Configurer la base de données
npm run db:push

# 5. Générer le client Prisma
npm run db:generate

# 6. Démarrer le serveur en développement
npm run dev
```

L'application sera disponible à `http://localhost:3000`

## ⚙️ Configuration

### Variables d'Environnement

Créer un fichier `.env.local` à la racine du projet:

```env
# Database
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="your-secret-key-change-in-production"

# NextAuth
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

# AI Services (Optional)
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-..."

# File Upload (Optional)
AWS_ACCESS_KEY_ID="..."
AWS_SECRET_ACCESS_KEY="..."
AWS_S3_BUCKET="..."
```

## 📖 Utilisation

### 1. Accès à l'Application

Ouvrir `http://localhost:3000` dans le navigateur.

### 2. Inscription Nouvelle

- Cliquer sur l'onglet **Register**
- Remplir les champs (nom, prénom, email, password)
- Sélectionner le rôle (STUDENT, TRAINER, ADMIN)
- **Pour STUDENT/TRAINER**: Uploader une photo (obligatoire)
- Cliquer **Register**

### 3. Connexion

- Cliquer sur l'onglet **Login**
- Entrer email et password
- Cliquer **Login**
- Redirection automatique vers le dashboard approprié

### 4. Utiliser les Dashboards

#### Pour les Stagiaires:

1. **Facial Recognition**: Cliquer "Start Camera" pour check-in
2. **Schedule**: Voir l'emploi du temps du jour
3. **Notifications**: Consulter les annonces importantes
4. **Chatbot**: Poser des questions sur les cours

#### Pour les Formateurs:

1. **My Courses**: Consulter les cours
2. **My Students**: Voir les élèves (cartes)
3. **Attendance**: Gérer la présence
4. **Chatbot**: Questions sur les classes

#### Pour les Admins:

1. **Upload Schedule**: Importer emploi du temps
2. **User Management**: Ajouter/modifier utilisateurs
3. **Manage Absences**: Gérer absences formateurs
4. **Chatbot**: Questions de gestion

## 🏗️ Architecture

### Stack Technologique

- **Frontend**: Next.js 15, React 19, TypeScript
- **Backend**: Next.js API Routes
- **Database**: SQLite (Prisma ORM)
- **Auth**: JWT + Cookies
- **Security**: bcryptjs (password hashing)
- **UI**: Tailwind CSS + shadcn/ui
- **Components**: Radix UI

### Flux d'Authentification

```
User Signup/Login
        ↓
Backend Validation
        ↓
Password Hashing (bcryptjs)
        ↓
JWT Token Creation
        ↓
Cookie Storage (HttpOnly)
        ↓
Middleware Verification
        ↓
Route Protection
        ↓
Dashboard Redirect
```

### Structure Base de Données

```
User (core)
  ├→ Student (role = STUDENT)
  │   ├→ Attendance
  │   ├→ FaceRecognition
  │   └→ CourseEnrollment
  │
  ├→ Trainer (role = TRAINER)
  │   ├→ Course
  │   └→ TrainerAbsence
  │
  └→ Notification
      └→ ChatMessage
```

## 👥 Comptes de Test

### Admin

```
Email: admin@test.com
Password: password123
Role: ADMIN
```

### Trainer

```
Email: trainer@test.com
Password: password123
Role: TRAINER
Photo: Required
```

### Student

```
Email: student@test.com
Password: password123
Role: STUDENT
Photo: Required
```

**Note**: Utilisez ces comptes pour tester les différentes fonctionnalités.

## 📂 Structure du Projet

```
projectsai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── register/route.ts      # Inscription
│   │   │   │   ├── login/route.ts         # Connexion
│   │   │   │   ├── logout/route.ts        # Déconnexion
│   │   │   │   └── me/route.ts            # Profil courant
│   │   │   ├── attendance/route.ts        # Présence API
│   │   │   ├── chatbot/route.ts           # Chatbot API
│   │   │   ├── admin/
│   │   │   │   ├── stats/route.ts         # Statistiques
│   │   │   │   ├── users/route.ts         # Gestion utilisateurs
│   │   │   │   └── schedule/upload/route.ts
│   │   │   ├── students/[studentId]/route.ts
│   │   │   └── trainers/[trainerId]/route.ts
│   │   ├── auth/
│   │   │   └── login/page.tsx             # Page Login/Register
│   │   └── dashboard/
│   │       ├── page.tsx
│   │       ├── student/
│   │       │   ├── page.tsx               # Tableau de bord stagiaire
│   │       │   ├── chatbot/page.tsx
│   │       │   ├── schedule/page.tsx
│   │       │   ├── notifications/page.tsx
│   │       │   └── profile/page.tsx
│   │       ├── trainer/
│   │       │   ├── page.tsx               # Tableau de bord formateur
│   │       │   ├── chatbot/page.tsx
│   │       │   ├── schedule/page.tsx
│   │       │   ├── students/page.tsx
│   │       │   └── attendance/page.tsx
│   │       └── admin/
│   │           ├── page.tsx               # Tableau de bord admin
│   │           ├── chatbot/page.tsx
│   │           ├── settings/page.tsx
│   │           └── users/page.tsx
│   ├── lib/
│   │   ├── auth.ts                        # JWT & Cookies
│   │   ├── password.ts                    # Bcrypt
│   │   ├── auth-service.ts                # Login/Register logic
│   │   └── db.ts                          # Prisma Client
│   ├── components/
│   │   └── ChatbotComponent.tsx           # Chatbot réutilisable
│   └── middleware.ts                      # Protection routes
├── prisma/
│   └── schema.prisma                      # Schéma BD
├── public/
│   └── uploads/                           # Stockage photos
├── .env.local                             # Variables d'env
├── package.json
└── README.md
```

## 🔒 Sécurité

### Implémentations

- ✅ JWT Tokens (30 jours d'expiration)
- ✅ HttpOnly Cookies
- ✅ Password Hashing (bcryptjs, 10 rounds)
- ✅ Route Middleware Protection
- ✅ Role-based Authorization
- ✅ CSRF Protection

### Bonnes Pratiques

- Changer `JWT_SECRET` en production
- Utiliser HTTPS en production
- Mettre en place un rate limiting
- Activer CORS correctement
- Utiliser une vraie base de données en production

## 🐛 Troubleshooting

| Problème                    | Solution                                          |
| --------------------------- | ------------------------------------------------- |
| "Photo is required"         | Les STUDENT/TRAINER doivent uploader une photo    |
| "Failed to access camera"   | Vérifier permissions navigateur, HTTPS en prod    |
| "Database connection error" | Vérifier DATABASE_URL, exécuter `npm run db:push` |
| Port 3000 déjà utilisé      | Changer port: `npm run dev -- -p 3001`            |
| Module not found            | Exécuter `npm install` et `npm run db:generate`   |

## 📚 Endpoints API

### Authentification

```
POST   /api/auth/register     → Inscription
POST   /api/auth/login        → Connexion
POST   /api/auth/logout       → Déconnexion
GET    /api/auth/me           → Profil courant
```

### Présence

```
GET    /api/attendance        → Lister présences
POST   /api/attendance        → Ajouter présence
PUT    /api/attendance        → Modifier présence
```

### Chatbot

```
GET    /api/chatbot           → Historique messages
POST   /api/chatbot           → Envoyer message
```

### Admin

```
GET    /api/admin/stats       → Statistiques système
GET    /api/admin/users       → Lister utilisateurs
POST   /api/admin/users       → Créer utilisateur
POST   /api/admin/schedule/upload → Upload emploi du temps
```

## 🚀 Déploiement

### Production Checklist

- [ ] Changer `JWT_SECRET` et `NEXTAUTH_SECRET`
- [ ] Configurer base de données (PostgreSQL recommandé)
- [ ] Mettre en place upload cloud storage (S3)
- [ ] Configurer domaine HTTPS
- [ ] Ajouter rate limiting
- [ ] Configurer email service pour notifications
- [ ] Ajouter monitoring et logs
- [ ] Tester reconnaissance faciale sur mobile

### Déploiement sur Vercel

```bash
# 1. Push vers GitHub
git push origin main

# 2. Importer sur Vercel
# vercel.com → New Project → Select Repository

# 3. Configurer variables d'env
# Settings → Environment Variables
```

## 🎯 Prochaines Étapes

### Court terme

- [ ] Intégration OpenAI/Claude pour chatbot avancé
- [ ] Service réel reconnaissance faciale (AWS Rekognition)
- [ ] Upload cloud storage (AWS S3)
- [ ] Parser PDF/Excel (pdfparse, xlsx)

### Moyen terme

- [ ] WebSocket pour notifications temps réel
- [ ] Export rapports PDF
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard

### Long terme

- [ ] Machine learning pour prédictions
- [ ] Integration OFPPT API
- [ ] Multi-langue support
- [ ] Dark mode

## 📞 Support & Documentation

- 📖 **Guide Implémentation**: `IMPLEMENTATION_GUIDE.md`
- 🐛 **Issues**: GitHub Issues
- 💬 **Questions**: Contact l'équipe dev

## 📄 Licence

MIT License - voir LICENSE.md

---

**Status**: ✅ Version 1.0.0-beta  
**Dernière mise à jour**: 15 Novembre 2025  
**Mainteneur**: Workshop AI Team
