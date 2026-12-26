export type OpportunityTrack = "paid_task" | "free_bridge";

export interface MatchScoreDTO {
  score: number | null;
  is_provisional: boolean;
  scoringVersion: string;
}

export interface WebhookEventDTO {
  provider_event_id: string;
}

export interface NotificationDTO {
  dedupe_key: string;
}
