# AI Chat Troubleshooting Guide

## ✅ Backend Proxy Setup (RECOMMENDED)

The AI chat now uses a **secure backend proxy** instead of exposing the API key in the frontend!

### How It Works:
1. Frontend sends message to `/api/ai/chat/` endpoint
2. Django backend handles the Gemini API call securely
3. API key is hidden from browser (secure!)
4. Response is sent back to frontend

### To Use:
1. Start the Django server: `python manage.py runserver 192.168.0.14:8000`
2. Open the app and use the AI chat
3. Messages go through your backend - much safer!

## 🔧 If AI Chat Still Doesn't Work

### Check 1: Backend Running?
```bash
# Terminal should show:
# Starting development server at http://192.168.0.14:8000/
```

### Check 2: API Endpoint Working?
Open browser and visit: `http://192.168.0.14:8000/api/ai/chat/`
- Should show a 405 error (POST only) - that's OK!
- If 404: URL not registered properly

### Check 3: Gemini API Key Valid?
The key in `backend/ai_views.py` might be expired.

Get a new one:
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the new key
5. Replace in `backend/ai_views.py` line 6:
```python
GEMINI_API_KEY = 'YOUR_NEW_KEY_HERE'
```

### Check 4: Browser Console Errors?
1. Press F12 to open DevTools
2. Go to Console tab
3. Send a message in AI chat
4. Look for error messages (red text)
5. Share the error for debugging

## 📋 Files Modified

- `backend/ai_views.py` - New backend proxy
- `backend/chuom/urls.py` - Added `/api/ai/chat/` endpoint
- `frontend/ai-chat.js` - Frontend uses backend proxy
- `frontend/client-homepage.html` - Loads ai-chat.js

## 🚀 Testing

Visit: `http://192.168.0.14:8000/test-ai.html` for diagnostics

## 🔐 Security Benefits

✅ API key hidden from browser  
✅ No CORS issues  
✅ Can add rate limiting on backend  
✅ Can log conversations  
✅ Can add authentication  
