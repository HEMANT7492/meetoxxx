# 🔧 QUICK FIX: Google OAuth Login Error

## Your Current Status:
- ✅ Backend running on: http://localhost:3001
- ✅ Frontend running on: http://localhost:5173
- ❌ Google OAuth getting `origin_mismatch` error

## 🚀 IMMEDIATE FIX (5 minutes):

### Step 1: Go to Google Cloud Console
```
https://console.cloud.google.com/
```

### Step 2: Find Your Project & OAuth 2.0 Client
1. Make sure you're in the right project (top-left dropdown)
2. Go to: **APIs & Services** → **Credentials**
3. Under "OAuth 2.0 Client IDs", click on "Web application" (your Google Client ID)

### Step 3: Add Authorized Origin
1. Scroll to: **Authorized JavaScript origins**
2. Click: **+ Add URI**
3. Paste this exact URL:
   ```
   http://localhost:5173
   ```
4. Click: **Save**

### Step 4: Refresh & Test
1. Go back to your app: http://localhost:5173/login
2. Click "Sign in with Google"
3. Should work now! ✅

---

## If it still doesn't work:

### Debug Checklist:
- [ ] Closed and reopened the browser (cache issue)
- [ ] Waited 2-3 minutes after saving (Google propagation)
- [ ] Checked browser console (F12) for error messages
- [ ] Verified Google Client ID is correct: `273561677480-d8lhcihtqf409i72cj7jrj22rbprps08`
- [ ] Backend is running: http://localhost:3001
- [ ] Frontend is running: http://localhost:5173

### What to share if still broken:
1. Screenshot of your Google Cloud Console Credentials page
2. Browser console error messages (F12 → Console)
3. Full URL shown in browser address bar
