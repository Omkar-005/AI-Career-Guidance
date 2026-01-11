# 🚀 Setup Guide - AI Career Guidance Platform

## Prerequisites

- Node.js 18+ and npm/yarn installed
- Firebase account (free tier works)
- OpenAI API key OR Google Gemini API key

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication**:
   - Go to Authentication > Sign-in method
   - Enable **Email/Password**
   - Enable **Google** sign-in
4. Create a **Firestore Database**:
   - Go to Firestore Database
   - Create database in **production mode** (you can change rules later)
   - Choose a location
5. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll to "Your apps"
   - Click on Web icon (`</>`)
   - Copy the Firebase configuration

6. Update `src/config/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   }
   ```

7. Update Firestore Security Rules (for development):
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```

## Step 3: AI API Setup

### Option 1: OpenAI (Recommended)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy the key

### Option 2: Google Gemini (Alternative)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key

## Step 4: Environment Variables

1. Create `.env.local` file in the root directory:
   ```bash
   # For OpenAI
   VITE_OPENAI_API_KEY=sk-your-openai-key-here

   # OR for Gemini
   VITE_GEMINI_API_KEY=your-gemini-key-here
   ```

   **Note:** You can use both, but OpenAI will be preferred if both are set.

## Step 5: Run the Application

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Step 6: Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## ✅ Verification Checklist

- [ ] Firebase Authentication enabled (Email/Password + Google)
- [ ] Firestore Database created
- [ ] Firebase config updated in `src/config/firebase.js`
- [ ] API key added to `.env.local`
- [ ] App runs without errors
- [ ] Can sign up/login
- [ ] AI chatbot responds (test with a simple question)
- [ ] Career quiz works and generates results

## 🐛 Troubleshooting

### "No AI API key configured"
- Check your `.env.local` file exists
- Verify the variable name is correct (starts with `VITE_`)
- Restart the dev server after adding env variables

### Firebase Auth Errors
- Verify Firebase config is correct
- Check that Email/Password and Google sign-in are enabled
- Ensure Firestore is created

### AI API Errors
- Verify API key is valid
- Check API quota/billing for OpenAI
- For Gemini, ensure the API is enabled

## 🎉 You're Ready!

The platform is now fully functional with:
- ✅ Real Firebase Authentication
- ✅ Real AI API integration
- ✅ All features working
- ✅ Production-ready code

---

**Built for Frontend Hackathon** 🏆

