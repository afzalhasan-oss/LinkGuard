# Data Model: Link Safety Verifier

## Entities

### URL
Represents a link submitted by the user for analysis.

**Fields**:
- `original_url` (string, required): The URL as pasted by the user
- `resolved_url` (string, optional): The final URL after following redirects
- `is_short` (boolean, default false): Whether the URL is a shortened link
- `submitted_at` (timestamp, auto): When the URL was submitted

**Validation Rules**:
- `original_url` must be a valid URL format (protocol + domain)
- `resolved_url` must be a valid URL if present
- URLs must not exceed 2048 characters

**Relationships**:
- 1:1 with Verdict
- 1:1 with Domain Info

### Verdict
Contains the safety assessment and explanations.

**Fields**:
- `classification` (enum: Safe/Suspicious/High Risk, required): The safety level
- `explanation_bullets` (array of strings, required): 3-6 bullet points explaining the verdict
- `confidence_score` (number 0-100, optional): AI confidence in the assessment

**Validation Rules**:
- `explanation_bullets` must contain 3-6 items
- Each bullet must be 10-200 characters
- `confidence_score` must be 0-100 if present

**Relationships**:
- 1:1 with URL

### Domain Info
Analysis data about the domain.

**Fields**:
- `domain` (string, required): The extracted domain name
- `age_days` (number, optional): Days since domain registration
- `is_impersonation` (boolean, default false): Whether it impersonates a known brand
- `impersonated_brand` (string, optional): The brand being impersonated (e.g., "PayPal")
- `reputation_score` (number 0-100, optional): Domain reputation score

**Validation Rules**:
- `domain` must be a valid domain format
- `age_days` must be >= 0 if present
- `impersonated_brand` required if `is_impersonation` is true

**Relationships**:
- 1:1 with URL

## Entity Relationships Diagram

```
URL (1) ---- (1) Verdict
  |
  +---- (1) Domain Info
```

## Data Flow

1. User submits URL → Create URL entity
2. Analyze URL → Create/Update Domain Info
3. Generate verdict → Create Verdict entity
4. Return verdict to user (no persistence)