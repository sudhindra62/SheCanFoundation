import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const schema = z.object({
  name: z.string().min(2, "Name is required (at least 2 characters)"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters long").max(1000, "Message is too long"),
});

type FormData = z.infer<typeof schema>;

export function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      setIsSuccess(true);
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        
        {/* Left column: Hero content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 relative"
        >
          {/* Logo Watermark / Background overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md opacity-[0.03] pointer-events-none -z-10 blend-screen">
            <img 
              src="/logo.png" 
              alt="She Can Foundation Logo Background" 
              className="w-full h-auto object-contain blur-[2px]"
              onError={(e) => {
                // If the user hasn't uploaded it yet, hide the broken image icon
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-900/30 text-brand-300 text-sm font-medium border border-brand-500/20 backdrop-blur-sm shadow-inner mt-4 md:mt-0">
            <Sparkles className="w-4 h-4" />
            <span>Empowering Women, Shaping the Future</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
            Let's Make a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500 block mt-2 pb-2">Difference Together.</span>
          </h1>
          <p className="text-lg text-surface-300 leading-relaxed max-w-lg font-light">
            Whether you want to volunteer, partner with us, or learn more about our programs, we'd love to hear from you. Drop us a message and our team will get back to you shortly.
          </p>
        </motion.div>

        {/* Right column: Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          {/* Glowing orb behind the form */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-surface-600 rounded-[2rem] blur-2xl opacity-20" />
          
          <div className="relative backdrop-blur-xl bg-surface-900/40 rounded-[2rem] shadow-2xl p-8 md:p-10 border border-white/10">
            <h2 className="text-3xl font-serif text-white mb-8 flex items-center gap-3">
              Get in Touch
            </h2>
            
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="bg-green-900/20 border border-green-500/30 text-green-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 backdrop-blur-md"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-medium tracking-wide">Form Submitted Successfully</h3>
                  <p className="text-green-200/70 text-sm font-light">
                    Thank you for reaching out. We will be in touch soon!
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 px-6 py-2.5 bg-green-600/20 border border-green-500/30 text-green-300 rounded-xl text-sm font-medium hover:bg-green-600/30 transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)} 
                  className="space-y-6"
                >
                  {errorMsg && (
                    <div className="p-4 bg-red-900/20 border border-red-500/30 text-red-200 rounded-xl text-sm backdrop-blur-md">
                      {errorMsg}
                    </div>
                  )}
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-surface-300 mb-2">
                      Full Name
                    </label>
                    <input
                      {...register("name")}
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl bg-surface-950/50 border border-surface-700/50 text-white placeholder-surface-500 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 outline-none transition-all shadow-inner"
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-sm text-red-400">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-surface-300 mb-2">
                      Email Address
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl bg-surface-950/50 border border-surface-700/50 text-white placeholder-surface-500 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 outline-none transition-all shadow-inner"
                      placeholder="jane@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-sm text-red-400">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-surface-300 mb-2">
                      Your Message
                    </label>
                    <textarea
                      {...register("message")}
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-surface-950/50 border border-surface-700/50 text-white placeholder-surface-500 focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 outline-none transition-all resize-none shadow-inner"
                      placeholder="How can we help?"
                    ></textarea>
                    {errors.message && (
                      <p className="mt-1.5 text-sm text-red-400">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 bg-brand-500 hover:bg-brand-400 text-surface-950 rounded-xl font-semibold shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:shadow-[0_0_25px_rgba(234,179,8,0.4)] transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        Submit Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
