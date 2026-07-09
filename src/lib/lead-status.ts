export const leadStatuses = [
  "new",
  "contacted",
  "scheduled",
  "completed",
  "cancelled",
] as const;

export type LeadStatus = (typeof leadStatuses)[number];
