import { Ticket } from "@/types/ticket";
import sampleTickets from "@/data/sample-tickets.json";

interface DuplicateResult {
  isDuplicate: boolean;
  score: number;
  similarTickets: string[]; // IDs of similar tickets
  reasoning: string;
}

/**
 * Detects potential duplicates by comparing the new ticket against existing sample tickets.
 * Uses a simple keyword matching and Jaccard similarity approach for the hackathon MVP.
 * 
 * @param title - New ticket title
 * @param description - New ticket description
 * @returns Duplicate detection result
 */
export async function detectDuplicates(title: string, description: string): Promise<DuplicateResult> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const newText = `${title} ${description}`.toLowerCase();
  const newTokens = new Set(newText.split(/\W+/).filter(w => w.length > 3));

  let maxScore = 0;
  const similarTicketIds: string[] = [];

  // Iterate through sample tickets to find matches
  // In a real app, this would use vector embeddings (e.g., Pinecone/pgvector)
  (sampleTickets as unknown as Ticket[]).forEach(ticket => {
    const existingText = `${ticket.title} ${ticket.description}`.toLowerCase();
    const existingTokens = new Set(existingText.split(/\W+/).filter(w => w.length > 3));

    // Jaccard Similarity Calculation
    const intersection = new Set([...newTokens].filter(x => existingTokens.has(x)));
    const union = new Set([...newTokens, ...existingTokens]);
    
    if (union.size === 0) return;
    
    const score = (intersection.size / union.size) * 100;

    if (score > 30) { // Threshold for similarity
      similarTicketIds.push(ticket.id);
      if (score > maxScore) maxScore = score;
    }
  });

  // Sort by highest score first (simplified here as we just push IDs)
  return {
    isDuplicate: maxScore > 50, // Higher threshold for declaring actual duplicate
    score: Math.round(maxScore),
    similarTickets: similarTicketIds.slice(0, 3), // Return top 3 matches
    reasoning: maxScore > 50 
      ? `Found highly similar tickets based on keyword overlap (${Math.round(maxScore)}% match).` 
      : "No significant duplicates found."
  };
}
