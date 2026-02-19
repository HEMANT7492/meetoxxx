# ✅ FIX GOOGLE OAUTH - REAL LOGIN (NOT DEMO)

## Problem
You're getting: `Error 400: origin_mismatch`

This means **http://localhost:5173** is NOT registered in Google Cloud Console.

---

## SOLUTION (Follow Exactly):

### Step 1️⃣: Open Google Cloud Console
```
https://console.cloud.google.com/
```

### Step 2️⃣: Find Your Project
- In the **top-left dropdown**, select your project
- Look for a project named "meetoxx" or your project name

### Step 3️⃣: Go to OAuth 2.0 Settings
1. Click **hamburger menu** (☰) on top-left
2. Go to **APIs & Services**
3. Click **Credentials**
4. Under "OAuth 2.0 Client IDs", you should see:
   - **Web application**
   - Client ID: `273561677480-d8lhcihtqf409i72cj7jrj22rbprps08`
5. **Click on it**

### Step 4️⃣: Add Your Local URL as Authorized Origin
On the OAuth Client page, find: **Authorized JavaScript origins**

Click: **+ ADD URI**

Paste this:
```
http://localhost:5173
```

Also add these (for safety):
```
http://127.0.0.1:5173
http://localhost:3000
```

### Step 5️⃣: SAVE
Click the **SAVE** button at the bottom

### Step 6️⃣: Refresh & Test
1. Go to: http://localhost:5173/login
2. Click **"Sign in with Google"**
3. Should work now! ✅

---

## If Still Not Working:

### Clear Browser Cache
```powershell
# Close the browser completely
Get-Process -Name chrome -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name firefox -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name msedge -ErrorAction SilentlyContinue | Stop-Process -Force

# Wait 2 seconds
Start-Sleep -Seconds 2

# Reopen browser and go to http://localhost:5173/login
```

### Wait 5 Minutes
Google Cloud changes can take a few minutes to propagate. Wait 5 minutes, then try again.

### Check Current Origin
On the login page error, it shows you the exact origin. Make sure that EXACT string is in Google Cloud Console.

---

## Backend OAuth Configuration

Your backend is already configured:
```
GOOGLE_CLIENT_ID=273561677480-d8lhcihtqf409i72cj7jrj22rbprps08.apps.googleusercontent.com
GOOGLE_REDIRECT_URI=http://localhost:3001/oauth2callback
```

This is correct. You just need to add the **FRONTEND** origin to Google Cloud Console.

---

## Screenshots Reference

### In Google Cloud Console, you should see:

**Authorized JavaScript origins:**
```
http://localhost:5173
http://localhost:3000
http://127.0.0.1:5173
```

**Authorized redirect URIs:**
```
http://localhost:3001/oauth2callback
```

---

## Summary

| Component | URL | Status |
|-----------|-----|--------|
| Frontend | http://localhost:5173 | ❌ NOT registered - ADD THIS |
| Backend | http://localhost:3001 | ✅ Already configured |
| Google OAuth | ✅ Already set up | Need to add frontend origin |

**NEXT STEP:** Go to Google Cloud Console and add `http://localhost:5173` as an authorized origin!
