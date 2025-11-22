## 🎓 WorkshopAI - Commandes Essentielles

> **Note:** This project has migrated from Prisma/SQLite to MongoDB with Mongoose. Prisma-specific commands and references in this file are deprecated. See `README.md` and `QUICK_START.md` for the current MongoDB setup and `npm run db:seed` for seeding.

### 📦 Installation & Setup

```bash
# Installer les dépendances
npm install

# Installer les packages manquants
npm install bcryptjs @types/bcryptjs jose

# Synchroniser la base de données
npm run db:push

# Générer le client Prisma
npm run db:generate

# Réinitialiser la BD (attention: supprime toutes les données)
npm run db:reset
```

### 🚀 Démarrage

```bash
# Mode développement avec hot reload
npm run dev

# Mode production
npm run build
npm run start

# Mode développement sur port personnalisé
npm run dev -- -p 3001
```

### 🗄️ Base de Données

```bash
# Créer une migration
npm run db:migrate

# Générer le Prisma client
npm run db:generate

# Ouvrir Prisma Studio (interface graphique)
npx prisma studio
```

### 🧹 Linting & Build

```bash
# Linter le code
npm run lint

# Build pour production
npm run build

# Vérifier les erreurs TypeScript
npx tsc --noEmit
```

### 🔍 Développement

```bash
# Voir les changements en temps réel
npm run dev

# Générer les types Prisma
npx prisma generate

# Visualiser le schéma BD
npx prisma db seed
```

---

## 📝 Fichiers Importants

| Fichier                | Description               |
| ---------------------- | ------------------------- |
| `.env.local`           | Variables d'environnement |
| `prisma/schema.prisma` | Schéma de la BD           |
| `src/middleware.ts`    | Protection des routes     |
| `src/lib/auth.ts`      | JWT & Cookies             |
| `src/lib/password.ts`  | Hachage des mots de passe |

---

## 🔌 Endpoints API

```bash
# Auth
curl -X POST http://localhost:3000/api/auth/register
curl -X POST http://localhost:3000/api/auth/login
curl -X POST http://localhost:3000/api/auth/logout
curl -X GET http://localhost:3000/api/auth/me

# Attendance
curl -X GET http://localhost:3000/api/attendance
curl -X POST http://localhost:3000/api/attendance
curl -X PUT http://localhost:3000/api/attendance

# Chatbot
curl -X GET http://localhost:3000/api/chatbot
curl -X POST http://localhost:3000/api/chatbot

# Admin
curl -X GET http://localhost:3000/api/admin/stats
curl -X GET http://localhost:3000/api/admin/users
curl -X POST http://localhost:3000/api/admin/schedule/upload
```

---

## 🌐 URLs Principales

| Page                | URL                                             |
| ------------------- | ----------------------------------------------- |
| Login/Register      | http://localhost:3000/auth/login                |
| Dashboard Étudiant  | http://localhost:3000/dashboard/student         |
| Dashboard Formateur | http://localhost:3000/dashboard/trainer         |
| Dashboard Admin     | http://localhost:3000/dashboard/admin           |
| Chatbot Étudiant    | http://localhost:3000/dashboard/student/chatbot |

---

## 🆘 Dépannage Courant

```bash
# Module not found
npm install
npm run db:generate

# Port déjà utilisé
npm run dev -- -p 3001

# Database connection error
npm run db:push
npm run db:reset

# Node modules corrompus
rm -rf node_modules package-lock.json
npm install

# Prisma client out of sync
npx prisma generate
```

---

## 📊 Monitoring

```bash
# Ouvrir Prisma Studio
npx prisma studio
# Accès: http://localhost:5555

# Voir les logs
tail -f dev.log
tail -f server.log

# Vérifier la base de données
file dev.db
sqlite3 dev.db ".tables"
```

---

## 🔐 Sécurité

```bash
# Générer un JWT_SECRET fort
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Hasher un mot de passe
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('password', 10).then(console.log)"
```

---

## 📚 Documentation

```bash
# Ouvrir les fichiers de documentation
# Linux/Mac
open IMPLEMENTATION_GUIDE.md
open PROJECT_README.md
open DELIVERY_SUMMARY.md
open QUICK_START.md

# Windows
start IMPLEMENTATION_GUIDE.md
start PROJECT_README.md
```

---

## 💾 Sauvegarde & Restauration

```bash
# Sauvegarder la base de données
cp dev.db dev.db.backup

# Restaurer la base de données
cp dev.db.backup dev.db

# Exporter les données
npx prisma db seed

# Réinitialiser complètement
npm run db:reset
```

---

## 🎯 Raccourcis Productivité

```bash
# Installation complète
npm install && npm run db:push && npm run db:generate

# Reset & Development
npm run db:reset && npm run dev

# Build & Test en production
npm run build && npm run start

# Tout nettoyer et recommencer
rm -rf node_modules .next dev.db && npm install && npm run db:push
```

---

## 📋 Checklist Avant Déploiement

- [ ] `npm run db:reset` exécuté
- [ ] `npm run build` sans erreurs
- [ ] `.env.local` configuré correctement
- [ ] `JWT_SECRET` changé
- [ ] Base de données sauvegardée
- [ ] Tests manuels effectués
- [ ] Documentation lue
- [ ] Logs vérifiés

---

**WorkshopAI v1.0.0-beta**
