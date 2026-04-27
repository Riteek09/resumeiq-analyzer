import { ResumeAnalysis } from "../types";

type SkillRule = {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Cloud" | "DevOps" | "Data" | "Soft Skills";
  keywords: string[];
};

const SKILL_RULES: SkillRule[] = [
  { name: "HTML", category: "Frontend", keywords: ["html"] },
  { name: "CSS", category: "Frontend", keywords: ["css", "tailwind", "bootstrap"] },
  { name: "JavaScript", category: "Frontend", keywords: ["javascript", "js"] },
  { name: "TypeScript", category: "Frontend", keywords: ["typescript", "ts"] },
  { name: "React", category: "Frontend", keywords: ["react", "next.js", "nextjs"] },
  { name: "Node.js", category: "Backend", keywords: ["node", "node.js", "express"] },
  { name: "Python", category: "Backend", keywords: ["python", "flask", "django", "fastapi"] },
  { name: "Java", category: "Backend", keywords: ["java", "spring boot", "spring"] },
  { name: "C++", category: "Backend", keywords: ["c++", "cpp"] },
  { name: "SQL", category: "Database", keywords: ["sql", "mysql", "postgresql", "postgres"] },
  { name: "MongoDB", category: "Database", keywords: ["mongodb", "mongo"] },
  { name: "AWS", category: "Cloud", keywords: ["aws", "ec2", "s3", "lambda"] },
  { name: "Docker", category: "DevOps", keywords: ["docker", "container"] },
  { name: "Kubernetes", category: "DevOps", keywords: ["kubernetes", "k8s", "minikube"] },
  { name: "CI/CD", category: "DevOps", keywords: ["ci/cd", "jenkins", "github actions", "pipeline"] },
  { name: "Excel", category: "Data", keywords: ["excel", "pivot", "vlookup", "xlookup"] },
  { name: "Power BI", category: "Data", keywords: ["power bi", "powerbi", "dashboard"] },
  { name: "Machine Learning", category: "Data", keywords: ["machine learning", "ml", "deep learning"] },
  { name: "Communication", category: "Soft Skills", keywords: ["communication", "presentation", "client"] },
  { name: "Leadership", category: "Soft Skills", keywords: ["leadership", "team lead", "managed", "coordinated"] },
];

const ROLE_PROFILES = [
  {
    role: "Frontend Developer",
    required: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
    jobs: ["Frontend Developer", "React Developer", "UI Engineer"],
  },
  {
    role: "Full Stack Developer",
    required: ["React", "Node.js", "Python", "SQL", "MongoDB", "Docker"],
    jobs: ["Full Stack Developer", "Software Engineer", "Product Engineer"],
  },
  {
    role: "DevOps Engineer",
    required: ["AWS", "Docker", "Kubernetes", "CI/CD", "Python"],
    jobs: ["DevOps Engineer", "Cloud Engineer", "Site Reliability Engineer"],
  },
  {
    role: "Data Analyst",
    required: ["SQL", "Excel", "Power BI", "Python"],
    jobs: ["Data Analyst", "Business Analyst", "Reporting Analyst"],
  },
];

const cleanText = (text: string) => text.toLowerCase().replace(/\s+/g, " ").trim();

const containsAny = (text: string, keywords: string[]) =>
  keywords.some((keyword) => new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text));

const clamp = (value: number, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(value)));

function detectSkills(text: string) {
  return SKILL_RULES.filter((rule) => containsAny(text, rule.keywords));
}

function detectBestRole(skills: string[]) {
  const scored = ROLE_PROFILES.map((profile) => {
    const matched = profile.required.filter((skill) => skills.includes(skill)).length;
    return { ...profile, matched, ratio: matched / profile.required.length };
  }).sort((a, b) => b.ratio - a.ratio);

  return scored[0] ?? ROLE_PROFILES[1];
}

function createRecommendations(roleProfile: (typeof ROLE_PROFILES)[number], skills: string[]) {
  return roleProfile.jobs.map((role, index) => {
    const requiredSkills = roleProfile.required.slice(0, 4);
    const matched = requiredSkills.filter((skill) => skills.includes(skill)).length;
    return {
      role,
      company: ["TechNova Solutions", "CloudBridge Labs", "DataSprint Systems"][index] ?? "NextHire Labs",
      matchPercentage: clamp(58 + matched * 9 + (3 - index) * 4),
      requiredSkills,
      description: `Suitable for candidates with strengths in ${requiredSkills.slice(0, 3).join(", ")} and practical project experience.`,
    };
  });
}

