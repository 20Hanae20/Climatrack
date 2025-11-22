# Workshop AI - System Implementation Guide

> **Note:** This repository has migrated from Prisma/SQLite to MongoDB with Mongoose. Prisma-specific steps in this guide are deprecated — follow `README.md` and `QUICK_START.md` for current MongoDB setup and `npm run db:seed` to seed data.

## 🎯 Système de Gestion de Formation avec IA

Un système complet de gestion de workshop avec reconnaissance faciale, chatbot intelligent, et gestion multi-rôles (Stagiaires, Formateurs, Administrateurs).

## ✨ Fonctionnalités Implémentées

### 1. **Authentification & Autorisation**

- ✅ Inscription avec upload de photo (obligatoire pour stagiaires & formateurs)
- ✅ Login/Logout sécurisé avec JWT
- ✅ Gestion multi-rôles (STUDENT, TRAINER, ADMIN)
- ✅ Middleware de protection des routes
- ✅ Hachage des mots de passe avec bcryptjs

### 2. **Dashboard Stagiaire**

- ✅ Reconnaissance faciale pour marquer la présence
- ✅ Affichage de l'emploi du temps
- ✅ Chatbot mini-GPT adapté aux stagiaires
- ✅ Notifications (examens, absences formateurs)
- ✅ Profil avec photo et informations personnelles
- ✅ Historique d'assiduité avec pourcentage
- ✅ Bouton retour et refresh automatique navbar

### 3. **Dashboard Formateur**

- ✅ Consultation de l'emploi du temps
- ✅ Affichage des élèves (cartes avec photo)
- ✅ Chatbot adapté aux formateurs
- ✅ Profil avec photo et informations
- ✅ Gestion de l'assiduité des élèves
- ✅ Bouton retour et refresh automatique

### 4. **Dashboard Administrateur**

- ✅ Gestion complète des comptes (création, modification)
- ✅ Upload d'emplois du temps (PDF/Excel)
- ✅ Extraction de données par IA (professeurs, groupes, modules)
- ✅ Gestion des absences des formateurs
- ✅ Cartes utilisateurs avec photo
- ✅ Chatbot administratif
- ✅ Statistiques du système

### 5. **Chatbot Intelligent**

- ✅ Adapté à chaque rôle (contexte personnalisé)
- ✅ Réponses en temps réel
- ✅ Historique des conversations
- ✅ Interface fluide et responsive
- ✅ Intégration dans chaque dashboard

### 6. **Reconnaissance Faciale**

- ✅ Capture vidéo en temps réel
- ✅ Détection du visage avec confiance (%)
- ✅ Enregistrement automatique de la présence
- ✅ Stockage des face embeddings

### 7. **Gestion de l'Emploi du Temps**

- ✅ Upload de fichiers PDF/Excel
- ✅ Affichage structuré (jour, module, groupe)
- ✅ Extraction par IA des données
- ✅ Déploiement automatique

## 🏗️ Architecture

```
projectsai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── register/route.ts
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   └── me/route.ts
│   │   │   ├── attendance/route.ts
│   │   │   ├── chatbot/route.ts
│   │   │   ├── admin/
│   │   │   │   ├── stats/route.ts
│   │   │   │   ├── users/route.ts
│   │   │   │   └── schedule/upload/route.ts
│   │   │   ├── students/[studentId]/route.ts
│   │   │   └── trainers/[trainerId]/route.ts
│   │   ├── auth/
│   │   │   └── login/page.tsx
│   │   └── dashboard/
│   │       ├── student/
│   │       │   ├── page.tsx
│   │       │   ├── chatbot/page.tsx
│   │       │   ├── schedule/page.tsx
│   │       │   ├── notifications/page.tsx
│   │       │   └── profile/page.tsx
│   │       ├── trainer/
│   │       │   ├── page.tsx
│   │       │   ├── chatbot/page.tsx
│   │       │   ├── schedule/page.tsx
│   │       │   ├── students/page.tsx
│   │       │   ├── attendance/page.tsx
│   │       │   └── profile/page.tsx
│   │       └── admin/
│   │           ├── page.tsx
│   │           ├── chatbot/page.tsx
│   │           ├── settings/page.tsx
│   │           ├── users/page.tsx
│   │           ├── users/new/page.tsx
│   │           ├── absences/page.tsx
│   │           └── schedules/page.tsx
│   ├── lib/
│   │   ├── auth.ts          (JWT & cookies)
│   │   ├── password.ts      (bcrypt)
│   │   ├── auth-service.ts  (register/login)
│   │   └── db.ts            (Prisma client)
│   ├── components/
│   │   └── ChatbotComponent.tsx
│   └── middleware.ts        (route protection)
├── prisma/
│   └── schema.prisma        (database schema)
└── public/
    └── uploads/             (photo storage)
```

