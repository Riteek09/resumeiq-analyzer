import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "motion/react";
import { Upload, X, Loader2, FileCheck } from "lucide-react";
import { cn } from "../../lib/utils";

interface UploadBoxProps {
  onUpload: (file: File) => void;
  isAnalyzing: boolean;
}

export default function UploadBox({ onUpload, isAnalyzing }: UploadBoxProps) {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    multiple: false,
    disabled: isAnalyzing,
  } as any);

  const handleAnalyze = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-20">
      <motion.div
        layout
        {...({
          className: cn(
            "glass-card p-12 rounded-[2rem] text-center transition-all duration-300 relative overflow-hidden",
            isDragActive ? "border-brand-primary scale-[1.02] bg-brand-primary/5" : "border-white/10"
          ),
        } as any)}
      >
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              {...getRootProps()}
              className="cursor-pointer group"
            >
              <input {...getInputProps()} id="resume-input" />
              <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary/20 transition-colors">
                <Upload className="w-8 h-8 text-brand-primary group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-2">Drop your resume</h3>
              <p className="text-slate-400 mb-8">Support PDF and DOCX files. Size up to 10MB.</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-300">
                Browse Files
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                <FileCheck className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-medium mb-1 truncate max-w-xs">{file.name}</h3>
              <p className="text-slate-400 mb-8">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              
              <div className="flex gap-4">
                <button
                  id="btn-analyze"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="premium-button flex items-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Begin Full Analysis"
                  )}
                </button>
                <button
                  id="btn-remove"
                  onClick={() => setFile(null)}
                  disabled={isAnalyzing}
                  className="p-3 rounded-full hover:bg-white/5 transition-colors border border-white/10 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isAnalyzing && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary"
          />
        )}
      </motion.div>

      {/* Upload Progress Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 flex justify-center gap-12"
      >
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-2 h-2 rounded-full bg-brand-primary" />
          <span className="text-sm font-medium">Neural Extraction</span>
        </div>
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-2 h-2 rounded-full bg-brand-secondary" />
          <span className="text-sm font-medium">ATS Scoring</span>
        </div>
        <div className="flex items-center gap-3 text-slate-500">
          <div className="w-2 h-2 rounded-full bg-brand-accent" />
          <span className="text-sm font-medium">Job Matching</span>
        </div>
      </motion.div>
    </div>
  );
}
