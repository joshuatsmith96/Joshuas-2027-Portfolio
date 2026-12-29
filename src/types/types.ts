import type { ReactNode } from "react";

export interface SkillType {
  area: string;
  skills: string[];
}

export interface ProjectType {
  title: string;
  description: string;
  tags: string[];
  picture: ReactNode;
  caseStudy: string;
  site?: string;
}

export interface JobType {
  company: string;
  dates: string;
  role: string;
  summary: string;
}

export interface CaseStudyType {
  name: string;
  intro: string;
  site?: string;
  screenshot: ReactNode;
  steps: { title: string; text: string }[];
  features: { title: string; text: string }[];
  reason: string;
  photo: ReactNode;
  questions: { question: string; answer: string }[];
  stack: SkillType[];
}
