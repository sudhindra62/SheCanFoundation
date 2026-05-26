/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Route, Switch } from "wouter";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Admin } from "./pages/Admin";
import { Certificate } from "./pages/Certificate";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950 font-sans text-surface-50 selection:bg-brand-500 selection:text-white relative overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-800/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-surface-700/30 blur-[100px]"
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/certificate" component={Certificate} />
            <Route path="/admin" component={Admin} />
            
            <Route>
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
                <h1 className="text-6xl font-serif font-bold text-white mb-4">404</h1>
                <p className="text-xl text-surface-300 mb-8">Page not found</p>
                <a href="/" className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500 transition shadow-lg shadow-brand-500/25">
                  Return Home
                </a>
              </div>
            </Route>
          </Switch>
        </main>
      </div>
    </div>
  );
}
