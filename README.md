# Fleet Manager 🚗📍

A modern, real-time fleet management application with GPS tracking, 3D models, and comprehensive vehicle & personnel monitoring.

## Features

- 🗺️ **Real-time GPS Tracking** - Track vehicles and personnel on an interactive map
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🚗 **Vehicle Management** - Monitor vehicle status, location, and maintenance schedules
- 👥 **Personnel Tracking** - Keep track of field staff and their locations
- 📞 **Contact Integration** - Quick access to phone numbers and communication
- 🎯 **Status Monitoring** - Real-time status updates (Active, Inactive, Maintenance)
- 📊 **Department Organization** - Organize units by departments and roles

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Mapbox GL JS, React Map GL
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Mapbox account and access token

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fleet-manager
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Mapbox access token to `.env.local`:
```
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Getting a Mapbox Token

1. Sign up at [Mapbox](https://account.mapbox.com/auth/signup/)
2. Go to your [Access Tokens page](https://account.mapbox.com/access-tokens/)
3. Create a new token or use the default public token
4. Copy the token to your `.env.local` file

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deployment

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                 # Next.js 13+ App Router
│   ├── globals.css     # Global styles with Tailwind
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   └── FleetMap.tsx   # Main map component
└── types/             # TypeScript type definitions
```

## Features Overview

### Fleet Map Component
- Interactive map powered by Mapbox
- Real-time unit markers with status colors
- Click-to-select functionality for detailed info
- Responsive design for all screen sizes

### Unit Management
- Support for both vehicles and personnel
- Status tracking (Active, Inactive, Maintenance)
- Department organization
- Contact information with click-to-call

### Data Structure
```typescript
interface FleetUnit {
  id: string
  name: string
  type: 'vehicle' | 'person'
  latitude: number
  longitude: number
  phone: string
  status: 'active' | 'inactive' | 'maintenance'
  lastUpdate: string
  model?: string
  department?: string
}
```

## Future Enhancements

- [ ] 3D model integration with Three.js
- [ ] Real-time WebSocket connections
- [ ] Historical tracking and routes
- [ ] Geofencing and alerts
- [ ] Driver behavior analytics
- [ ] Maintenance scheduling
- [ ] Mobile app with React Native

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` | Mapbox API token for map rendering | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue on GitHub.

---

Built with ❤️ for modern fleet management