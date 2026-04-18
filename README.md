# LinkGuard - Link Safety Verifier

A clean, mobile-friendly chat application that instantly analyzes links for safety.

## Features

- ✅ **Instant Safety Verdict**: Safe, Suspicious, or High Risk classification
- 🎯 **Brand Impersonation Detection**: Identifies domains pretending to be PayPal, Amazon, etc.
- 📊 **Domain Age Analysis**: Shows how old the domain is
- 🔗 **Short Link Following**: Reveals where shortened URLs really lead
- 📱 **Mobile Friendly**: Works seamlessly on mobile devices (320px+)
- 💡 **Plain English Explanations**: 3-6 bullet points explaining the verdict

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Install all dependencies
npm install-all

# Or manually:
npm install
cd backend && npm install
cd ../frontend && npm install
```

### Running the Application

**Development Mode (both servers):**
```bash
npm run dev
```

**Or run separately:**
```bash
# Terminal 1: Backend API (port 3001)
npm run backend:dev

# Terminal 2: Frontend (port 3000)
npm run frontend:dev
```

**Production Build:**
```bash
npm run frontend:build
npm run backend:start
```

### Testing

```bash
# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend
```

## API Usage

### Analyze Link
**POST** `http://localhost:3001/api/analyze-link`

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "verdict": {
    "classification": "Safe",
    "explanationBullets": [
      "Domain is established (5 years old)",
      "Domain has good reputation",
      "No suspicious patterns detected"
    ],
    "confidenceScore": 85
  },
  "domainInfo": {
    "domain": "example.com",
    "ageDays": 1825,
    "isImpersonation": false,
    "reputationScore": 90
  },
  "resolvedUrl": "https://example.com"
}
```

## Project Structure

```
linkguard/
├── backend/           # Node.js/Express API
│   ├── src/
│   │   ├── models/    # Data models (URL, Verdict, DomainInfo)
│   │   ├── services/  # Business logic (LinkAnalyzer, BrandDetector)
│   │   └── api/       # Express routes and server
│   └── tests/         # Integration tests
├── frontend/          # React chat interface
│   ├── src/
│   │   ├── components/    # Chat, VerdictDisplay, Message
│   │   ├── services/      # API client
│   │   └── App.js
│   └── public/
├── specs/            # Design documents
└── package.json      # Root scripts
```

## Environment Variables

### Backend (.env)
```
PORT=3001
NODE_ENV=development
OPENAI_API_KEY=sk-proj-...
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:3001/api
```

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Rate Limiting

- **100 requests per minute** per IP
- **1000 requests per day** per IP

## Architecture

### Backend
- Express.js server with CORS, Helmet security
- Modular service architecture
- In-memory link analysis (no persistence)
- Rate limiting middleware

### Frontend
- React 18 with React DOM
- Responsive CSS Grid/Flexbox
- API client for backend communication
- Axios for HTTP requests

## Design Decisions

1. **In-Memory Processing**: Links are analyzed but not stored to protect user privacy
2. **Fuzzy Matching**: Levenshtein distance for brand impersonation detection
3. **Mock WHOIS**: Falls back to mock domain age when no API key configured
4. **axios**: Used for HTTP requests with built-in redirect handling
5. **Responsive Design**: Mobile-first approach for accessibility

## Known Limitations

- External WHOIS/Safe Browsing APIs not configured (demo mode)
- No user accounts or history persistence
- Short link following limited to 5 redirects max
- No caching layer

## Deployment

The app can be deployed to any server supporting Node.js and static file hosting:
- Backend: Heroku, Railway, AWS, DigitalOcean
- Frontend: Netlify, Vercel, AWS S3

## License

ISC