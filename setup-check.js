#!/usr/bin/env node

/**
 * WorkshopAI - Installation Checker & Setup
 * Vérifie et installe les dépendances nécessaires
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("🔍 WorkshopAI - Vérification des dépendances...\n");

const requiredPackages = [
  "bcryptjs",
  "@types/bcryptjs",
  "jose",
  "@prisma/client",
  "prisma",
  "next",
  "react",
  "react-dom",
  "tailwindcss",
];

const packageJsonPath = path.join(__dirname, "package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
const dependencies = {
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
};

const missingPackages = requiredPackages.filter((pkg) => !dependencies[pkg]);

if (missingPackages.length > 0) {
  console.log(`⚠️  Packages manquants détectés: ${missingPackages.join(", ")}\n`);
  console.log("📦 Installation en cours...\n");

  try {
    execSync(`npm install ${missingPackages.join(" ")}`, {
      stdio: "inherit",
    });
    console.log("\n✅ Installation complétée!\n");
  } catch (error) {
    console.error(
      "\n❌ Erreur lors de l'installation:",
      error.message
    );
    process.exit(1);
  }
} else {
  console.log("✅ Toutes les dépendances sont installées!\n");
}

// Check database setup
console.log("🗄️  Vérification de la base de données...\n");

const envPath = path.join(__dirname, ".env.local");
if (!fs.existsSync(envPath)) {
  console.log("⚠️  .env.local non trouvé. Création...\n");
  const envContent = `DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
`;
  fs.writeFileSync(envPath, envContent);
  console.log("✅ .env.local créé!\n");
}

console.log("📝 Prochaines étapes:");
console.log("1. npm run db:push      - Synchroniser la BD");
console.log("2. npm run db:generate  - Générer le client Prisma");
console.log("3. npm run dev          - Démarrer le serveur\n");

console.log(
  "🌐 L'application sera disponible à: http://localhost:3000\n"
);

console.log("📝 Comptes de test:");
console.log("  Admin: admin@test.com / password123");
console.log("  Trainer: trainer@test.com / password123");
console.log("  Student: student1@test.com / password123\n");

console.log("✨ Setup terminé! Bon développement! 🚀\n");
