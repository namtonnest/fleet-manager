# Fleet Manager - Custom Instructions

This is a Next.js 15 fleet management application with real-time GPS tracking capabilities, designed for Vercel deployment and GitHub integration.

## Project Overview

- **Type**: Next.js application with TypeScript and Tailwind CSS
- **Purpose**: Fleet management with GPS tracking, 3D models, vehicle & HR management
- **Deployment**: Optimized for Vercel with GitHub integration
- **Features**: Real-time location tracking, contact management, status monitoring

## Development Guidelines

- Use TypeScript for all new files
- Follow Next.js 15 App Router conventions
- Use Tailwind CSS for styling
- Implement responsive design patterns
- Maintain type safety throughout

## Key Components

- `FleetMap.tsx`: Main map interface with Mapbox integration
- App Router structure in `src/app/`
- Environment variables for Mapbox token configuration

## Deployment

- Configured for Vercel deployment
- GitHub Actions workflow for CI/CD
- Environment variables setup for production

## Next Steps

- Add real-time WebSocket connections
- Implement 3D model integration
- Add historical tracking features