#!/bin/bash
# Startup script for Meetoxx Application

echo "🚀 Starting Meetoxx Application..."
echo ""

# Backend
echo "📦 Starting Backend Server (Port 3001)..."
cd backend
npm install --silent
npm run dev &
BACKEND_PID=$!

sleep 3

# Frontend  
echo "⚛️  Starting Frontend Server (Port 5173)..."
cd ../meetoxx
npm install --silent
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Servers are starting..."
echo "📱 Frontend: http://localhost:5173"
echo "🔌 Backend: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers"

wait
