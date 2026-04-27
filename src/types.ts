export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'tool';
}

export interface JobRecommendation {
  role: string;
  company: string;
  matchPercentage: number;
  requiredSkills: string[];
  description: string;
}

export interface ResumeAnalysis {
  score: number;
  skills: string[];
  missingSkills: string[];
  detectedRole: string;
  summary: string;
  improvementTips: string[];
  recommendations: JobRecommendation[];
  skillsDistribution: { name: string; value: number }[];
  radarData: { subject: string; A: number; fullMark: number }[];
}
