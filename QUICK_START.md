# ⚡ DÉMARRAGE RAPIDE - WorkshopAI

## 1️⃣ Installation (2 minutes)

```bash
cd c:\Users\Hanae\projectsai

# Installer les dépendances
npm install

# Ajouter bcryptjs si manquant
npm install bcryptjs @types/bcryptjs
```

## 2️⃣ Configuration BD (1 minute)

```bash
# Set your MongoDB connection string (default used by project is mongodb://localhost:27017/school-management)
export MONGODB_URI="mongodb://localhost:27017/school-management"

# Seed local MongoDB (creates demo users/courses)
npm run db:seed
```

## 3️⃣ Démarrer l'app (1 minute)

```bash
npm run dev
```

**✅ Accès**: http://localhost:3000/auth/login

---

## 👤 Comptes de Test

### Admin Dashboard

- **Email**: admin@test.com
- **Password**: password123
- **Rôle**: ADMIN

### Trainer Dashboard

- **Email**: trainer@test.com
- **Password**: password123
- **Rôle**: TRAINER

### Student Dashboard

- **Email**: student1@test.com
- **Password**: password123
- **Rôle**: STUDENT

---

## 🎯 Fonctionnalités à Tester

### Pour l'Admin

1. ✅ Login avec admin@test.com
2. ✅ Voir les statistiques système
3. ✅ Uploader un emploi du temps
4. ✅ Gérer les utilisateurs
5. ✅ Discuter avec le chatbot

### Pour le Formateur

1. ✅ Login avec trainer@test.com
2. ✅ Voir l'emploi du temps
3. ✅ Consulter la liste des élèves
4. ✅ Voir les assiduités
5. ✅ Discuter avec le chatbot

### Pour l'Étudiant

1. ✅ Login avec student1@test.com
2. ✅ **Tester la reconnaissance faciale** (démarrer la caméra)
3. ✅ Voir l'emploi du temps
4. ✅ Consulter les notifications
5. ✅ Discuter avec le chatbot

---

## 🎥 Reconnaissance Faciale (DÉMO)

1. Allez au dashboard étudiant
2. Cliquez "Facial Recognition" → "Start Camera"
3. Le système simule la détection du visage
4. Cliquez "Capture" pour enregistrer la présence
5. ✅ Vous devriez voir une confirmation

---

## 📖 Documentation Complète

- **IMPLEMENTATION_GUIDE.md** - Guide technique détaillé
- **PROJECT_README.md** - README complet
- **DELIVERY_SUMMARY.md** - Résumé de ce qui a été livré

---

## 🐛 Troubleshooting

### Erreur: "Can't find module 'bcryptjs'"

```bash
npm install bcryptjs @types/bcryptjs --save-dev
```

### Erreur: "Database connection failed"

```bash
# Ensure MONGODB_URI is set and MongoDB is running
echo $MONGODB_URI
# Or run the seed script to create demo data
npm run db:seed
```

### Port 3000 déjà utilisé

```bash
npm run dev -- -p 3001
```

### Réinitialiser la BD

For MongoDB, drop and reseed the database or use your MongoDB tools (e.g., `mongosh`).

```bash
# Example: drop database and reseed
# mongosh "$MONGODB_URI" --eval "db.dropDatabase()"
npm run db:seed
```

---

## ✨ Architecture Rapide

```
Frontend (Next.js/React)
       ↓
API Routes (Next.js)
       ↓
Mongoose models
       ↓
MongoDB
```

## 🔐 Sécurité

- ✅ JWT Tokens (30 jours)
- ✅ Password Hashing (bcryptjs)
- ✅ HttpOnly Cookies
- ✅ Route Protection
- ✅ Role-Based Access

---

## 📊 Stats du Projet

| Métrique        | Valeur          |
| --------------- | --------------- |
| API Endpoints   | 15+             |
| Pages Next.js   | 12+             |
| Mongoose Models | 10              |
| Fichiers créés  | 30+             |
| Lignes de code  | 5000+           |
| Langues         | TypeScript, SQL |

---

## 🚀 Prochaines Étapes (Optionnels)

### Ajouter OpenAI pour chatbot avancé

```bash
npm install openai
# Ajouter OPENAI_API_KEY à .env.local
```

### Ajouter reconnaissance faciale réelle

```bash
npm install face-api.js
# ou AWS Rekognition SDK
```

### Déployer sur Vercel

```bash
vercel
```

---

## 💡 Tips

1. **Hot Reload**: Les changements sont appliqués automatiquement
2. **Database**: SQLite en dev, PostgreSQL recommandé en prod
3. **Cookies**: Vérifier les cookies du navigateur (DevTools)
4. **Console**: Vérifier la console du navigateur pour les erreurs

---

## 📞 Besoin d'aide?

1. Vérifier la console du navigateur (F12)
2. Vérifier les logs du serveur
3. Consulter la documentation (fichiers .md)
   - `DEV_PAGES.md` - Development-only pages and testing tools
   - `COMMANDS_REFERENCE.md` - Common commands and scripts
   - `IMPLEMENTATION_GUIDE.md` - Architecture and implementation details
4. Réinitialiser la BD: `npm run db:reset`

---

**Bon développement! 🎓**

**WorkshopAI v1.0.0-beta**
