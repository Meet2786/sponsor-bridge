# SponsorBridge API

AI-powered sponsorship matching platform. Connects university societies with corporate sponsors via proposals, outreach tracking, and ROI analytics.

---

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js + TypeScript |
| Framework | Express.js |
| ORM | Prisma |
| Database | MongoDB |
| Auth | JWT (Bearer token) |
| AI Scoring | Anthropic Claude API |
| Email | Resend |

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Fill in DATABASE_URL, JWT_SECRET, ANTHROPIC_API_KEY, RESEND_API_KEY
```

### 3. Generate Prisma client & push schema
```bash
npm run prisma:generate
npm run prisma:push
```

### 4. Run development server
```bash
npm run dev
```

Server starts on `http://localhost:5000`

---

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

Tokens are returned on register and login. Each email is locked to exactly one role (`SOCIETY` or `SPONSOR`) — cross-role login is blocked.

---

## API Reference

### Health Check
| Method | Route | Auth |
|---|---|---|
| GET | `/health` | None |

---

### Auth  `/api/auth`

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/register/society` | None | Register a society account |
| POST | `/register/sponsor` | None | Register a sponsor account |
| POST | `/login` | None | Login (requires `role` field: `SOCIETY` or `SPONSOR`) |
| GET | `/me` | ✅ Any | Get current user + profile |
| POST | `/change-password` | ✅ Any | Change password |

**Register Society Body:**
```json
{
  "name": "Computer Science Society",
  "university": "University of Technology",
  "category": "TECH_AND_INNOVATION",
  "email": "cs@university.edu",
  "password": "securepass123",
  "termsAccepted": "true"
}
```

**Register Sponsor Body:**
```json
{
  "companyName": "TechCorp Inc.",
  "industry": "Technology",
  "companySize": "LARGE",
  "contactRole": "PARTNERSHIPS_MANAGER",
  "email": "partnerships@techcorp.com",
  "password": "securepass123",
  "termsAccepted": "true"
}
```

**Login Body:**
```json
{
  "email": "cs@university.edu",
  "password": "securepass123",
  "role": "SOCIETY"
}
```

---

### Society  `/api/society`  🔒 SOCIETY only

#### Profile & Onboarding
| Method | Route | Description |
|---|---|---|
| GET | `/profile` | Get society profile |
| PUT | `/profile` | Update society profile |
| GET | `/dashboard` | Dashboard stats |
| PUT | `/onboarding/step1` | About: memberCount, foundedYear, description, niches[] |
| PUT | `/onboarding/step2` | Event history: pastEventsLastYear, avgEventAttendance |
| PUT | `/onboarding/step3` | Social presence: website, instagramHandle, twitterHandle, linkedinUrl — marks `isOnboarded: true` |

**Onboarding Step 1 Body:**
```json
{
  "memberCount": 150,
  "foundedYear": 2018,
  "description": "We empower tech enthusiasts through hackathons and workshops.",
  "niches": ["TECH_AND_INNOVATION", "ACADEMIC_AND_RESEARCH"]
}
```

**Onboarding Step 3 Body:**
```json
{
  "website": "https://cssoc.university.edu",
  "instagramHandle": "@cssociety",
  "twitterHandle": "@cssociety",
  "linkedinUrl": "https://linkedin.com/company/cssociety",
  "city": "San Francisco",
  "country": "USA"
}
```

---

#### Proposals (Society)  `/api/society/proposals`

| Method | Route | Description |
|---|---|---|
| GET | `/` | List own proposals. Query: `status`, `search`, `page`, `limit` |
| POST | `/` | Create proposal → triggers Claude AI scoring + emails sponsor |
| GET | `/:id` | Get single proposal |
| DELETE | `/:id` | Withdraw a PENDING_REVIEW proposal |

**Create Proposal Body:**
```json
{
  "sponsorId": "abc123",
  "eventName": "Annual Tech Conference 2026",
  "eventDescription": "Our flagship annual event bringing 300+ students.",
  "eventType": "TECH_CONFERENCE",
  "eventDate": "2026-06-15T09:00:00.000Z",
  "tier": "GOLD",
  "amountRequested": 500000
}
```
> `amountRequested` is in cents (500000 = $5,000)

---

#### Outreach  `/api/society/outreach`

**Pipeline**
| Method | Route | Description |
|---|---|---|
| GET | `/pipeline` | List pipeline contacts. Query: `stage`, `search`, `page`, `limit` |
| POST | `/pipeline` | Add sponsor to pipeline |
| PATCH | `/pipeline/:id` | Update stage, nextFollowUpAt |
| DELETE | `/pipeline/:id` | Remove from pipeline |

**Emails**
| Method | Route | Description |
|---|---|---|
| GET | `/:contactId/emails` | Get email history for a contact |
| POST | `/:contactId/emails` | Send email via Resend + log it |
| POST | `/:contactId/responses` | Log an incoming response from sponsor |

**Scheduled Emails**
| Method | Route | Description |
|---|---|---|
| GET | `/scheduled` | List all scheduled emails |
| POST | `/:contactId/scheduled` | Schedule a future email |
| DELETE | `/scheduled/:id` | Cancel a scheduled email |

**Automations**
| Method | Route | Description |
|---|---|---|
| GET | `/:contactId/automations` | List automations for a contact |
| POST | `/:contactId/automations` | Create automation sequence |
| PATCH | `/automations/:id` | Toggle `isActive` |

**Send Email Body:**
```json
{
  "subject": "Partnership Opportunity — Annual Tech Conference 2026",
  "body": "Hi TechCorp,\n\nWe'd love to discuss a sponsorship opportunity..."
}
```

**Create Automation Body:**
```json
{
  "type": "FOLLOW_UP_1",
  "triggerAfterDays": 3,
  "subject": "Following up on our sponsorship proposal",
  "body": "Hi, just following up on my previous email..."
}
```

---

#### Analytics (Society)  `/api/society/analytics`

| Method | Route | Description |
|---|---|---|
| GET | `/` | Full analytics. Query: `months` (default 12) |

**Response includes:** totalRaisedYTD, acceptanceRate, avgSponsorship, eventsSponsored, sponsorshipsOverTime[], proposalOutcomes[], eventTypeCounts[], reputationScores

---

### Sponsor  `/api/sponsor`  🔒 SPONSOR only

#### Profile & Onboarding
| Method | Route | Description |
|---|---|---|
| GET | `/profile` | Get sponsor profile |
| PUT | `/profile` | Update sponsor profile |
| GET | `/dashboard` | Dashboard stats: budget used, active sponsorships, incoming proposals |
| PUT | `/onboarding/step1` | Budget: annualBudget, minPerSponsorship, maxPerSponsorship (cents) |
| PUT | `/onboarding/step2` | Targeting: targetAudiences[], preferredSectors[] |
| PUT | `/onboarding/step3` | Goals: sponsorshipGoals, restrictions — marks `isOnboarded: true` |

**Onboarding Step 1 Body:**
```json
{
  "annualBudget": 5000000,
  "minPerSponsorship": 100000,
  "maxPerSponsorship": 1000000
}
```

---

#### Proposals (Sponsor)  `/api/sponsor/proposals`

| Method | Route | Description |
|---|---|---|
| GET | `/` | List received proposals. Query: `status`, `search`, `sortBy` (aiScore/submittedAt/amountRequested), `page`, `limit` |
| GET | `/:id` | Get proposal with full society profile |
| PATCH | `/:id/status` | Accept / Reject / Negotiate — triggers email + notification + reputation recalc |

**Update Status Body:**
```json
{ "status": "ACCEPTED" }
```
> Valid values: `ACCEPTED`, `REJECTED`, `NEGOTIATING`

---

#### Discover  `/api/sponsor/discover`

| Method | Route | Description |
|---|---|---|
| GET | `/` | Browse societies with AI match %. Query: `category`, `search`, `minReputation`, `isVerified`, `sortBy`, `page`, `limit` |
| GET | `/:societyId` | View full society profile |
| POST | `/:societyId/save` | Save society to bookmarks |
| DELETE | `/:societyId/save` | Unsave society |
| GET | `/saved/list` | List all saved societies with match % |

---

#### ROI Analytics  `/api/sponsor/analytics`

| Method | Route | Description |
|---|---|---|
| GET | `/` | ROI dashboard. Query: `months` (default 6) |
| POST | `/roi` | Log ROI data for a completed sponsorship |

**Log ROI Body:**
```json
{
  "proposalId": "abc123",
  "eventType": "HACKATHON",
  "amountSpent": 350000,
  "totalReach": 5000,
  "engagements": 420,
  "applications": 18,
  "periodMonth": 3,
  "periodYear": 2026
}
```

---

### Notifications  `/api/notifications`  🔒 Any role

| Method | Route | Description |
|---|---|---|
| GET | `/` | List notifications. Query: `unreadOnly`, `page`, `limit` |
| PATCH | `/:id/read` | Mark one as read |
| PATCH | `/read-all` | Mark all as read |
| DELETE | `/:id` | Delete one notification |
| DELETE | `/` | Clear all read notifications |

---

## Enums Reference

### UserRole
`SOCIETY` · `SPONSOR`

### SocietyCategory (niches & sectors)
`TECH_AND_INNOVATION` · `BUSINESS_AND_ENTREPRENEURSHIP` · `ARTS_AND_DESIGN` · `SPORTS_AND_WELLNESS` · `SOCIAL_IMPACT` · `ACADEMIC_AND_RESEARCH` · `GAMING_AND_ESPORTS` · `MEDIA_AND_ENTERTAINMENT`

### CompanySize
`STARTUP` · `SMALL` · `MEDIUM` · `LARGE` · `ENTERPRISE`

### SponsorRole
`CEO` · `FOUNDER` · `MARKETING_MANAGER` · `PARTNERSHIPS_MANAGER` · `HR_RECRUITER` · `OTHER`

### TargetAudience
`UNDERGRADUATE_STUDENTS` · `GRADUATE_STUDENTS` · `MBA_BUSINESS_STUDENTS` · `ENGINEERING_STUDENTS` · `COMPUTER_SCIENCE_STUDENTS` · `ARTS_AND_DESIGN_STUDENTS` · `HEALTHCARE_STUDENTS` · `ALL_STUDENTS`

### SponsorshipTier
`BRONZE` · `SILVER` · `GOLD` · `PLATINUM`

### ProposalStatus
`PENDING_REVIEW` · `ACCEPTED` · `REJECTED` · `NEGOTIATING` · `WITHDRAWN`

### OutreachStage
`INITIAL_CONTACT` · `FOLLOW_UP` · `NEGOTIATING` · `CLOSED_WON` · `CLOSED_LOST`

### EmailAutomationType
`INITIAL_OUTREACH` · `FOLLOW_UP_1` · `FOLLOW_UP_2` · `THANK_YOU` · `PROPOSAL_REMINDER` · `CUSTOM`

### EventType
`TECH_CONFERENCE` · `HACKATHON` · `WORKSHOP` · `CAREER_FAIR` · `NETWORKING` · `SEMINAR` · `COMPETITION` · `SOCIAL` · `OTHER`

---

## Background Jobs

Two jobs run automatically on server start:

| Job | Interval | What it does |
|---|---|---|
| `dispatchScheduledEmails` | Every 5 min | Finds due ScheduledEmails, sends via Resend, logs to OutreachEmail |
| `dispatchEmailAutomations` | Every 6 hrs | Fires active automations where triggerAfterDays has elapsed, then deactivates |

---

## Error Response Format

All errors follow:
```json
{
  "success": false,
  "message": "Human-readable error message"
}
```

Validation errors (422):
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Valid email required" }
  ]
}
```

---

## Key Business Logic

- **One email = one role.** A single email address can only be registered as either a SOCIETY or a SPONSOR, never both. Cross-role login is explicitly blocked with a descriptive error.
- **AI match scoring** happens automatically when a society submits a proposal. Claude evaluates sector alignment, audience fit, budget fit, reputation, and event relevance. A fallback algorithmic scorer runs if the API call fails.
- **Reputation scores** are recalculated automatically when: a proposal is accepted, a proposal is rejected, an outreach contact is marked Closed Won, or an email response is logged.
- **Discover match %** is computed at query-time per sponsor using their `preferredSectors`, `targetAudiences`, and budget preferences against each society's profile.
- **Outreach stage auto-advances** from `INITIAL_CONTACT` to `FOLLOW_UP` after the first email is sent to a contact.
- **Scheduled emails** are dispatched by a polling job every 5 minutes. Automations fire once (then deactivate) when `triggerAfterDays` has elapsed since the last sent email on that contact.
