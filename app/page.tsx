"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, 
  BookOpen, 
  Clock, 
  Search, 
  ChevronRight, 
  Feather, 
  Globe, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";

// Historical Era Data
const ERAS = [
  {
    id: "ancient",
    title: "The Classical Antiquity",
    period: "3000 BCE – 500 CE",
    tagline: "Foundations of Empire, Philosophy, and Law",
    color: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/30",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    description: "From the fertile crescent of Mesopotamia to the marble halls of Rome, explore the emergence of written history and urban civilization.",
    artifacts: ["The Code of Hammurabi", "Rosetta Stone", "Antikythera Mechanism"]
  },
  {
    id: "medieval",
    title: "The High Middle Ages",
    period: "500 CE – 1400 CE",
    tagline: "Castles, Manuscripts, and Global Trade Routes",
    color: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/30",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "An age of deep spiritual devotion, architectural triumphs, and the flourishing of Silk Road commerce across Afro-Eurasia.",
    artifacts: ["Book of Kells", "Magna Carta", "Bayueux Tapestry"]
  },
  {
    id: "renaissance",
    title: "The Renaissance & Enlightenment",
    period: "1400 CE – 1800 CE",
    tagline: "Rebirth of Art, Science, and Human Reason",
    color: "from-blue-500/20 to-indigo-500/10",
    border: "border-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description: "The scientific revolution, print press expansion, and radical shifts in political philosophy that reshaped human consciousness.",
    artifacts: ["Gutenberg Bible", "Leonardo's Codex", "Galileo's Telescope"]
  }
];

// Highlighted Historical Essay Cards
const ESSAYS = [
  {
    title: "The Architecture of Alexandria",
    author: "Dr. Elena Rostova",
    readTime: "8 min read",
    category: "Antiquity",
    snippet: "How a single Mediterranean coastal city concentrated the entire known world's knowledge into one legendary library."
  },
  {
    title: "The Mechanics of the Printing Press",
    author: "Marcus Thorne",
    readTime: "12 min read",
    category: "Renaissance",
    snippet: "Why moveable type was less of an invention and more of a supply-chain convergence that broke information monopolies."
  },
  {
    title: "Navigating by the Stars in the 12th Century",
    author: "Aisha Al-Hassan",
    readTime: "6 min read",
    category: "Medieval",
    snippet: "How Islamic astrolabes enabled precision navigation long before the advent of modern navigational tools."
  }
];

export default function Home() {
  const [selectedEra, setSelectedEra] = useState(ERAS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 font-sans antialiased selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Background Micro-Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#090A0F]/80 border-b border-zinc-800/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Compass className="w-5 h-5" />
            </div>
            <span className="font-serif tracking-tight text-lg font-semibold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              CHRONOS VAULT
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#eras" className="hover:text-zinc-100 transition-colors">Eras</a>
            <a href="#essays" className="hover:text-zinc-100 transition-colors">Essays</a>
            <a href="#about" className="hover:text-zinc-100 transition-colors">Manifesto</a>
          </nav>

          <button className="flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700/60 text-zinc-300 hover:text-white hover:border-zinc-500 transition-all">
            <span>Explore Archives</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-amber-400/90 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Historical Human Experience</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6"
        >
          Unearthing the past to understand our future.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed mb-10"
        >
          A living digital repository exploring key historical shifts, influential essays, and pivotal artifacts that shaped global civilization.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl mx-auto relative mb-16"
        >
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-zinc-500" />
            <input 
              type="text"
              placeholder="Search historical eras, events, or artifacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
            />
          </div>
        </motion.div>
      </section>

      {/* Interactive Era Selector */}
      <section id="eras" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-serif font-semibold text-zinc-100">Epochs of Civilization</h2>
            <p className="text-sm text-zinc-400 mt-1">Select an era to inspect primary records and core developments.</p>
          </div>
        </div>

        {/* Era Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {ERAS.map((era) => {
            const isSelected = selectedEra.id === era.id;
            return (
              <button
                key={era.id}
                onClick={() => setSelectedEra(era)}
                className={`text-left p-6 rounded-2xl border transition-all relative overflow-hidden ${
                  isSelected 
                    ? `${era.border} bg-zinc-900/90 shadow-2xl shadow-amber-950/20` 
                    : "border-zinc-800/80 bg-zinc-950/40 hover:border-zinc-700/60"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${era.badge}`}>
                    {era.period}
                  </span>
                  <Clock className="w-4 h-4 text-zinc-600" />
                </div>
                <h3 className="font-serif text-lg font-medium text-zinc-200 mb-2">{era.title}</h3>
                <p className="text-xs text-zinc-400 line-clamp-2">{era.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Active Era Details Panel */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedEra.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-2xl border ${selectedEra.border} bg-gradient-to-br ${selectedEra.color} backdrop-blur-xl`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400/80">Featured Focus</span>
                <h3 className="text-2xl font-serif font-semibold mt-2 mb-4 text-zinc-100">{selectedEra.title}</h3>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6">{selectedEra.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {selectedEra.artifacts.map((item, i) => (
                    <span key={i} className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-300 flex items-center gap-1.5">
                      <Feather className="w-3 h-3 text-amber-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-medium mb-2">
                    <Globe className="w-4 h-4" />
                    <span>Global Impact</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Key technological and philosophical breakthroughs from this era continue to form the foundation of modern governance and science.
                  </p>
                </div>
                <button className="mt-6 w-full py-2.5 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
                  <span>Open Full Record</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Curated Essays */}
      <section id="essays" className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-serif font-semibold text-zinc-100">Featured Historical Writings</h2>
          <p className="text-sm text-zinc-400 mt-1">Deep dives into pivotal moments, thinkers, and technical achievements.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ESSAYS.map((essay, index) => (
            <article 
              key={index}
              className="p-6 rounded-2xl bg-zinc-950/60 border border-zinc-800/70 hover:border-zinc-700 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-4">
                  <span className="text-amber-400/90 font-medium">{essay.category}</span>
                  <span>{essay.readTime}</span>
                </div>
                <h3 className="font-serif text-lg font-medium text-zinc-100 mb-3 group-hover:text-amber-300 transition-colors">
                  {essay.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  {essay.snippet}
                </p>
              </div>
              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-xs text-zinc-500">
                <span>{essay.author}</span>
                <BookOpen className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300 transition-colors" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-500" />
            <span className="font-serif text-zinc-300">Chronos Vault Archive</span>
          </div>
          <p>© {new Date().getFullYear()} Chronos Vault. Built with Next.js, Tailwind CSS, & Netlify.</p>
        </div>
      </footer>
    </div>
  );
}