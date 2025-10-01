# Firebase Deployment Guide for SchoolSync

This guide provides step-by-step instructions for setting up Firebase CLI and deploying your SchoolSync Vue 3 + Vite project to Firebase Hosting with multi-environment support.

## Prerequisites

- Node.js 18+ installed
- SchoolSync project cloned locally
- Firebase account

## Step 1: Install Firebase CLI and Setup

Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

Login to Firebase:
```bash
firebase login
```

## Step 2: Create Firebase Project and Web App

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" and follow the setup wizard
3. Once created, click "Add app" → Web (</>) icon
4. Register your app with a name like "SchoolSync-Web"
5. Copy the Firebase config object for later use

## Step 3: Initialize Firebase in Your Project

Navigate to your SchoolSync project directory and run:
```bash
firebase init
```

Select these options:
- **Hosting**: Configure files for Firebase Hosting
- **Firestore**: (if using Firestore database)
- **Functions**: (if using Cloud Functions)

For hosting configuration:
- **Public directory**: `dist` (Vite's build output)
- **Single-page app**: Yes
- **Automatic builds with GitHub**: No (for now)

## Step 4: Create Firebase Configuration Files

### firebase.json
Create in project root:
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}
```

### .firebaserc
Create in project root:
```json
{
  "projects": {
    "default": "your-firebase-project-id",
    "staging": "your-staging-project-id",
    "production": "your-production-project-id"
  }
}
```

## Step 5: Update Package.json Scripts

Add these deployment scripts to your existing package.json:

```json
{
  "scripts": {
    "fire:staging": "firebase use staging && npm run build-only && firebase deploy --only hosting",
    "fire:prod": "firebase use production && npm run build-only && firebase deploy --only hosting",
    "firebase:init": "firebase init",
    "firebase:serve": "npm run build-only && firebase serve"
  }
}
```

## Step 6: Environment Configuration

### .env.local
Create for local development:
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456789
```

### .env.staging
Create for staging environment:
```env
# Staging Environment
VITE_FIREBASE_API_KEY=staging-api-key
VITE_FIREBASE_AUTH_DOMAIN=staging-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=staging-project-id
VITE_FIREBASE_STORAGE_BUCKET=staging-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:staging123456789
```

### .env.production
Create for production environment:
```env
# Production Environment
VITE_FIREBASE_API_KEY=prod-api-key
VITE_FIREBASE_AUTH_DOMAIN=prod-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=prod-project-id
VITE_FIREBASE_STORAGE_BUCKET=prod-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:prod123456789
```

## Step 7: Firebase Configuration in Your App

### src/firebase.ts
Update your existing Firebase configuration to use environment variables:

```typescript
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app
```

## Step 8: Deployment Commands

Deploy using these commands:

```bash
# Deploy to default project (existing command)
npm run fire

# Deploy to specific environment
npm run fire:staging
npm run fire:prod

# Or manually switch projects
firebase use staging
firebase deploy --only hosting

firebase use production
firebase deploy --only hosting

# Serve locally for testing
npm run firebase:serve
```

## Step 9: GitHub Actions (Optional)

### .github/workflows/deploy.yml
Create for automated deployments:
```yaml
name: Deploy to Firebase

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build-only
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.FIREBASE_AUTH_DOMAIN }}
          VITE_FIREBASE_PROJECT_ID: ${{ secrets.FIREBASE_PROJECT_ID }}
          VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.FIREBASE_STORAGE_BUCKET }}
          VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.FIREBASE_MESSAGING_SENDER_ID }}
          VITE_FIREBASE_APP_ID: ${{ secrets.FIREBASE_APP_ID }}
          
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          projectId: your-project-id
```

## Security Best Practices

### .gitignore
Ensure these files are ignored:
```gitignore
# Environment files
.env.local
.env.staging
.env.production
.env

# Firebase
.firebase/
firebase-debug.log
firestore-debug.log
ui-debug.log
```

## Multi-Environment Benefits for SchoolSync

1. **SaaS-Ready**: Deploy separate instances for different schools
2. **Testing**: Staging environment for safe testing
3. **Custom Domains**: Firebase Hosting supports custom domains for white-label deployments
4. **Global CDN**: Automatic content delivery optimization
5. **Preview Channels**: Test deployments before going live
6. **Rollback**: Easy rollback to previous versions

## Troubleshooting

### Common Issues

1. **Build Errors**: Ensure all environment variables are set
2. **Authentication**: Re-run `firebase login` if deployment fails
3. **Project Selection**: Use `firebase use <project-id>` to switch projects
4. **Cache Issues**: Clear browser cache after deployment

### Useful Commands

```bash
# Check current project
firebase projects:list

# Check current project selection
firebase use

# View deployment history
firebase hosting:sites:list

# Preview before deployment
firebase serve

# Deploy with debug info
firebase deploy --debug
```

## Next Steps

1. Set up your Firebase projects (development, staging, production)
2. Configure environment variables
3. Test deployment to staging first
4. Set up custom domains if needed
5. Configure GitHub Actions for automated deployments
6. Set up monitoring and analytics

This setup provides a robust foundation for deploying SchoolSync as a commercial SaaS platform with proper environment separation and deployment automation.