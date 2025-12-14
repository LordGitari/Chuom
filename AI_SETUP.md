# AI Chat Backend Proxy Setup

## What Changed?

Instead of calling the Gemini API directly from the browser (exposing the API key), we now use a **Django backend proxy**. This is more secure and reliable.

## Quick Start

### 1. Restart Django Server
```bash
cd backend
python manage.py runserver 192.168.0.14:8000
```

### 2. Test the AI Chat
- Open: http://192.168.0.14:8000
- Click the chat icon (bottom right)
- Send a message

### 3. If It Works ✅
You're done! The AI chat now uses the secure backend proxy.

### 4. If It Doesn't Work ❌

**Check the API Key:**

The API key in `backend/ai_views.py` might be expired or have reached its quota.

Get a new one:
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the new key
5. Open `backend/ai_views.py`
6. Find line 6: `GEMINI_API_KEY = 'AIzaSyBJcq454wmSTbEHiG1ZKxpTySadUUQSFYs'`
7. Replace with your new key
8. Restart Django server

## Architecture

```
Frontend (client-homepage.html)
    ↓
    ↓ POST /api/ai/chat/ (message)
    ↓
Backend (ai_views.py)
    ↓
    ↓ POST to Gemini API (with API key)
    ↓
Gemini API
    ↓
    ↓ Response
    ↓
Backend (ai_views.py)
    ↓
    ↓ JSON response
    ↓
Frontend (displays message)
```

## Files

- `backend/ai_views.py` - Backend proxy handler
- `backend/chuom/urls.py` - URL routing
- `frontend/ai-chat.js` - Frontend chat logic
- `frontend/client-homepage.html` - Main page with chat widget

## Benefits

✅ API key is hidden (secure)  
✅ No CORS issues  
✅ Can add authentication later  
✅ Can add rate limiting  
✅ Can log conversations  

## Troubleshooting

**Q: Chat says "Connection error"**  
A: Check if Django server is running. Look at terminal for errors.

**Q: Chat says "Sorry, I encountered an error"**  
A: API key might be invalid. Get a new one from Google AI Studio.

**Q: Nothing happens when I send a message**  
A: Open browser DevTools (F12) → Console tab. Look for error messages.

## Support

If you need help:
1. Check browser console (F12)
2. Check Django terminal for errors
3. Verify API key is valid
4. Restart Django server
