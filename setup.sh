#!/bin/bash

echo "🚀 WorkshopAI - Setup & Start Guide"
echo "===================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚙️  Creating .env.local..."
    cat > .env.local << EOF
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
EOF
    echo "✅ .env.local created"
    echo ""
fi

echo "🗄️  Setting up database..."
npm run db:push

echo ""
echo "🌱 Seeding database with test data..."
npm run prisma db seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Test Accounts:"
echo "  Admin: admin@test.com / password123"
echo "  Trainer: trainer@test.com / password123"
echo "  Student: student1@test.com / password123"
echo ""
echo "🚀 Starting development server..."
npm run dev
