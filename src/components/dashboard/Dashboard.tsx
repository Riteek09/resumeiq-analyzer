import { motion } from "motion/react";
import { CheckCircle2, AlertCircle, Briefcase, TrendingUp, Lightbulb, User } from "lucide-react";
import { ResumeAnalysis } from "../../types";
import ScoreCircle from "./ScoreCircle";
import AnalysisCharts from "./AnalysisCharts";
import { cn } from "../../lib/utils";

interface DashboardProps {
  analysis: ResumeAnalysis;
  onReset: () => void;
}

export default function Dashboard({ analysis, onReset }: DashboardProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-8 mb-12"
      >
        {/* Left Col: Main Score & Profile */}
        <div className="lg:w-1/3 flex flex-col gap-8">
          <div className="glass-card p-10 rounded-[2.5rem] flex flex-col items-center flex-1">
            <h2 className="text-2xl font-display font-semibold mb-8 self-start">ATS Performance</h2>
            <ScoreCircle score={analysis.score} />
            <div className="mt-8 text-center">
              <p className="text-slate-400 text-sm mb-2">Primary Match</p>
              <h3 className="text-2xl font-display font-bold text-white">{analysis.detectedRole}</h3>
            </div>
            <button
              onClick={onReset}
              className="mt-12 text-sm text-slate-500 hover:text-white transition-colors flex items-center gap-2"
            >
              Analyze another resume
            </button>
          </div>
          
          <div className="glass-card p-10 rounded-[2.5rem]">
            <h3 className="text-xl font-display font-semibold mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-brand-primary" />
              Professional Summary
            </h3>
            <p className="text-slate-400 leading-relaxed italic">
              "{analysis.summary}"
            </p>
          </div>
        </div>

        {/* Right Col: Skills & Progress */}
        <div className="lg:w-2/3 flex flex-col gap-8">
          <div className="glass-card p-10 rounded-[2.5rem]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <h3 className="text-xl font-display font-semibold">Detected Core Competencies</h3>
              <div className="flex gap-4">
                <span className="text-[10px] text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded uppercase font-bold tracking-widest">
                  {analysis.skills.length} Found
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-10">
              {analysis.skills.map((skill, i) => (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={skill}
                  className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs text-white"
                >
                  {skill}
                </motion.span>
              ))}
              {analysis.missingSkills.map((skill, i) => (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (analysis.skills.length + i) * 0.05 }}
                  key={skill}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3 mb-4 text-brand-primary">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-semibold">Top Strengths</span>
                  </div>
                  <ul className="space-y-2">
                    {analysis.skills.slice(0, 3).map(s => (
                      <li key={s} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
               </div>
               <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3 mb-4 text-brand-secondary">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-semibold">Critical Gaps</span>
                  </div>
                  <ul className="space-y-2">
                    {analysis.missingSkills.slice(0, 3).map(s => (
                      <li key={s} className="flex items-center gap-2 text-sm text-slate-300">
                        <AlertCircle className="w-4 h-4 text-red-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
               </div>
            </div>
          </div>

          <AnalysisCharts 
            barData={analysis.skillsDistribution} 
            radarData={analysis.radarData} 
          />
        </div>
      </motion.div>

      {/* Suggested Jobs */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-4">
          <Briefcase className="w-8 h-8 text-brand-accent" />
          Neural Job Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analysis.recommendations.map((job, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={job.role + job.company}
              className="glass-card p-8 rounded-[2rem] hover:border-brand-primary/50 transition-colors group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-xl font-bold mb-1">{job.role}</h4>
                  <p className="text-slate-500 text-sm">{job.company}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-xs font-bold">
                  {job.matchPercentage}% Match
                </div>
              </div>
              <p className="text-slate-400 text-sm line-clamp-3 mb-6">
                {job.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {job.requiredSkills.slice(0, 3).map(skill => (
                  <span key={skill} className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-2 py-1 rounded border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>
              <button id={`apply-${i}`} className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-medium text-sm group-hover:bg-brand-primary group-hover:border-brand-primary group-hover:text-white">
                Apply via AI Intelligence
              </button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Improvement Tips */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card p-12 rounded-[3rem]"
      >
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 rounded-2xl bg-brand-primary/20">
            <Lightbulb className="w-8 h-8 text-brand-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold">Strategic Improvements</h2>
            <p className="text-slate-500">Expert tips to bypass ATS filters and reach human recruiters.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {analysis.improvementTips.map((tip, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-2xl font-display font-bold text-brand-secondary/30">0{i+1}</span>
              <p className="text-slate-300 leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
