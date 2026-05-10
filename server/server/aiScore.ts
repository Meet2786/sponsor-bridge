import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config"
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface MatchScoreInput {
  // Society info
  societyName: string;
  societyCategory: string;
  societyNiches: string[];
  societyDescription: string;
  memberCount: number;
  reputationScore: number;
  avgEventAttendance: number;

  // Event / Proposal info
  eventName: string;
  eventType: string;
  eventDescription: string;
  amountRequested: number;
  tier: string;

  // Sponsor info
  sponsorCompany: string;
  sponsorIndustry: string;
  sponsorTargetAudiences: string[];
  sponsorPreferredSectors: string[];
  sponsorGoals: string;
  sponsorAnnualBudget: number;
  sponsorMinPerSponsorship: number;
  sponsorMaxPerSponsorship: number;
}

export interface MatchScoreResult {
  score: number; // 0–100
  reason: string;
}

export const computeAiMatchScore = async (
  input: MatchScoreInput
): Promise<MatchScoreResult> => {
  const prompt = `You are an AI sponsorship matchmaker for SponsorBridge, a platform that connects university societies with corporate sponsors.

Analyze this sponsorship proposal and compute a match score from 0 to 100.

=== SOCIETY ===
Name: ${input.societyName}
Category: ${input.societyCategory}
Niches: ${input.societyNiches.join(", ")}
Description: ${input.societyDescription}
Members: ${input.memberCount}
Reputation Score: ${input.reputationScore}/100
Avg Event Attendance: ${input.avgEventAttendance}

=== PROPOSAL ===
Event: ${input.eventName}
Type: ${input.eventType}
Description: ${input.eventDescription}
Amount Requested: $${(input.amountRequested / 100).toFixed(2)}
Tier: ${input.tier}

=== SPONSOR ===
Company: ${input.sponsorCompany}
Industry: ${input.sponsorIndustry}
Target Audiences: ${input.sponsorTargetAudiences.join(", ")}
Preferred Sectors: ${input.sponsorPreferredSectors.join(", ")}
Sponsorship Goals: ${input.sponsorGoals}
Annual Budget: $${(input.sponsorAnnualBudget / 100).toFixed(2)}
Budget Range Per Sponsorship: $${(input.sponsorMinPerSponsorship / 100).toFixed(2)} – $${(input.sponsorMaxPerSponsorship / 100).toFixed(2)}

=== SCORING CRITERIA ===
1. Sector/niche alignment between society and sponsor's preferred sectors (25%)
2. Target audience alignment (20%)
3. Budget fit — does requested amount fall within sponsor's range (20%)
4. Reputation and credibility of the society (15%)
5. Event type relevance to sponsor's goals (20%)

Respond ONLY with valid JSON in this exact format:
{
  "score": <integer 0-100>,
  "reason": "<2-3 sentence explanation of the match quality>"
}`;

  const message = await client.messages.create({
    model: "claude-opus-4-5",
    max_tokens: 256,
    messages: [{ role: "user", content: prompt }],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  try {
    // Strip any markdown code fences if present
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean) as { score: number; reason: string };
    return {
      score: Math.min(100, Math.max(0, Math.round(parsed.score))),
      reason: parsed.reason,
    };
  } catch {
    console.error("Failed to parse AI score response:", text);
    // Fallback: basic algorithmic score
    return computeFallbackScore(input);
  }
};

// ── Fallback if Claude API call fails ─────────
const computeFallbackScore = (input: MatchScoreInput): MatchScoreResult => {
  let score = 0;

  // Sector alignment
  const sectorMatch = input.societyNiches.some((n) =>
    input.sponsorPreferredSectors.includes(n)
  );
  if (sectorMatch) score += 25;

  // Budget fit
  const amountInDollars = input.amountRequested / 100;
  const minDollars = input.sponsorMinPerSponsorship / 100;
  const maxDollars = input.sponsorMaxPerSponsorship / 100;
  if (amountInDollars >= minDollars && amountInDollars <= maxDollars)
    score += 20;

  // Reputation
  score += Math.floor((input.reputationScore / 100) * 15);

  // Audience (basic: always give partial)
  score += 20;

  // Event type relevance (partial)
  score += 20;

  return {
    score: Math.min(100, score),
    reason: "Score computed algorithmically (AI service unavailable).",
  };
};
