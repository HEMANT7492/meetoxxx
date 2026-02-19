# Google OAuth Setup Guide

## Error: origin_mismatch

This happens when your app's origin (URL) is not registered in Google Cloud Console.

### Quick Fix Steps:

1. **Check your current origin** - Open browser DevTools Console when you see the error. Look for:
   ```
   📍 Current origin: http://localhost:5173
   ```

2. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/
   - Select your project
   - Go to: **APIs & Services** → **Credentials**

3. **Edit OAuth 2.0 Client:**
   - Click on your Client ID (Web application)
   - Find: **Authorized JavaScript origins**
   - Click: **Add URI**
   - Paste your origin from Step 1, e.g:
     ```
     http://localhost:5173
     ```
   - Click **Save**

4. **Restart Frontend:**
   ```powershell
   cd c:\Users\rider\Desktop\meetooxxx\meetoxx
   npm run dev
   ```

5. **Test Login** - Should work now!

### For Production:

Add your production domain as an authorized origin:
```
https://yourdomain.com
https://www.yourdomain.com
```

### Debug:
- Open Browser DevTools Console
- Look for the "📍 Current origin:" message
- Make sure this exact origin is in Google Cloud Console