function buildSkillDistribution(skillRules: SkillRule[]) {
  const grouped = skillRules.reduce<Record<string, number>>((acc, skill) => {
    acc[skill.category] = (acc[skill.category] ?? 0) + 1;
    return acc;
  }, {});

  const total = Math.max(skillRules.length, 1);
  return Object.entries(grouped).map(([name, count]) => ({
    name,
    value: Math.round((count / total) * 100),
  }));
}

function countPattern(text: string, pattern: RegExp) {
  return (text.match(pattern) ?? []).length;
}

export async function analyzeResume(resumeText: string): Promise<ResumeAnalysis> {
  const text = cleanText(resumeText);
  if (!text || text.length < 40) {
    throw new Error("Resume text is too short. Please upload a readable PDF resume.");
  }

  const detectedSkillRules = detectSkills(text);
  const skills = detectedSkillRules.map((skill) => skill.name);
  const roleProfile = detectBestRole(skills);
  const missingSkills = roleProfile.required.filter((skill) => !skills.includes(skill));

  const hasEmail = /[\w.-]+@[\w.-]+\.[a-z]{2,}/i.test(resumeText);
  const hasPhone = /(?:\+?\d[\d\s-]{8,}\d)/.test(resumeText);
  const hasProjects = /project|projects|portfolio|github|deployed|deployment/i.test(resumeText);
  const hasEducation = /education|degree|b\.tech|btech|college|university|school/i.test(resumeText);
  const hasExperience = /experience|internship|intern|worked|employment|professional/i.test(resumeText);
  const metricCount = countPattern(resumeText, /\b\d+%|\b\d+\+|\b\d+\s*(users|clients|projects|months|years|requests|records)\b/gi);

  const score = clamp(
    35 +
      skills.length * 4 +
      (hasEmail ? 6 : 0) +
      (hasPhone ? 5 : 0) +
      (hasProjects ? 10 : 0) +
      (hasEducation ? 8 : 0) +
      (hasExperience ? 10 : 0) +
      Math.min(metricCount * 4, 12) -
      missingSkills.length * 3
  );

  const tips = [
    metricCount === 0 ? "Add measurable impact such as percentages, counts, performance improvement, or user numbers." : "Keep the quantified achievements visible near your strongest work experience.",
    missingSkills.length > 0 ? `Add or strengthen these role-relevant skills: ${missingSkills.slice(0, 4).join(", ")}.` : "Your technical skill coverage is strong; organize it into clear categories.",
    hasProjects ? "Add live links or GitHub links for your best projects." : "Add 2-3 project entries with problem, technology stack, and outcome.",
    hasExperience ? "Rewrite experience bullets using action verbs and business impact." : "Include internships, freelance work, academic projects, or open-source work as experience.",
    "Keep the resume ATS-friendly with standard headings, simple formatting, and consistent date style.",
  ];

  return {
    score,
    skills: skills.length ? skills : ["Communication", "Problem Solving"],
    missingSkills,
    detectedRole: roleProfile.role,
    summary: `The resume appears aligned with a ${roleProfile.role} profile. It shows ${skills.length} relevant skill signals and ${hasProjects ? "includes" : "should include"} project evidence to strengthen recruiter confidence.`,
    improvementTips: tips,
    recommendations: createRecommendations(roleProfile, skills),
    skillsDistribution: buildSkillDistribution(detectedSkillRules.length ? detectedSkillRules : SKILL_RULES.slice(-2)),
    radarData: [
      { subject: "Technical", A: clamp(45 + skills.length * 6), fullMark: 100 },
      { subject: "Soft Skills", A: containsAny(text, ["communication", "leadership", "team"]) ? 75 : 55, fullMark: 100 },
      { subject: "Education", A: hasEducation ? 80 : 50, fullMark: 100 },
      { subject: "Projects", A: hasProjects ? 85 : 45, fullMark: 100 },
      { subject: "Experience", A: hasExperience ? 78 : 48, fullMark: 100 },
    ],
  };
}
