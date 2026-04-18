# Quickstart: Link Safety Verifier

## Overview
The Link Safety Verifier is a chat-based web application that analyzes URLs for safety, providing instant verdicts and explanations.

## Prerequisites
- Node.js 18+
- npm or yarn
- Git

## Local Development Setup

### 1. Clone and Install
```bash
git clone <repository-url>
cd linkguard
npm install
```

### 2. Environment Setup
Create `.env` file:
```
PORT=3000
NODE_ENV=development
# Add API keys for external services (WHOIS, Safe Browsing)
```

### 3. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
npm start
```

## Usage

1. Open the app in a web browser
2. Paste a suspicious URL in the chat input
3. Receive instant safety verdict with explanations
4. View analysis details (domain age, impersonation detection, etc.)

## Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

## API Usage

The app exposes a REST API for programmatic access:

```bash
curl -X POST http://localhost:3000/api/analyze-link \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

## Mobile Testing

- Use browser dev tools to simulate mobile devices
- Test on actual mobile browsers
- Ensure 320px minimum width support

## Troubleshooting

- **Slow responses**: Check internet connectivity for external API calls
- **Invalid URLs**: Ensure URLs include protocol (http/https)
- **API errors**: Verify external service API keys in .env