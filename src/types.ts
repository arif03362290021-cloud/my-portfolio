export interface PersonalInfo {
  name: string;
  fatherName: string;
  university: string;
  degree: string;
  semesterCompleted: string;
  registrationNo: string;
  primaryLocation: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  interests: string[];
  careerObjective: string;
}

export interface Course {
  name: string;
  category: "AI & Tech" | "Core CS & Math" | "General & Business";
  description: string;
  keyTopics: string[];
  relevanceToAI: string;
}

export interface Certification {
  title: string;
  issuer: string;
  description: string;
  skillsVerified: string[];
  verifyUrl?: string;
  date?: string;
  credentialId?: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: "Advanced" | "Intermediate" | "Learning";
    percentage: number;
    description: string;
  }[];
}
