# Link Analysis API Contract

## Overview
The Link Analysis API provides endpoints for checking the safety of URLs. It accepts URL submissions and returns safety verdicts with detailed explanations.

## Base URL
`https://api.linkguard.example.com/v1`

## Authentication
None required (public API for link checking).

## Endpoints

### POST /analyze-link
Analyze a URL for safety and return a verdict.

**Request Body**:
```json
{
  "url": "string"
}
```

**Response (200 OK)**:
```json
{
  "verdict": {
    "classification": "Safe" | "Suspicious" | "High Risk",
    "explanationBullets": ["string"],
    "confidenceScore": 85
  },
  "domainInfo": {
    "domain": "example.com",
    "ageDays": 365,
    "isImpersonation": false,
    "impersonatedBrand": null,
    "reputationScore": 90
  },
  "resolvedUrl": "https://example.com/page"
}
```

**Error Responses**:
- 400 Bad Request: Invalid URL format
- 429 Too Many Requests: Rate limit exceeded
- 500 Internal Server Error: Analysis failed

## Data Types

### Verdict
- `classification`: Enum (Safe/Suspicious/High Risk)
- `explanationBullets`: Array of 3-6 strings (10-200 chars each)
- `confidenceScore`: Number 0-100

### DomainInfo
- `domain`: String (valid domain)
- `ageDays`: Number >= 0 or null
- `isImpersonation`: Boolean
- `impersonatedBrand`: String or null
- `reputationScore`: Number 0-100 or null

## Rate Limits
- 100 requests per minute per IP
- 1000 requests per day per IP

## Versioning
API version in URL path. Breaking changes increment major version.