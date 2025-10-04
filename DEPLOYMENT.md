# Deployment Guide - Meteor Madness

## Quick Start

### Local Development

1. **Install Dependencies**
```bash
npm install
```

2. **Set Up Environment Variables**
```bash
# The .env.local file is already configured with NASA's DEMO_KEY
# For production, get your own free API key at https://api.nasa.gov/
```

3. **Run Development Server**
```bash
npm run dev
```

4. **Access the Application**
- Main site: http://localhost:9002
- Meteor Madness Dashboard: http://localhost:9002/meteor-madness

### Production Build

```bash
npm run build
npm start
```

## Deployment Options

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Add Meteor Madness dashboard"
git push origin main
```

2. **Deploy to Vercel**
- Visit https://vercel.com
- Import your GitHub repository
- Add environment variable: `NEXT_PUBLIC_NASA_API_KEY`
- Deploy

### Netlify

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. **Environment Variables**: 
   - `NEXT_PUBLIC_NASA_API_KEY`

### Docker

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t meteor-madness .
docker run -p 3000:3000 -e NEXT_PUBLIC_NASA_API_KEY=your_key meteor-madness
```

## Environment Variables

### Required

- `NEXT_PUBLIC_NASA_API_KEY`: Your NASA API key (default: DEMO_KEY)

### Optional

Add these to `.env.local` for extended features:

```bash
# Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Monitoring
SENTRY_DSN=your_sentry_dsn

# Additional APIs (future enhancements)
ESA_API_KEY=your_esa_api_key
SPACEX_API_KEY=your_spacex_api_key
```

## Performance Optimization

### Image Optimization

Images are automatically optimized by Next.js. For custom images, use:

```tsx
import Image from 'next/image';

<Image 
  src="/path/to/image.jpg" 
  width={800} 
  height={600} 
  alt="Description"
/>
```

### Code Splitting

Next.js automatically code-splits by route. For additional optimization:

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false, // Disable SSR if needed
});
```

### Caching Strategy

The NASA API data is cached using React's built-in state management. For production:

1. Implement Redis caching for API responses
2. Use SWR or React Query for data fetching
3. Set appropriate cache headers

## Monitoring

### Health Check Endpoint

Create `src/app/api/health/route.ts`:

```typescript
export async function GET() {
  return Response.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
}
```

### Error Tracking

Install Sentry:

```bash
npm install @sentry/nextjs
```

Configure in `next.config.ts`:

```typescript
const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withSentryConfig({
  // Your existing config
}, {
  // Sentry options
});
```

## Security

### API Key Protection

- ✅ Use environment variables
- ✅ Never commit API keys
- ✅ Use `.env.local` for local development
- ✅ Set keys in deployment platform

### CORS Configuration

NASA APIs are open, but for custom APIs add CORS:

```typescript
// src/middleware.ts
export function middleware(request: Request) {
  const response = NextResponse.next();
  response.headers.set('Access-Control-Allow-Origin', '*');
  return response;
}
```

## Scaling

### CDN Configuration

1. **Vercel**: Automatic global CDN
2. **Cloudflare**: Add as proxy
3. **AWS CloudFront**: Configure with S3

### Database Integration

For storing user data or alerts:

```bash
npm install prisma @prisma/client
```

Initialize Prisma:

```bash
npx prisma init
```

### Real-time Updates

For live data streaming:

```bash
npm install socket.io socket.io-client
```

## Testing

### Unit Tests

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

Run tests:
```bash
npm test
```

### E2E Tests

```bash
npm install --save-dev @playwright/test
```

Run E2E tests:
```bash
npx playwright test
```

## Troubleshooting

### Common Issues

1. **NASA API Rate Limit**
   - Solution: Get your own API key (1000 requests/hour)
   - Implement request caching

2. **Build Errors**
   - Clear `.next` folder: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

3. **Three.js Performance**
   - Reduce particle count in globe visualization
   - Implement LOD (Level of Detail)
   - Use requestAnimationFrame throttling

4. **Memory Leaks**
   - Ensure proper cleanup in useEffect
   - Dispose Three.js geometries and materials
   - Remove event listeners

## Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for security issues
npm audit

# Fix security issues
npm audit fix
```

### Monitoring Checklist

- [ ] Check NASA API status
- [ ] Monitor error rates
- [ ] Review performance metrics
- [ ] Update dependency versions
- [ ] Test critical user flows

## Support

For issues or questions:
1. Check the [README_METEOR_MADNESS.md](README_METEOR_MADNESS.md)
2. Review NASA API documentation: https://api.nasa.gov/
3. Open an issue on GitHub

---

**Last Updated**: 2024-10-04