## 🗄️ Schéma Base de Données

```prisma
User (id, firstName, lastName, email, passwordHash, photoUrl, role, isActive)
  ↓ OneToOne (role=STUDENT)
Student (id, userId, group, enrollmentId)
  ↓ OneToMany
Attendance (id, studentId, courseId, date, status, method, confidenceScore)

  ↓ OneToOne (role=TRAINER)
Trainer (id, userId, department, specialization)
  ↓ OneToMany
Course (id, name, module, group, dayOfWeek, startTime, endTime, trainerId)

CourseEnrollment (studentId, courseId)
FaceRecognition (studentId, embedding, registeredAt)
TrainerAbsence (trainerId, date, reason, notes)
Notification (userId, type, title, message, isRead)
ChatMessage (userId, role, message, response, context)
Schedule (fileName, fileType, fileUrl, extractedData, uploadedBy)
```

## 🚀 Installation & Démarrage

### Prérequis

- Node.js >= 18
- npm ou yarn
- SQLite (ou changer le provider dans schema.prisma)

### Installation

```bash
cd c:\Users\Hanae\projectsai

# Installer les dépendances
npm install

# Ajouter bcryptjs si manquant
npm install bcryptjs
npm install @types/bcryptjs --save-dev

# Configurer la base de données
npm run db:push

# Générer le Prisma client
npm run db:generate
```

### Variables d'Environnement

Créer `.env.local` :

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_SECRET="another-secret"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Pour OpenAI/Claude
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-..."
```

### Démarrer le serveur

```bash
# Développement
npm run dev

# Production
npm run build
npm run start
```

L'application sera disponible à: `http://localhost:3000`

## 📝 Comptes de Test

### Admin

- Email: `admin@test.com`
- Password: `password123`
- Role: `ADMIN`

### Trainer

- Email: `trainer@test.com`
- Password: `password123`
- Role: `TRAINER`

### Student

- Email: `student@test.com`
- Password: `password123`
- Role: `STUDENT`

## 🔐 Flux d'Authentification

1. User remplit formulaire (nom, prénom, email, password, photo si requis)
2. Password est hashé avec bcryptjs (10 rounds)
3. User et profil rôle-spécifique créés en BD
4. JWT token généré et stocké en cookie HttpOnly
5. Middleware valide token sur routes protégées
6. Redirection vers dashboard selon le rôle

## 👤 Faces du Système

### Student Dashboard

- Reconnaissance faciale pour check-in
- Visualisation emploi du temps
- Historique assiduité
- Notifications
- Chatbot étudiant
- Profil personnel

### Trainer Dashboard

- Consultation emploi du temps
- Affichage des étudiants (cartes)
- Gestion assiduité
- Chatbot formateur
- Profil personnel

### Admin Dashboard

- Gestion complète des utilisateurs
- Upload emplois du temps
- Extraction IA des données
- Gestion des absences
- Statistiques système
- Chatbot administratif

## 🤖 Chatbot

### Contexte par Rôle

- **Student**: Questions sur cours, assiduité, notifications
- **Trainer**: Questions sur classes, étudiants, planning
- **Admin**: Questions sur gestion, uploads, utilisateurs

