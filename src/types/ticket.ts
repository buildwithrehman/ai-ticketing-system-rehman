/**
 * Ticket Type Definitions
 * 
 * This file contains the core type definitions for the AI Ticketing System.
 * It includes interfaces for raw tickets, AI classification results,
 * fully classified tickets, and dashboard insights data.
 */

/**
 * Represents a raw ticket submitted by a user.
 * This interface captures the initial data provided before AI processing.
 */
export interface Ticket {
  /** Unique identifier for the ticket */
  id: string;
  /** Brief summary of the issue */
  title: string;
  /** Detailed explanation of the problem */
  description: string;
  /** Name of the user submitting the ticket */
  user_name: string;
  /** Email address of the user */
  user_email: string;
  /** Timestamp when the ticket was created */
  created_at: string;
  /** The priority level of the ticket */
  priority?: "Low" | "Medium" | "High";
  /** The current status of the ticket */
  status?: "Open" | "In Progress" | "Resolved";
  /** Optional category selected by the user */
  category?: string; // Optional for now until classified
  /** Optional urgency level selected by the user */
  urgency?: string; // User might skip this
  /** Optional file attachment */
  attachment?: File | null;
}

/**
 * Represents the AI's analysis and classification of a ticket.
 * Derived from processing the raw ticket data using the Claude API.
 */
export interface AIClassification {
  /** The specific technical category determined by AI */
  category: 'Network' | 'Security' | 'Hardware' | 'Application' | 'Infrastructure' | 'Other';
  /** The priority level assigned based on urgency and impact */
  priority: 'Low' | 'Medium' | 'High';
  /** Indicates if the ticket poses a risk to Service Level Agreements */
  sla_risk: boolean;
  /** The team or group best suited to resolve this issue */
  resolver_group: string;
  /** Probability (0-100) that this ticket is a duplicate of an existing one */
  duplicate_probability: number;
  /** Explanation of why the AI made these classification decisions */
  reasoning: string;
  /** Confidence score (0-100) of the overall classification */
  confidence_score: number;
  /** List of key phrases or factors that influenced the decision */
  key_factors: string[];
}

/**
 * Represents a fully processed ticket, combining the raw user input
 * with the AI-generated classification and analysis.
 */
export interface ClassifiedTicket {
  /** The original raw ticket data */
  ticket: Ticket;
  /** The AI analysis results */
  classification: AIClassification;
  /** Timestamp when the analysis was performed */
  analyzed_at: Date;
  /** List of IDs for tickets identified as similar or duplicates */
  similar_tickets?: string[];
}

/**
 * specific metrics and aggregated data for the insights dashboard.
 * Used for visualizing ticket trends and AI performance.
 */
export interface InsightsData {
  /** Total number of tickets processed */
  total_tickets: number;
  /** Count of tickets classified as High priority */
  high_priority_count: number;
  /** Percentage of tickets properly identified as SLA risks */
  sla_risk_percentage: number;
  /** Number of identified groups of duplicate tickets */
  duplicate_clusters: number;
  /** Distribution of tickets across different categories */
  category_distribution: Record<string, number>;
  /** Breakdown of tickets by priority level */
  priority_breakdown: Record<string, number>;
}
