# eSANGGUNI -- Q&A Battle Cards

Prepared for hackathon judge Q&A. Each card addresses a likely question with a structured answer and proof point.

---

## Battle Card 1: Differentiation

**QUESTION:** "How is this different from existing government systems like eLGU or T-BIMS?"

**ANSWER:** eLGU (DICT) handles administrative tasks like business permits and real property tax processing -- it has zero legal intelligence. T-BIMS (DILG) is a barangay-level information system, not a legislative tool. eSANGGUNI is the only platform that provides AI-powered legal research, ordinance drafting, and compliance review specifically grounded in R.A. 7160.

**PROOF:** Our competitive analysis found zero AI legal platforms for Philippine LGUs. eLGU has no AI, no legal search, no drafting capability. We fill a gap that no existing system addresses.

---

## Battle Card 2: Accuracy

**QUESTION:** "How do you ensure the AI doesn't hallucinate legal provisions?"

**ANSWER:** We use Retrieval-Augmented Generation (RAG). Every query first searches our indexed R.A. 7160 database using keyword matching and relevance scoring. The AI receives only the matched legal provisions as context and is instructed to cite specific sections. The citations are verifiable -- users can see exactly which section was referenced.

**PROOF:** E.L.L.A.'s system prompt mandates: "Use the provided context chunks to ground your answers -- never hallucinate legal provisions." Every response includes bracketed section references like [Section 447] that map to actual R.A. 7160 text in our database.

---

## Battle Card 3: Scalability

**QUESTION:** "This is built for Pitogo. Can it work for other municipalities?"

**ANSWER:** R.A. 7160 applies uniformly to all 1,488 municipalities in the Philippines. The legal knowledge base is the same. To deploy for another municipality, we change the municipality name, member profiles, and branding -- the AI modules, legal database, and ordinance templates work identically. The architecture is already multi-tenant ready.

**PROOF:** The RAG system indexes R.A. 7160 sections that apply to all municipalities (Sections 16, 129, 130, 444, 447, 448, 449, 452, 454, 455). The ordinance templates follow the standard Philippine legislative structure mandated by law.

---

## Battle Card 4: Business Model

**QUESTION:** "What's your business model? How would this be sustainable?"

**ANSWER:** Three tiers: (1) Free tier for citizen access via Y.A.L.A. -- funded by the LGU as a public service. (2) LGU subscription for E.L.L.A. and O.B.R.A. -- priced per municipality, significantly cheaper than hiring a legal consultant (a single legal opinion costs P10,000-50,000). (3) Provincial/regional licensing for DILG or League of Municipalities adoption.

**PROOF:** 4th-6th class municipalities have annual budgets of P30-100M but allocate near-zero for legal counsel. A P5,000/month subscription replaces the cost of one legal consultation per year. The E-Governance Act (R.A. 9485) mandates digitization of government services, creating procurement pathways.

---

## Battle Card 5: Technical Depth

**QUESTION:** "Why not just use ChatGPT for this?"

**ANSWER:** Generic ChatGPT has no grounding in Philippine law. It can hallucinate section numbers, invent provisions, or give advice based on US/other jurisdictions. eSANGGUNI's RAG pipeline ensures every answer is sourced from actual R.A. 7160 text. The system prompts are tuned for Philippine legislative context -- proper ordinance structure, correct citation format, and bilingual Tagalog/English support.

**PROOF:** Try asking ChatGPT "What are the powers of the Sangguniang Bayan under Section 447?" -- it may give a general answer. E.L.L.A. returns the actual legal text with specific subsection references (447(a)(1)(i), 447(a)(3), etc.) from our verified database.
