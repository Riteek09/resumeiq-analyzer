import { motion } from "motion/react";
import { FileText, Cpu, Target, Award } from "lucide-react";
import { cn } from "../../lib/utils";

export default function Hero({ onGetStarted, onTryDemo }: { onGetStarted: () => void; onTryDemo: () => void }) {
  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-primary/5 via-transparent to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-wider mb-8 backdrop-blur-sm">
          <Award className="w-3 h-3" />
          <span>v2.0 Neural Engine Deployment</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
          Future-Proof Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">Career.</span>
        </h1>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          AI-powered ATS scoring and personalized job matching for high-performance roles. 
          Get instant architectural insights into your professional profile.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            id="cta-upload"
            onClick={onGetStarted}
            className="premium-button text-sm px-10"
          >
            Choose File / Analyze
          </button>
          <button 
            id="cta-demo"
            onClick={onTryDemo}
            className="secondary-button py-3 px-8 rounded-xl"
          >
            Try Architecture Demo
          </button>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <div className="hidden lg:block absolute top-[20%] right-[10%] animate-float">
        <div className="glass-card p-6 rounded-2xl rotate-6">
          <Cpu className="text-brand-primary w-8 h-8 mb-4" />
          <div className="h-2 w-24 bg-brand-primary/20 rounded mb-2" />
          <div className="h-2 w-16 bg-brand-primary/10 rounded" />
        </div>
      </div>
      <div className="hidden lg:block absolute bottom-[20%] left-[10%] animate-float delay-700">
        <div className="glass-card p-6 rounded-2xl -rotate-12">
          <Target className="text-brand-secondary w-8 h-8 mb-4" />
          <div className="h-2 w-20 bg-brand-secondary/20 rounded mb-2" />
          <div className="h-2 w-12 bg-brand-secondary/10 rounded" />
        </div>
      </div>
    </div>
  );
}
