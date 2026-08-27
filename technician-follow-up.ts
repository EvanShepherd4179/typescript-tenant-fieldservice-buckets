export type WorkOrderPhoto = { key: string; capturedBy: string };
export type FollowUp = { status: "follow-up" | "ready"; reason: string };
export function decideTechnicianFollowUp(status: "dispatched" | "on_site" | "complete", photos: WorkOrderPhoto[]): FollowUp {
  if (status !== "complete" && photos.length === 0) return { status: "follow-up", reason: "Add at least one work-order photo before closing the visit." };
  return { status: "ready", reason: "The dispatch record has the evidence needed for the next lesson in the service workflow." };
}
