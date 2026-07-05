# eSANGGUNI User Guide

**AI-Powered Local Governance Platform**
Municipality of Pitogo, Quezon

> Version 1.1 | May 2026 | Production Pilot

---

## Table of Contents

1. [Overview](#1-overview)
2. [Getting Started](#2-getting-started)
   - [Landing Page](#21-landing-page)
     - [Navigation Bar](#211-navigation-bar)
     - [Hero Section](#212-hero-section)
     - [About Section](#213-about-section)
     - [Leadership Section](#214-leadership-section)
     - [eSANGGUNI Platform Section](#215-esangguni-platform-section)
     - [Ordinance Library](#216-ordinance-library)
     - [Sessions & Activities](#217-sessions--activities)
     - [Municipal Information](#218-municipal-information)
     - [Footer](#219-footer)
   - [Mobile Experience](#22-mobile-experience)
   - [Signing In](#23-signing-in)
3. [Dashboard](#3-dashboard)
4. [E.L.L.A. - Legal Research](#4-ella---legal-research)
   - [Chat Interface](#41-chat-interface)
   - [Asking Questions](#42-asking-questions)
   - [Citations Sidebar](#43-citations-sidebar)
5. [O.B.R.A. - Ordinance Drafting](#5-obra---ordinance-drafting)
   - [Step 1: Choose Template](#51-step-1-choose-template)
   - [Step 2: Enter Details](#52-step-2-enter-details)
   - [Step 3: Generate Draft](#53-step-3-generate-draft)
   - [Step 4: Compliance Review](#54-step-4-compliance-review)
   - [Review Existing Drafts](#55-review-existing-drafts)
6. [Y.A.L.A. - Citizen Assistant](#6-yala---citizen-assistant)
   - [Citizen Chat Widget](#61-citizen-chat-widget)
   - [Admin Analytics](#62-admin-analytics)
7. [Knowledge Base](#7-knowledge-base)
8. [Technical Reference](#8-technical-reference)

---

## 1. Overview

eSANGGUNI is an AI-powered local governance platform built for the Municipality of Pitogo, Quezon. It provides three specialized AI modules to support legislative research, ordinance drafting, and citizen services:

| Module | Full Name | Purpose |
|--------|-----------|---------|
| **E.L.L.A.** | Executive & Legislative Legal Assistant | AI-powered legal research on R.A. 7160 and Pitogo ordinances |
| **O.B.R.A.** | Ordinance Builder & Research Assistant | Draft and review municipal ordinances with AI compliance checking |
| **Y.A.L.A.** | Your AI Legislative Assistant | Citizen-facing chatbot for local government inquiries |

The platform's knowledge base includes **920 legal documents**: 536 sections of R.A. 7160 (Local Government Code), 39 IRR provisions, and 349 Pitogo Municipal Ordinances spanning 1989-2025.

---

## 2. Getting Started

### 2.1 Landing Page

Navigate to the eSANGGUNI URL to reach the public landing page. The landing page serves as the official web presence of the Sangguniang Bayan ng Pitogo, providing public access to municipal information, the ordinance library, leadership directory, and the Y.A.L.A. citizen chatbot -- all without requiring sign-in.

The landing page is organized into the following sections, scrollable from top to bottom:

#### 2.1.1 Navigation Bar

![Navigation Bar (Scrolled)](screenshots/21_landing_navbar_scrolled.png)

A sticky navigation bar appears at the top of the page and remains visible as you scroll. It provides quick access to all landing page sections:

| Link | Scrolls To |
|------|-----------|
| **About** | The Sangguniang Bayan overview and quick facts |
| **Leadership** | Directory of elected officials |
| **eSANGGUNI** | AI platform modules (E.L.L.A., O.B.R.A., Y.A.L.A.) |
| **Ordinances** | Public ordinance search library |
| **Contact** | Municipal address, phone, and email |
| **Staff Login** | Takes you to the authentication page (for LGU staff) |

**Visual behavior:**
- When at the top of the page, the navbar is transparent with white text over the hero image
- Once you scroll down, the navbar transitions to a solid white background with a subtle shadow for readability

**On mobile devices:** The navigation links collapse into a hamburger menu icon. See [Section 2.2 Mobile Experience](#22-mobile-experience) for details.

#### 2.1.2 Hero Section

![Hero Section](screenshots/10_landing_hero_full.png)

The hero section is the first thing visitors see. It features:

- **Background Image** -- A professional photograph of the Pitogo Municipal Hall
- **Municipal Seal** -- A circular seal placeholder with the text "Pitogo"
- **Republic Banner** -- "Republic of the Philippines" text in gold lettering
- **Main Heading** -- "Sangguniang Bayan ng Pitogo" in large bold text
- **Subtitle** -- "Municipality of Pitogo, Province of Quezon"
- **Tagline** -- The platform's mission statement: "AI-Powered Local Governance for Every Filipino"
- **Two Action Buttons:**
  - **Browse Ordinances** (gold) -- Scrolls down to the Ordinance Library section
  - **Explore eSANGGUNI** (transparent) -- Scrolls down to the Platform section

A gold accent line runs across the top of the page as part of the government design system.

#### 2.1.3 About Section

![About Section](screenshots/11_landing_about.png)

The About section provides an overview of the Sangguniang Bayan ng Pitogo and key municipal facts:

- **Description** -- Explains the role of the Sangguniang Bayan as the legislative body, headed by the Vice Mayor, composed of eight elected councilors, two ex-officio members, and the SB Secretary
- **Quick Facts Grid** -- Five fact cards at a glance:

| Fact | Value |
|------|-------|
| **Founded** | January 25, 1681 |
| **Population** | 22,499 |
| **Barangays** | 39 |
| **Land Area** | 73.39 km² |
| **Classification** | 4th Income Class |

#### 2.1.4 Leadership Section

![Leadership Section](screenshots/12_landing_leadership.png)

The Leadership section displays the complete directory of Sangguniang Bayan officials:

- **Vice Mayor (Featured)** -- Hon. Paul Timothy C. Villaflor, Vice Mayor / Presiding Officer, displayed prominently with a larger card and gold accent background
- **Councilors Grid** -- Eight elected SB Members displayed in a card grid:

| Councilor | Committee Assignment |
|-----------|---------------------|
| Kag. Gene I. Llaneta | Finance & Appropriations |
| Kag. Benedicta M. Lozada | Health & Sanitation |
| Kag. Esperanza A. Tan | Education & Culture |
| Kag. Rodel P. Forbes | Infrastructure & Public Works |
| Kag. Karl Anthonie A. De Asis | Agriculture & Environment |
| Kag. Carlo L. Jaranilla | Peace & Order |
| Kag. Arnel M. Livado | Trade & Industry |
| Kag. Noel P. Mosquite | Tourism & Cooperatives |

- **Ex-Officio Members** -- Two non-elected members serving by virtue of office (PPSK Federation President for Youth & Sports, PPLB President for Barangay Affairs)
- **SB Secretary** -- Atty. Nicole R. Leynes, Board Secretary

Each card shows the official's initials avatar, honorific, full name, position, and committee assignment.

#### 2.1.5 eSANGGUNI Platform Section

![eSANGGUNI Platform](screenshots/13_landing_platform.png)

The Platform section introduces the three AI-powered modules of eSANGGUNI:

| Module | Full Name | Description |
|--------|-----------|-------------|
| **E.L.L.A.** | Electronic Legal Legislative Assistant | AI-powered legal research engine grounded in R.A. 7160 and Philippine local governance laws. Get instant answers with citations from the Local Government Code. |
| **O.B.R.A.** | Ordinance Builder & Review Assistant | Draft, review, and finalize ordinances with AI-assisted compliance checking. Validates structure against legal templates and flags potential risks. |
| **Y.A.L.A.** | Your Accessible Legislative Aide | A friendly AI chatbot for citizens and staff. Ask about local ordinances, municipal services, and Sanggunian proceedings in plain Filipino or English. |

Below the module cards is a **Staff Login to eSANGGUNI** button that takes authorized users to the sign-in page for full portal access.

#### 2.1.6 Ordinance Library

![Ordinance Library](screenshots/14_landing_ordinances.png)

The Ordinance Library is a public, searchable directory of all municipal ordinances enacted by the Sangguniang Bayan ng Pitogo. **No sign-in is required** to browse ordinances.

**How to use the Ordinance Library:**

1. **Search** -- Type keywords in the search bar (e.g., "solid waste", "business permit", "tax") and press Enter to find relevant ordinances
2. **Filter by Year** -- Use the "All Years" dropdown to narrow results to a specific year (e.g., 2024, 2023, etc.)
3. **Browse Results** -- Ordinance cards appear in a grid showing:
   - Ordinance number (e.g., "03")
   - Series year (e.g., "Series 2025")
   - Title of the ordinance
   - Brief excerpt or summary
4. **Pagination** -- Navigate through pages of results using the Previous/Next buttons at the bottom

The library currently indexes **83 ordinances** spanning the years 2019-2025.

#### 2.1.7 Sessions & Activities

![Sessions & Activities](screenshots/15_landing_activities.png)

This section highlights the regular activities of the Sangguniang Bayan:

| Activity | Description |
|----------|-------------|
| **Regular Session** | Weekly Sanggunian sessions every Monday |
| **Committee Hearings** | Standing committee deliberations |
| **Public Consultations** | Community engagement and feedback |
| **Barangay Assemblies** | Coordination with 39 barangays |

Each activity is displayed as a gradient card. As official event photos become available, they will replace the gradient placeholders.

#### 2.1.8 Municipal Information

![Municipal Information & Footer](screenshots/16_landing_contact.png)

The Contact section provides essential municipal contact information in three cards:

| Contact Type | Details |
|-------------|---------|
| **Address** | Municipal Hall, Poblacion, Pitogo, Quezon 4308 |
| **Phone** | (042) 717-5000 |
| **Email** | sb@pitogo.gov.ph |

A badge at the bottom displays **"Serving 39 Barangays"** to emphasize the municipality's scope.

#### 2.1.9 Footer

![Footer](screenshots/17_landing_footer.png)

The page footer provides:

- **About Column** -- Brief description of the Sangguniang Bayan ng Pitogo
- **Quick Links** -- Navigation shortcuts to Ordinance Library, Sanggunian Members, Staff Login, and About eSANGGUNI
- **Contact Column** -- Address, phone number, and email
- **Copyright Notice** -- Year, municipality name, and "Powered by eSANGGUNI" attribution
- **Republic Identifier** -- "Republic of the Philippines - Province of Quezon - CALABARZON (Region IV-A)"

---

### 2.2 Mobile Experience

The eSANGGUNI landing page is fully responsive and optimized for mobile phones and tablets.

**Mobile Hero View:**

![Mobile Hero](screenshots/18_landing_mobile_hero.png)

On mobile devices, the hero section adapts with:
- Stacked CTA buttons ("Browse Ordinances" and "Explore eSANGGUNI")
- Appropriately scaled heading text
- Full-bleed background image

**Mobile Navigation Menu:**

![Mobile Navigation Menu](screenshots/20_landing_mobile_menu.png)

On screens smaller than 768px, the navigation bar shows a hamburger menu icon (three lines). Tapping it reveals a full-width dropdown menu with:
- All navigation links (About, Leadership, eSANGGUNI, Ordinances, Contact)
- A prominent **Staff Login** button
- Tap the **X** icon to close the menu

**Mobile Leadership Grid:**

![Mobile Leadership](screenshots/19_landing_mobile_leadership.png)

The leadership member cards automatically reflow into a responsive grid:
- **Mobile (< 640px):** 2 columns
- **Tablet (640-1023px):** 3 columns
- **Desktop (1024px+):** 4 columns

All interactive elements (buttons, links, search fields) meet the minimum 44px touch target size for comfortable mobile use.

---

### 2.3 Signing In

Click **Staff Login** from the navigation bar or navigate directly to `/sign-in`.

![Sign In Page](screenshots/02_sign_in.png)

**How to sign in:**

1. Enter your **Email** address (format: `yourname@pitogo.gov.ph`)
2. Enter your **Password**
3. Click the **Sign In** button

> **Pilot Note:** During the pilot phase, use the `@pitogo.gov.ph` credentials provided by your system administrator.

After successful authentication, you will be redirected to the **Dashboard**.

To return to the landing page without signing in, click the **"Back to Landing Page"** link at the bottom.

---

## 3. Dashboard

After signing in, you arrive at the main Dashboard.

![Dashboard](screenshots/03_dashboard.png)

The Dashboard provides:

### Left Sidebar Navigation
A persistent navigation sidebar appears on all portal pages:
- **Dashboard** -- Home/overview page (current)
- **E.L.L.A.** -- Legal research module
- **O.B.R.A.** -- Ordinance drafting module
- **Y.A.L.A.** -- Citizen analytics
- **Settings** -- Account preferences
- **Sign Out** -- Ends your session

### Welcome Section
Displays a personalized greeting with your name.

### Module Cards
Three color-coded cards for quick access to each module:
- **E.L.L.A.** (indigo/blue) -- Click "Open E.L.L.A." to start legal research
- **O.B.R.A.** (green) -- Click "Open O.B.R.A." to draft ordinances
- **Y.A.L.A.** (amber/orange) -- Click "Open Y.A.L.A." to view citizen analytics

### Knowledge Base Statistics
Three stat cards showing the platform's legal document coverage:
- **536** R.A. 7160 Sections
- **349** Pitogo Ordinances
- **920** Total Documents indexed

---

## 4. E.L.L.A. - Legal Research

E.L.L.A. (Executive & Legislative Legal Assistant) is your AI-powered legal research companion. It can search across the entire knowledge base of R.A. 7160, its IRR, and all 349 Pitogo Municipal Ordinances.

### 4.1 Chat Interface

Click **E.L.L.A.** in the sidebar to open the module.

![E.L.L.A. Chat Interface](screenshots/04_ella_chat.png)

The interface has three areas:

1. **Chat Panel** (center) -- The main conversation area where you interact with E.L.L.A.
2. **Input Bar** (bottom) -- Type your legal questions here and press Enter or click the send button
3. **Citations Sidebar** (right, on desktop) -- Displays legal citations referenced in E.L.L.A.'s responses

The **welcome message** confirms E.L.L.A.'s knowledge base:
- **R.A. 7160** (Local Government Code) -- all 536 sections
- **IRR of R.A. 7160** -- 39 implementing rules
- **349 Pitogo Municipal Ordinances** (1989-2025)

### 4.2 Asking Questions

Type your question in the input bar and press **Enter** (or click the blue send button).

**Example questions you can ask:**

| Topic | Sample Question |
|-------|----------------|
| Taxation | "What are the taxation powers of the Sangguniang Bayan under R.A. 7160?" |
| Legislative powers | "What is the procedure for enacting a municipal ordinance?" |
| Specific sections | "What does Section 447 say about the powers of the Sangguniang Bayan?" |
| Local ordinances | "Are there existing Pitogo ordinances on solid waste management?" |
| Executive powers | "What are the powers and duties of the Municipal Mayor?" |
| Compliance | "What R.A. 7160 sections apply to local business permit fees?" |

E.L.L.A. streams its response in real-time. You will see a typing indicator (three bouncing dots) while the AI processes your query.

**Tips for effective queries:**
- Be specific about what aspect of local governance you are researching
- Mention specific section numbers if you know them (e.g., "Section 447")
- Reference specific ordinance types (e.g., "tax ordinance", "regulatory ordinance")
- You can ask follow-up questions -- E.L.L.A. remembers the conversation context

### 4.3 Citations Sidebar

As E.L.L.A. responds, any legal citations will appear in the **Citations Sidebar** on the right side of the screen.

Each citation card displays:

- **Document Type Badge** -- Color-coded label indicating the source:
  - **R.A. 7160** (blue badge) -- Sections from the Local Government Code
  - **Ordinance** (green badge) -- Pitogo Municipal or Administrative Orders
  - **IRR** (purple badge) -- Implementing Rules and Regulations
- **Section/Reference Number** -- The specific section, ordinance number, or rule cited
- **Title** -- The official title of the cited provision
- **Relevance Score** -- Percentage indicating how relevant the citation is to your query
- **Excerpt** -- A brief snippet from the referenced document

Citations accumulate as you ask more questions, building a research trail you can reference.

---

## 5. O.B.R.A. - Ordinance Drafting

O.B.R.A. (Ordinance Builder & Research Assistant) guides you through drafting municipal ordinances with a 4-step wizard that ensures R.A. 7160 compliance.

Click **O.B.R.A.** in the sidebar to open the module. You will see two tabs:
- **Create New** -- The ordinance drafting wizard
- **Review Existing** -- Analyze an existing ordinance draft

### 5.1 Step 1: Choose Template

![O.B.R.A. Step 1 - Template Selection](screenshots/05_obra_step1_templates.png)

The **Step Indicator** at the top shows your progress through 4 steps: Template > Details > Draft > Review.

Choose from four ordinance templates:

| Template | Description | Use When |
|----------|-------------|----------|
| **Tax Ordinance** | Local tax regulations, fee schedules, and revenue measures | Creating new taxes, fees, or modifying existing revenue ordinances |
| **Regulatory Ordinance** | Rules governing activities, establishments, and public conduct | Regulating businesses, public behavior, or activities |
| **Appropriation Ordinance** | Municipal budget allocations and fund appropriations | Annual budgets, supplemental appropriations, special funds |
| **General Ordinance** | General welfare measures, policies, and municipal regulations | Policies, programs, and measures not covered above |

Click a template card to select it (it will be highlighted), then click **Next** to proceed.

### 5.2 Step 2: Enter Details

![O.B.R.A. Step 2 - Ordinance Details](screenshots/06_obra_step2_details.png)

Fill in four required fields:

1. **Title** -- The official title of the ordinance
   - Example: *"An Ordinance Imposing a Municipal Tax on Sand and Gravel Extraction"*

2. **Subject Matter** -- Brief description of what the ordinance covers
   - Example: *"Regulation of sand and gravel extraction in Pitogo"*

3. **Key Provisions** -- The main rules, measures, or provisions to include
   - Example: *"Tax rate of 10% per cubic meter, permits required, penalties for violations"*

4. **Target Area** -- Geographic scope of the ordinance
   - Example: *"Municipality of Pitogo, Quezon"*

All four fields must be filled before the **Next** button becomes active. You can click **Back** to return to template selection -- your data will be preserved.

### 5.3 Step 3: Generate Draft

![O.B.R.A. Step 3 - Generate Draft](screenshots/07_obra_step3_generate.png)

Click the **Generate Draft** button to have the AI compose a complete ordinance draft based on your template and details.

The AI will:
- Structure the ordinance according to Philippine legislative format
- Include proper enacting clause, title, body sections, and effectivity clause
- Reference relevant R.A. 7160 provisions as the legal basis
- Consider existing Pitogo ordinances for consistency

Once generated, you can:
- **Review** the draft text in the scrollable preview panel
- **Regenerate** if you want a different version
- **Edit** the text directly in the preview
- Click **Next** to proceed to compliance review

### 5.4 Step 4: Compliance Review

After generating your draft, advance to Step 4 and click **Review Compliance** to have the AI analyze your ordinance for:

- **Compliance Score** -- An overall score out of 100 indicating how well the draft aligns with R.A. 7160
  - 80-100: Good Compliance (green)
  - 60-79: Needs Attention (amber)
  - Below 60: High Risk (red)

- **Compliance Risks** -- Specific legal issues found, rated by severity:
  - **High Risk** (red) -- Must be addressed before enactment
  - **Medium Risk** (amber) -- Should be addressed
  - **Low Risk** (green) -- Minor concerns

- **Structural Issues** -- Problems with the ordinance format or missing standard sections

- **Missing Sections** -- Required ordinance components that were not included

Each risk includes a **recommendation** for how to resolve it.

### 5.5 Review Existing Drafts

![O.B.R.A. Review Existing Tab](screenshots/08_obra_review_tab.png)

Click the **Review Existing** tab to analyze an ordinance you have already written:

1. **Paste** your ordinance draft text into the large text area
2. Click **Analyze Draft**
3. The AI will perform the same compliance analysis as Step 4, producing a score, risk assessment, and recommendations

This is useful for reviewing ordinances that were drafted outside the system or for re-checking revised drafts.

---

## 6. Y.A.L.A. - Citizen Assistant

Y.A.L.A. (Your AI Legislative Assistant) serves two purposes: a citizen-facing chatbot on the public landing page, and an analytics dashboard for staff.

### 6.1 Citizen Chat Widget

The Y.A.L.A. chatbot is available to all visitors on the landing page (no sign-in required).

**How citizens use it:**

1. Click the **orange chat button** in the bottom-right corner of the landing page
2. A chat panel opens with a greeting in Filipino: *"Magandang araw! Ako si Y.A.L.A..."*
3. Choose a **quick reply** button or type a question:
   - "Paano mag-apply ng business permit?"
   - "Local tax information"
   - "Barangay clearance requirements"
4. Y.A.L.A. responds with relevant information based on R.A. 7160 and Pitogo ordinances
5. Click the **X** button to close the chat panel

Y.A.L.A. can answer questions in both **Filipino and English** about:
- Business permit applications and requirements
- Local tax rates and payment procedures
- Barangay clearance processes
- Municipal service hours and contacts
- Relevant sections of R.A. 7160 and local ordinances

### 6.2 Admin Analytics

Staff and officials can view Y.A.L.A. usage analytics from the portal.

![Y.A.L.A. Analytics](screenshots/09_yala_analytics.png)

The analytics page shows:

**Pre-Launch Notice** -- A blue banner indicating that analytics will populate once Y.A.L.A. goes live. Query data and popular topics will appear after citizen usage begins.

**Stats Cards:**
- **Total Queries** -- Number of citizen questions received
- **Resolved** -- Questions successfully answered
- **Avg Response Time** -- Average time to generate responses

**Y.A.L.A. Knowledge Base** -- Shows the document coverage available to the citizen chatbot:
- 536 R.A. 7160 Sections
- 349 Pitogo Ordinances
- 920 Total Documents

---

## 7. Knowledge Base

The eSANGGUNI knowledge base contains **920 indexed legal documents** across three collections:

### R.A. 7160 - Local Government Code (536 sections)
The complete Republic Act 7160, covering:
- Book I: General Provisions
- Book II: Local Taxation and Fiscal Matters
- Book III: Local Government Units (provinces, cities, municipalities, barangays)
- Book IV: Miscellaneous and Final Provisions

Each section is individually searchable with full text.

### IRR of R.A. 7160 (39 rules)
The Implementing Rules and Regulations, organized by rule number with cross-references to the parent R.A. 7160 sections.

### Pitogo Municipal Ordinances (349 ordinances, 1989-2025)
The complete ordinance library of the Municipality of Pitogo, Quezon, including:
- Municipal Ordinances (MO) and Administrative Orders (AO)
- Metadata: ordinance number, series year, date enacted, authors, topics
- Full ordinance text for AI-powered search and analysis

The AI uses **BM25 search** to find the most relevant documents for each query, with specialized boosting for exact section/ordinance number matches.

---

## 8. Technical Reference

### Supported Browsers
- Google Chrome 90+
- Microsoft Edge 90+
- Mozilla Firefox 88+
- Safari 14+

### User Accounts (Pilot Phase)
During the pilot, the following accounts are pre-configured:

| Role | Email | Access Level |
|------|-------|--------------|
| Admin | admin@pitogo.gov.ph | Full access to all modules |
| Mayor | mayor@pitogo.gov.ph | Full access to all modules |
| Vice Mayor | vicemayor@pitogo.gov.ph | Full access to all modules |
| SB Member | kagawad1@pitogo.gov.ph | E.L.L.A. + O.B.R.A. |
| SB Member | kagawad2@pitogo.gov.ph | E.L.L.A. + O.B.R.A. |
| SB Member | kagawad3@pitogo.gov.ph | E.L.L.A. + O.B.R.A. |
| Secretary | secretary@pitogo.gov.ph | E.L.L.A. + O.B.R.A. |
| Demo | demo@pitogo.gov.ph | Read-only access |

### AI Model
The platform uses **Qwen 3.5** (open-source) via OpenRouter for all AI features. Responses are streamed in real-time for a responsive experience.

### Data Privacy
- All conversations are processed through the AI model and are not stored permanently unless chat history is explicitly saved
- The knowledge base contains only publicly available legal documents (R.A. 7160, IRR, published ordinances)
- Authentication uses industry-standard JWT tokens with bcrypt password hashing

### Support
For technical issues or feedback during the pilot:
- Contact your system administrator
- Report issues through the designated feedback channel

---

*eSANGGUNI -- AI-Powered Local Governance for Every Filipino*
*Municipality of Pitogo, Quezon Province*
