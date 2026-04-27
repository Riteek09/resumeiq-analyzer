import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import Hero from "./components/landing/Hero";
import UploadBox from "./components/upload/UploadBox";
import Dashboard from "./components/dashboard/Dashboard";
import SignIn from "./components/auth/SignIn";
import { analyzeResume } from "./services/resumeAnalyzer";
import { extractTextFromPDF } from "./lib/pdf";
import { ResumeAnalysis } from "./types";
import { Brain, ShieldCheck, Zap, Briefcase } from "lucide-react";

export default function App() {
  const [view, setView] = useState<'hero' | 'upload' | 'dashboard' | 'signin'>('hero');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Check if user is already signed in on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    const savedSignedIn = localStorage.getItem("isSignedIn");
    if (savedEmail && savedSignedIn === "true") {
      setIsSignedIn(true);
      setUserEmail(savedEmail);
    }
  }, []);

  const handleSignIn = (email: string) => {
    setIsSignedIn(true);
    setUserEmail(email);
    setView('upload');
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setUserEmail(null);
    setAnalysis(null);
    localStorage.removeItem("userEmail");
    localStorage.removeItem("isSignedIn");
    setView('hero');
  };

  const handleUpload = async (file: File) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      let text = "";
      if (file.type === "application/pdf") {
        text = await extractTextFromPDF(file);
      } else {
        // Simple mock text for DOCX for the demo if user uploads it
        text = "Experienced software engineer with experience in React, Node.js, and Cloud infrastructure.";
      }
      
      const result = await analyzeResume(text);
      setAnalysis(result);
      setView('dashboard');
      
      if (result.score > 70) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22d3ee', '#9333ea', '#06b6d4']
        });
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Analysis failed unexpectedly.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTryDemo = () => {
    const sampleData: ResumeAnalysis = {
      score: 85,
      skills: ["React.js", "Node.js", "AWS Architecture", "TypeScript", "System Design", "CI/CD", "PostgreSQL"],
      missingSkills: ["Docker", "Kubernetes", "Redis"],
      detectedRole: "Senior Fullstack Engineer",
      summary: "Highly skilled product engineer with a focus on building scalable web architectures and robust backend systems. Proven track record in cloud-native deployments.",
      improvementTips: [
        "Include more concrete metrics in your experience bullet points.",
        "Highlight your leadership roles in recent cross-functional projects.",
        "Add 'Infrastructure as Code' to boost matching for enterprise roles.",
        "Quantify your impact on system performance and load times.",
        "Ensure consistent date formatting throughout the document."
      ],
      recommendations: [
        {
          role: "Sr. Product Engineer",
          company: "Linear",
          matchPercentage: 94,
          requiredSkills: ["React", "TypeScript", "Product Design"],
          description: "Help us shape the future of project management tools with high-performance UI and resilient systems."
        },
        {
          role: "Fullstack Developer",
          company: "Vercel",
          matchPercentage: 88,
          requiredSkills: ["Next.js", "Node.js", "Edge Computing"],
          description: "Build the framework for the modern web and improve the developer experience globally."
        },
        {
          role: "Platform Architect",
          company: "Stripe",
          matchPercentage: 72,
          requiredSkills: ["AWS", "System Design", "Scalability"],
          description: "Design and maintain high-volume payment processing pipelines and distributed infrastructure."
        }
      ],
      skillsDistribution: [
        { name: "Frontend", value: 45 },
        { name: "Backend", value: 35 },
        { name: "Cloud", value: 20 }
      ],
      radarData: [
        { subject: "Technical", A: 95, fullMark: 100 },
        { subject: "Soft Skills", A: 75, fullMark: 100 },
        { subject: "Education", A: 85, fullMark: 100 },
        { subject: "Leadership", A: 70, fullMark: 100 },
        { subject: "Experience", A: 90, fullMark: 100 }
      ]
    };
    setAnalysis(sampleData);
    setView('dashboard');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22d3ee', '#9333ea', '#06b6d4']
    });
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-brand-primary/30 selection:text-white">
      {/* Navigation */}
      <nav className="h-16 px-8 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-black/20 shrink-0 sticky top-0 z-50">
        <div 
          onClick={() => setView('hero')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-brand-secondary to-brand-primary rounded-lg flex items-center justify-center font-bold text-black">
            <Brain className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase">
            RESUME<span className="text-brand-primary font-normal">IQ</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <a href="#" className="text-brand-primary">Analyzer</a>
          <div className="h-4 w-px bg-white/20"></div>
          {isSignedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-slate-300">{userEmail}</span>
              <button 
                onClick={handleSignOut}
                className="secondary-button whitespace-nowrap"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setView('signin')}
              className="secondary-button whitespace-nowrap"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          {view === 'signin' && (
            <SignIn 
              onSignIn={handleSignIn}
              onBackToHome={() => setView('hero')}
            />
          )}

          {view === 'hero' && (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Hero 
                onGetStarted={() => {
                  if (isSignedIn) {
                    setView('upload');
                  } else {
                    setView('signin');
                  }
                }}
                onTryDemo={handleTryDemo}
              />
              
              {/* Feature Grid */}
              <section className="max-w-7xl mx-auto px-4 py-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-card p-10 rounded-[2.5rem] hover:border-brand-primary/30 transition-colors">
                  <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck className="text-brand-primary w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">ATS Guard</h3>
                  <p className="text-slate-500 leading-relaxed">
                    Our neural algorithms simulate top-tier applicant tracking systems to ensure your resume never gets filtered out.
                  </p>
                </div>
                <div className="glass-card p-10 rounded-[2.5rem] hover:border-brand-secondary/30 transition-colors">
                  <div className="w-12 h-12 bg-brand-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                    <Zap className="text-brand-secondary w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">Instant Insight</h3>
                  <p className="text-slate-500 leading-relaxed">
                    Get clear, actionable feedback on your skills, experience, and formatting in less than 5 seconds.
                  </p>
                </div>
                <div className="glass-card p-10 rounded-[2.5rem] hover:border-brand-accent/30 transition-colors">
                  <div className="w-12 h-12 bg-brand-accent/20 rounded-2xl flex items-center justify-center mb-6">
                    <Briefcase className="text-brand-accent w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">Smart Matching</h3>
                  <p className="text-slate-500 leading-relaxed">
                    Discover high-paying opportunities that perfectly align with your current skill profile and career goals.
                  </p>
                </div>
              </section>
            </motion.div>
          )}

          {view === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center min-h-[80vh]"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Upload Resume</h2>
              <p className="text-slate-500 mb-12">Select your resume file to let the AI agent analyze your potential.</p>
              
              {error && (
                <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3">
                  <AlertCircle className="w-5 h-5" />
                  {error}
                </div>
              )}
              
              <UploadBox onUpload={handleUpload} isAnalyzing={isAnalyzing} />
              
              <button 
                onClick={() => setView('hero')}
                className="mt-8 text-slate-500 hover:text-white transition-colors"
              >
                ← Back to landing
              </button>
            </motion.div>
          )}

          {view === 'dashboard' && analysis && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Dashboard analysis={analysis} onReset={() => setView('upload')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Bottom Status */}
      <div className="h-10 px-8 flex items-center bg-brand-secondary/10 border-t border-brand-secondary/20 gap-3 shrink-0">
        <div className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse"></div>
        <span className="text-[10px] font-medium text-brand-secondary/80 uppercase tracking-widest leading-none">
          Resume Intelligence Active • ATS Scoring Engine • Career Match Mode
        </span>
      </div>
    </div>
  );
}

function AlertCircle({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
