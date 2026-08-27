import { decideTechnicianFollowUp } from "./technician-follow-up.ts";
const result = decideTechnicianFollowUp("on_site", []);
if (result.status !== "follow-up") throw new Error("An on-site visit without photos needs follow-up.");
if (!result.reason.includes("photo")) throw new Error("The decision should name the missing evidence.");
const complete = decideTechnicianFollowUp("complete", []);
if (complete.status !== "ready") throw new Error("A completed work order is ready for the next step.");
console.log("technician follow-up decision: passed");
