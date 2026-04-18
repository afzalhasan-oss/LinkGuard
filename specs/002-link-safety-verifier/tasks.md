---

description: "Task list template for feature implementation"
---

# Tasks: Link Safety Verifier

**Input**: Design documents from `/specs/002-link-safety-verifier/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan
- [X] T002 [P] Set up Node.js backend project with Express.js in backend/
- [X] T003 [P] Set up React frontend project in frontend/
- [X] T004 [P] Configure build scripts and development environment
- [X] T005 [P] Set up Jest testing framework for both frontend and backend
- [X] T006 [P] Configure environment variables for API keys (WHOIS, Safe Browsing)
- [X] T007 [P] Install required dependencies (axios, follow-redirects, fuzzy matching library)

## Phase 2: Foundational (Backend API & Models)

**Purpose**: Core backend infrastructure and data models

- [X] T008 Create URL model in backend/src/models/url.js
- [X] T009 Create Verdict model in backend/src/models/verdict.js
- [X] T010 Create DomainInfo model in backend/src/models/domainInfo.js
- [X] T011 Implement domain age checking service in backend/src/services/domainChecker.js
- [X] T012 Implement brand impersonation detection service in backend/src/services/brandDetector.js
- [X] T013 Set up Express.js server and basic middleware in backend/src/api/server.js
- [X] T014 Create API route for link analysis in backend/src/api/routes/analyze.js

## Phase 3: User Story 1 - Get Link Safety Verdict

**Story Goal**: Users can paste URLs and receive instant safety verdicts with explanations
**Independent Test Criteria**: Can submit URL via API and receive verdict with 3-6 bullets

- [X] T015 [US1] Implement core link analysis logic in backend/src/services/linkAnalyzer.js
- [X] T016 [US1] Integrate domain age and impersonation checks into analyzer
- [X] T017 [US1] Implement verdict classification (Safe/Suspicious/High Risk) logic
- [X] T018 [US1] Generate explanation bullets based on analysis results
- [X] T019 [US1] Connect analyzer to API endpoint for POST /analyze-link
- [X] T020 [US1] Add input validation for URL format in API route
- [X] T021 [US1] Implement error handling for invalid URLs and API failures

## Phase 4: User Stories 2-4 (Parallel Implementation)

**Story Goals**: 
- US2: Detect brand impersonation
- US3: Check domain age  
- US4: Follow short links
**Independent Test Criteria**: Each story can be tested independently with appropriate URLs

- [X] T022 [P] [US2] Enhance brand detection with additional known brands beyond PayPal/Amazon
- [X] T023 [P] [US2] Improve fuzzy matching algorithm for better impersonation detection
- [X] T024 [P] [US3] Add domain age information to verdict explanations
- [X] T025 [P] [US3] Handle cases where domain age cannot be determined
- [X] T026 [P] [US4] Implement short link following using follow-redirects library
- [X] T027 [P] [US4] Add resolved URL to analysis results and explanations
- [X] T028 [P] [US4] Prevent infinite redirect loops with configurable limits

## Phase 5: User Story 5 - Mobile-Friendly Chat Interface

**Story Goal**: Clean chat interface that works on mobile devices
**Independent Test Criteria**: Interface loads and functions on mobile browsers with 320px+ width

- [X] T029 [US5] Create React App component structure in frontend/src/App.js
- [X] T030 [US5] Implement chat input component in frontend/src/components/Chat.js
- [X] T031 [US5] Create message display component in frontend/src/components/Message.js
- [X] T032 [US5] Build verdict display component in frontend/src/components/VerdictDisplay.js
- [X] T033 [US5] Implement API client for backend communication in frontend/src/services/apiClient.js
- [X] T034 [US5] Add responsive CSS for mobile compatibility (320px+ width)
- [X] T035 [US5] Style chat interface for clean, modern appearance
- [X] T036 [US5] Add loading states and error handling in UI

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements and system-wide features

- [X] T037 Add rate limiting to API (100 req/min, 1000 req/day per IP)
- [X] T038 Implement comprehensive error handling and logging
- [X] T039 Add input sanitization and security measures
- [X] T040 Create production build configuration
- [X] T041 Add health check endpoint for monitoring
- [X] T042 Write integration tests for end-to-end link analysis flow
- [X] T043 Document API usage and update quickstart guide
- [X] T044 Performance optimization and final testing

## Dependencies

**Story Completion Order**:
1. US1 (Get Link Safety Verdict) - Foundation for all other features
2. US2, US3, US4 (Parallel) - Enhance analysis capabilities  
3. US5 (Mobile Interface) - User-facing improvements

**Parallel Execution Examples**:
- US2, US3, US4 can be implemented simultaneously by different developers
- Frontend and backend setup tasks (T002-T007) can run in parallel
- Model creation tasks (T008-T010) can run in parallel

## Implementation Strategy

**MVP Scope**: User Story 1 (T001-T021) provides core link safety checking functionality
**Incremental Delivery**: Each user story delivers independently testable value
**Testing Approach**: Unit tests for services, integration tests for API, manual testing for UI