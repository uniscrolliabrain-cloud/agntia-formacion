import {z} from "zod";
const ref=z.string().trim().min(1).max(256);
export const curriculumSchema=z.object({curriculumRef:ref,revisionRef:ref,lessons:z.array(z.object({id:ref,objective:ref,criterion:ref,prerequisites:z.array(ref).max(100),contentRefs:z.array(ref).max(100),practiceRef:ref.optional(),minutes:z.number().int().min(1).max(1440)}).strict()).min(1).max(500)}).strict();
export function prepareCurriculum(raw:unknown){
 const x=curriculumSchema.parse(raw),index=new Map(x.lessons.map(l=>[l.id,l]));
 if(index.size!==x.lessons.length)throw Error("DUPLICATE_LESSON");
 const visiting=new Set<string>(),done=new Set<string>(),order:string[]=[];
 function visit(id:string){if(done.has(id))return;if(visiting.has(id))throw Error("PREREQUISITE_CYCLE");const l=index.get(id);if(!l)throw Error("UNKNOWN_PREREQUISITE");visiting.add(id);for(const p of l.prerequisites)visit(p);visiting.delete(id);done.add(id);order.push(id);}
 for(const l of x.lessons)visit(l.id);
 const missing=x.lessons.filter(l=>!l.contentRefs.length||!l.practiceRef).map(l=>l.id);
 return {...x,order,missing,plannedMinutes:x.lessons.reduce((s,l)=>s+l.minutes,0),state:missing.length?"needs_input":"review_required",authorizesEnrollment:false as const};
}
export const assessmentSchema=z.object({attemptRef:ref,rubricRevisionRef:ref,criteria:z.array(z.object({id:ref,weight:z.number().int().min(1).max(10000),status:z.enum(["met","not_met","unknown"]),evidenceRef:ref.optional()}).strict()).min(1).max(200)}).strict();
export function prepareAssessment(raw:unknown){
 const x=assessmentSchema.parse(raw);
 if(new Set(x.criteria.map(c=>c.id)).size!==x.criteria.length)throw Error("DUPLICATE_CRITERION");
 const total=x.criteria.reduce((s,c)=>s+c.weight,0);
 if(total!==10000)throw Error("INVALID_WEIGHT_TOTAL");
 const missing=x.criteria.filter(c=>c.status==="unknown"||!c.evidenceRef).map(c=>c.id);
 return {attemptRef:x.attemptRef,rubricRevisionRef:x.rubricRevisionRef,missing,proposedScoreBasisPoints:missing.length?null:x.criteria.reduce((s,c)=>s+(c.status==="met"?c.weight:0),0),state:missing.length?"review_blocked":"teacher_review_required",officialGrade:false as const,credentialIssued:false as const};
}