### Réponses Contextuelles

Le chatbot récupère:

- Données de l'utilisateur
- Historique de conversation
- Contexte spécifique au rôle
- Génère réponses pertinentes

### Intégration API

```typescript
POST /api/chatbot
{
  userId: string
  role: "STUDENT" | "TRAINER" | "ADMIN"
  message: string
  studentId?: string
  trainerId?: string
}
```

## 📸 Reconnaissance Faciale

### Processus

1. User clique "Start Camera"
2. Stream vidéo activé via `navigator.mediaDevices.getUserMedia()`
3. Canvas capture image du visage
4. Image envoyée à API de détection (simulation pour demo)
5. Si détecté: affiche confiance (%) et demande confirmation
6. Enregistre présence avec timestamp et confiance

### Points de Stockage

- Photo: Stockée en base64 ou cloud storage
- Embedding: Stocké en FaceRecognition model
- Attendances: Enregistrées avec confidenceScore

## 📤 Upload Emplois du Temps

### Processus Admin

1. Admin accède `/dashboard/admin`
2. Clique "Upload Schedule"
3. Sélectionne PDF ou Excel
4. File uploadée et convertie en base64
5. IA extrait: professeurs, groupes, modules
6. Données stockées en Schedule model
7. Déployé automatiquement

## 🎨 Design & UX

### Couleurs par Rôle

- **Student**: Bleu → Indigo (inspiré OFPPT)
- **Trainer**: Vert → Émeraude
- **Admin**: Violet → Rose

### Composants

- Cartes (courses, students, stats)
- Tableaux (attendance, users)
- Modales (forms, confirmations)
- Navbars (avec refresh + menu mobile)
- Alerts (erreurs, succès)

### Responsive

- Mobile-first design
- Grid layouts adaptatifs
- Menu hamburger on mobile
- Boutons tactiles large

## 🔄 Prochaines Étapes

### À Compléter

- [ ] Intégration OpenAI/Claude pour chatbot avancé
- [ ] Vrai service de reconnaissance faciale (Face.com, AWS Rekognition)
- [ ] Upload vers cloud storage (AWS S3, GCS)
- [ ] Parser PDF/Excel réel (pdfparse, xlsx)
- [ ] WebSocket pour notifications temps réel
- [ ] Export données (PDF reports)
- [ ] Mobile app (React Native)

### Optimisations

- [ ] Cache Redis pour performances
- [ ] Pagination avancée
- [ ] Filtres & recherche
- [ ] Audit logs
- [ ] Backup automatique
- [ ] Tests unitaires & e2e

## 📚 API Documentation

### Auth Endpoints

```
POST /api/auth/register - Inscription
POST /api/auth/login - Connexion
POST /api/auth/logout - Déconnexion
GET /api/auth/me - Profil courant
```

### Attendance Endpoints

```
GET /api/attendance - Lister présences
POST /api/attendance - Ajouter présence
PUT /api/attendance - Modifier présence
```

### Chatbot Endpoints

```
GET /api/chatbot - Historique messages
POST /api/chatbot - Envoyer message
```

### Admin Endpoints

```
GET /api/admin/stats - Statistiques
GET /api/admin/users - Lister utilisateurs
POST /api/admin/schedule/upload - Upload emploi du temps
```

## 🐛 Troubleshooting

### Erreur: "PhotoUrl is required"

- Assurez-vous d'uploader une photo pour Student/Trainer

### Erreur: "Failed to access camera"

- Vérifiez les permissions du navigateur
- HTTPS requis pour caméra en production

### Erreur: "Database connection failed"

- Vérifiez DATABASE_URL dans .env
- Exécutez `npm run db:push`

## 📞 Support

Pour questions ou bugs, ouvrir une issue ou contacter l'équipe dev.

---

**Status**: ✅ MVP Complete
**Dernière mise à jour**: 15 Nov 2025
**Version**: 1.0.0-beta
