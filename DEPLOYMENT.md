# 🚀 Deployment Guide

## Quick Deployment to Vercel

### Step 1: Prepare Your Repository

1. **Initialize Git Repository** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Fleet management application"
```

2. **Push to GitHub**:
```bash
git remote add origin https://github.com/yourusername/fleet-manager.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/fleet-manager)

#### Option B: Manual Deploy
1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account
3. Click "New Project"
4. Import your fleet-manager repository
5. Vercel will automatically detect it's a Next.js project

### Step 3: Configure Environment Variables

In your Vercel dashboard:
1. Go to your project
2. Navigate to "Settings" → "Environment Variables"
3. Add the following variable:
   - **Name**: `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`
   - **Value**: Your Mapbox access token
   - **Environment**: Production (and Preview if needed)

### Step 4: Deploy

After adding environment variables, your project will automatically redeploy. Your application will be available at:
`https://your-project-name.vercel.app`

## Getting Mapbox Access Token

1. Sign up at [Mapbox](https://account.mapbox.com/auth/signup/)
2. Go to [Access Tokens](https://account.mapbox.com/access-tokens/)
3. Create a new token or use the default public token
4. Copy the token to use in your environment variables

## Local Development Setup

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/fleet-manager.git
cd fleet-manager
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
```bash
cp .env.example .env.local
```

4. **Add your Mapbox token** to `.env.local`:
```
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

5. **Run the development server**:
```bash
npm run dev
```

## Customization

### Adding Real-Time Features
To add real-time GPS tracking, you can integrate:
- **Socket.io** for real-time connections
- **WebSocket API** for live updates
- **Server-Sent Events** for push notifications

### 3D Model Integration
For 3D models on the map:
- Use **Three.js** for 3D rendering
- Integrate with **Mapbox GL JS Custom Layers**
- Add **glTF/GLB model loading**

### Database Integration
For persistent data storage:
- **PostgreSQL** with **Prisma ORM**
- **MongoDB** with **Mongoose**
- **Firebase Firestore** for real-time database

## Troubleshooting

### Common Issues

1. **Map not loading**: Check your Mapbox access token
2. **Build errors**: Ensure all dependencies are installed
3. **Environment variables**: Make sure they're properly set in Vercel

### Support

- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Vercel deployment docs](https://vercel.com/docs)
- For Mapbox issues, see [Mapbox GL JS docs](https://docs.mapbox.com/mapbox-gl-js/)