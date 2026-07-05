/**
 * Keyword-based topic classifier using 14 FAQ categories.
 * Matches user messages to the most relevant topic category.
 */

export const TOPIC_CATEGORIES = [
  "Business Permits",
  "Barangay Clearance",
  "Civil Registry",
  "Real Property Tax",
  "Community Tax Certificate",
  "Building Permit & Zoning",
  "Municipal Officials",
  "Office Hours & Contact",
  "Sanggunian Sessions",
  "eSANGGUNI Platform",
  "Complaints & Concerns",
  "About Pitogo",
  "Local Ordinances",
  "Other Services",
] as const;

export type TopicCategory = (typeof TOPIC_CATEGORIES)[number];

const TOPIC_KEYWORDS: Record<TopicCategory, string[]> = {
  "Business Permits": [
    "business permit",
    "bplo",
    "negosyo",
    "dti",
    "permit renewal",
    "mayor's permit",
    "trade",
    "commercial",
    "store permit",
    "tindahan",
  ],
  "Barangay Clearance": [
    "barangay clearance",
    "brgy clearance",
    "barangay certificate",
    "brgy certificate",
    "clearance sa barangay",
  ],
  "Civil Registry": [
    "birth certificate",
    "marriage certificate",
    "death certificate",
    "civil registrar",
    "late registration",
    "certified true copy",
    "civil registry",
    "kasalang bayan",
    "civil wedding",
  ],
  "Real Property Tax": [
    "property tax",
    "amilyar",
    "real property",
    "tax declaration",
    "rpt",
    "land tax",
    "sef",
    "special education fund",
    "assessed value",
  ],
  "Community Tax Certificate": [
    "cedula",
    "community tax",
    "ctc",
    "community tax certificate",
    "sedula",
  ],
  "Building Permit & Zoning": [
    "building permit",
    "zoning",
    "construction",
    "renovation",
    "building plan",
    "occupancy permit",
    "zoning clearance",
    "electrical permit",
  ],
  "Municipal Officials": [
    "mayor",
    "vice mayor",
    "kagawad",
    "sanggunian member",
    "councilor",
    "council member",
    "sb member",
    "committee chair",
    "municipal official",
  ],
  "Office Hours & Contact": [
    "office hours",
    "contact number",
    "phone number",
    "email address",
    "municipal hall",
    "open hours",
    "schedule",
    "location",
    "address",
    "bukas ba",
  ],
  "Sanggunian Sessions": [
    "session",
    "regular session",
    "special session",
    "sanggunian session",
    "legislative session",
    "public hearing",
    "sb session",
  ],
  "eSANGGUNI Platform": [
    "esangguni",
    "yala",
    "ella",
    "obra",
    "platform",
    "ai assistant",
    "chatbot",
    "system",
  ],
  "Complaints & Concerns": [
    "complaint",
    "reklamo",
    "concern",
    "report",
    "violation",
    "grievance",
    "file a case",
    "sumbong",
  ],
  "About Pitogo": [
    "pitogo",
    "barangay list",
    "population",
    "zip code",
    "municipality of pitogo",
    "history of pitogo",
    "quezon province",
    "income class",
  ],
  "Local Ordinances": [
    "ordinance",
    "resolution",
    "municipal ordinance",
    "local law",
    "enact",
    "ordinansa",
    "local legislation",
  ],
  "Other Services": [
    "police clearance",
    "health certificate",
    "senior citizen",
    "public market",
    "social services",
    "dswd",
    "pwd",
    "philhealth",
    "4ps",
  ],
};

/**
 * Classify a message into one of the 14 FAQ topic categories.
 * Returns the category with the most keyword matches, or "Other Services" if none match.
 */
export function classifyMessage(content: string): TopicCategory {
  const normalized = content.toLowerCase();

  let bestCategory: TopicCategory = "Other Services";
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    let score = 0;
    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        score++;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category as TopicCategory;
    }
  }

  return bestCategory;
}

/**
 * Classify multiple messages and return aggregated topic counts, sorted descending.
 */
export function classifyMessages(
  messages: { content: string }[]
): { category: string; count: number }[] {
  const counts: Record<string, number> = {};

  for (const category of TOPIC_CATEGORIES) {
    counts[category] = 0;
  }

  for (const msg of messages) {
    const topic = classifyMessage(msg.content);
    counts[topic]++;
  }

  return Object.entries(counts)
    .map(([category, count]) => ({ category, count }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);
}
