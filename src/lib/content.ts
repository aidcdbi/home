import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string(), title: z.string(), summary: z.string(), theme: z.string(),
  status: z.enum(["Ongoing", "Completed", "Pilot"]), year: z.number(),
  technology: z.array(z.string()), sample: z.boolean().default(true),
});

export type Project = z.infer<typeof projectSchema>;

export const projects: Project[] = [
  projectSchema.parse({ slug:"telecom-ai-pilot", title:"Applied AI for Telecoms — Sample", summary:"A clearly marked sample project exploring responsible AI use in telecom operations.", theme:"Applied AI for Telecoms", status:"Pilot", year:2026, technology:["Data analysis","Machine learning"], sample:true }),
  projectSchema.parse({ slug:"nigerian-language-nlp", title:"Nigerian Language NLP — Sample", summary:"A placeholder research programme for Nigerian-language language technology.", theme:"NLP for Nigerian Languages", status:"Ongoing", year:2026, technology:["NLP","Speech"], sample:true }),
  projectSchema.parse({ slug:"ai-policy-lab", title:"AI Policy and Governance — Sample", summary:"A sample project outline for policy research and stakeholder engagement.", theme:"AI Policy and Governance", status:"Ongoing", year:2026, technology:["Policy","Data governance"], sample:true }),
];

export const publications = [
  { slug:"placeholder-policy-brief", title:"AI Governance in Nigeria — Placeholder Policy Brief", type:"Policy Brief", year:2026, citation:"Digital Bridge Institute. (2026). AI Governance in Nigeria [Sample publication].", sample:true },
  { slug:"placeholder-data-report", title:"Telecom AI Readiness — Placeholder Report", type:"Report", year:2026, citation:"AI Development Centre. (2026). Telecom AI Readiness [Sample report].", sample:true },
  { slug:"placeholder-dataset", title:"Nigerian Language Dataset — Placeholder Dataset", type:"Dataset", year:2026, citation:"AI Development Centre. (2026). Nigerian Language Dataset [Sample dataset].", sample:true },
];

export const team = [
  { name:"Leadership Placeholder", role:"Centre Director", group:"Leadership", area:"AI Strategy" },
  { name:"Governance Placeholder", role:"Programme Lead", group:"Leadership", area:"AI Policy" },
  { name:"Researcher Placeholder 1", role:"Research Fellow", group:"Researchers", area:"Telecoms" },
  { name:"Researcher Placeholder 2", role:"Research Fellow", group:"Researchers", area:"NLP" },
  { name:"Engineer Placeholder", role:"AI Engineer", group:"Engineers", area:"Data Infrastructure" },
  { name:"Fellow Placeholder", role:"Research Fellow / Intern", group:"Fellows/Interns", area:"Computer Vision" },
];

export const news = [
  { slug:"centre-launch-update", title:"AIDC programme update — Placeholder", category:"Latest", date:"26.11.2026", excerpt:"A clearly marked sample update from the AI Development Centre." },
  { slug:"research-seminar", title:"Research seminar — Placeholder", category:"Events", date:"01.12.2026", excerpt:"A sample event notice for a future centre seminar." },
  { slug:"partnership-call", title:"Collaboration call — Placeholder", category:"Latest", date:"05.12.2026", excerpt:"A sample call for academic and industry collaboration." },
];
