import { motion } from "motion/react";
import { Award } from "lucide-react";

export function Certificate() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-brand-900/30 text-brand-300 text-sm font-medium border border-brand-500/20 backdrop-blur-sm shadow-inner mb-6">
            <Award className="w-4 h-4" />
            <span>Official Certification</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-wide">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">Credentials</span>
          </h1>
          <p className="text-surface-300 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
            She Can Foundation is proudly registered under the Indian Society Act XXI of 1860, 
            committing to transparency and proper governance in all our initiatives.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full"
        >
          {/* Glowing orb behind the certificate */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-surface-600 rounded-[2rem] blur-2xl opacity-20 pointer-events-none" />
          
          <div className="relative backdrop-blur-xl bg-surface-900/40 rounded-[2xl] shadow-2xl p-6 md:p-8 border border-white/10 flex flex-col items-center group">
            
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 mx-[1px] mt-[1px] rounded-[calc(2rem-1px)] pointer-events-none" />

            <div className="w-full rounded-xl overflow-hidden bg-surface-950/50 border border-surface-700/50 shadow-inner relative z-10 flex items-center justify-center min-h-[400px]">
              {/* Display certificate image */}
              <img 
                src="/certificate.png" 
                alt="She Can Foundation Society Registration Certificate" 
                className="w-full max-w-3xl h-auto object-contain rounded-lg shadow-lg group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = document.getElementById('cert-fallback');
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              
              {/* Fallback if image not uploaded yet */}
              <div id="cert-fallback" className="hidden flex-col items-center justify-center text-center p-8">
                <Award className="w-16 h-16 text-surface-700 mb-4" />
                <h3 className="text-xl font-serif text-surface-400 mb-2">Certificate Image Not Found</h3>
                <p className="text-surface-500 text-sm font-light max-w-md">
                  Please upload the certificate image as <code className="bg-surface-800 px-1 py-0.5 rounded text-brand-300">certificate.png</code> in the public folder to display it here.
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
