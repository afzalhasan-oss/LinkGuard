# Feature Specification: Link Safety Verifier

**Feature Branch**: `001-link-safety-verifier`  
**Created**: April 18, 2026  
**Status**: Draft  
**Input**: User description: "Build a chat app where the user pastes a suspicious link and instantly gets a plain English safety verdict. The app checks if the link is Safe, Suspicious, or High Risk. It shows three to six short bullet points explaining why. It detects if the domain is pretending to be a well-known brand like PayPal or Amazon. It checks how old the domain is. It follows short links and shows where they really go. The chat should look clean and work on mobile."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Get Link Safety Verdict (Priority: P1)

As a user concerned about link safety, I want to paste a suspicious URL into the chat app so that I can instantly receive a plain English verdict (Safe, Suspicious, or High Risk) along with 3-6 short bullet points explaining the assessment.

**Why this priority**: This is the core functionality that delivers the primary value of protecting users from malicious links.

**Independent Test**: Can be fully tested by pasting a URL and verifying the verdict and explanation bullets are displayed.

**Acceptance Scenarios**:

1. **Given** a user pastes a valid URL, **When** the system analyzes it, **Then** it displays a verdict (Safe/Suspicious/High Risk) and 3-6 explanatory bullets.
2. **Given** a user pastes an invalid URL, **When** the system processes it, **Then** it shows an error message indicating the URL is invalid.

---

### User Story 2 - Detect Brand Impersonation (Priority: P2)

As a user, I want the app to detect if a domain is pretending to be a well-known brand like PayPal or Amazon, so that I can be alerted to potential phishing attempts.

**Why this priority**: Brand impersonation is a common phishing tactic, making this a critical safety feature.

**Independent Test**: Can be tested by submitting URLs with slight variations of known brand domains and verifying impersonation detection.

**Acceptance Scenarios**:

1. **Given** a URL with a domain similar to a known brand (e.g., paypa1.com), **When** analyzed, **Then** the verdict includes High Risk and bullets mention brand impersonation.

---

### User Story 3 - Check Domain Age (Priority: P2)

As a user, I want to know how old the domain is, so that I can assess if it's a new suspicious domain.

**Why this priority**: New domains are often used for scams, providing valuable context for the verdict.

**Independent Test**: Can be tested with known old and new domains to verify age reporting in explanations.

**Acceptance Scenarios**:

1. **Given** a URL from a recently registered domain, **When** analyzed, **Then** the bullets include domain age information.

---

### User Story 4 - Follow Short Links (Priority: P2)

As a user, I want short links to be followed and their real destination revealed, so that I can see where they actually lead.

**Why this priority**: Short links hide malicious destinations, so revealing them is essential for safety.

**Independent Test**: Can be tested by submitting shortened URLs and verifying the final destination is shown.

**Acceptance Scenarios**:

1. **Given** a shortened URL, **When** analyzed, **Then** the system follows redirects and shows the final URL in the explanation.

---

### User Story 5 - Mobile-Friendly Chat Interface (Priority: P3)

As a mobile user, I want a clean chat interface that works well on mobile devices, so that I can easily use the app on my phone.

**Why this priority**: Mobile usage is common for quick link checks, ensuring broad accessibility.

**Independent Test**: Can be tested on mobile devices for usability and responsiveness.

**Acceptance Scenarios**:

1. **Given** the app is accessed on a mobile device, **When** interacting with the chat, **Then** the interface is clean, responsive, and easy to use.

### Edge Cases

- What happens when the URL is malformed or not a valid link?
- How does the system handle very long URLs or URLs with special characters?
- What if the domain age check fails due to API issues?
- How are circular redirects or redirect loops handled?
- What if the final destination of a short link is also suspicious?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST accept URLs pasted by users in a chat interface
- **FR-002**: System MUST analyze submitted URLs and classify them as Safe, Suspicious, or High Risk
- **FR-003**: System MUST provide 3-6 short bullet points explaining the safety verdict in plain English
- **FR-004**: System MUST detect potential brand impersonation by comparing domains to well-known brands like PayPal or Amazon
- **FR-005**: System MUST check and report the age of the domain
- **FR-006**: System MUST follow shortened URLs and reveal their final destination
- **FR-007**: System MUST provide a clean chat-style interface that is mobile-friendly

### Key Entities *(include if feature involves data)*

- **URL**: Represents the link submitted by the user, including original and resolved versions
- **Verdict**: Contains the safety classification (Safe/Suspicious/High Risk) and associated explanation bullets
- **Domain Info**: Includes domain age, impersonation detection results, and other analysis data
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users receive a safety verdict within 5 seconds of submitting a URL
- **SC-002**: System achieves 95% accuracy in classifying known malicious URLs as Suspicious or High Risk
- **SC-003**: Interface loads and functions properly on mobile devices with screen sizes down to 320px width
- **SC-004**: 90% of users can understand and act on the verdict and explanations without additional help
- **SC-005**: System successfully follows and reveals destinations for 99% of shortened URLs

## Assumptions

- Users have internet connectivity to access the app and perform link analysis
- External APIs (such as WHOIS or domain age services) will be available for domain checks
- The app will use a database of known malicious domains and patterns for analysis
- Mobile support includes responsive web design for common mobile browsers
- Short link services (like bit.ly, tinyurl) will allow following redirects programmatically
