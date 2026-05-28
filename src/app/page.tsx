"use client";

import React, { useState, useEffect } from 'react';
import { 
  Search, BookOpen, Sparkles, Mic, MicOff, MessageSquare, 
  User, Bookmark, HighlightingTape, Moon, Sun, Flame, 
  Share2, ZoomIn, ZoomOut, Maximize, FileText, Send, X, Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPE DEFINITIONS ---
interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  cover: string;
  ageGroup: 'kids' | 'teen' | 'adult' | 'older';
  summary: string;
  pages: string[];
}

// --- MOCK DATABASE (Public Domain & Free Study Books) ---
const MOCK_BOOKS: Book[] = [
  { 
    id: 1, 
    title: "Alice in Wonderland", 
    author: "Lewis Carroll", 
    genre: "Fantasy", 
    cover: "🐇", 
    ageGroup: "kids",
    summary: "A magical girl falls down a rabbit hole into a world of nonsense, tea parties, and talking cards.",
    pages: [
      "Down, down, down. Would the fall never come to an end? 'I wonder how many miles I've fallen by this time?' Alice said aloud.",
      "The Cheshire Cat only grinned when it saw Alice. It looked good-natured, she thought, still it had very long claws...",
      "'Curiouser and curiouser!' cried Alice, she was now opening out like the largest telescope that ever was."
    ]
  },
  { 
    id: 2, 
    title: "The Secret Adversary", 
    author: "Agatha Christie", 
    genre: "Mystery", 
    cover: "🕵️‍♂️", 
    ageGroup: "teen",
    summary: "Two young adventurers form a business partnership and accidentally stumble into a dangerous global conspiracy.",
    pages: [
      "It was 2 p.m. on May 7th, 1915. The Lusitania had been struck by a torpedo. Tommy and Tuppence stood on the listing deck.",
      "A mysterious document had gone missing, and the elusive 'Mr. Brown' was pulling strings from the London shadows.",
      "'We’ll form a joint venture,' Tuppence declared. 'The Young Adventurers, Ltd. No premium, structural risks accepted!'"
    ]
  },
  { 
    id: 3, 
    title: "Metamorphosis", 
    author: "Franz Kafka", 
    genre: "Classics", 
    cover: "🪲", 
    ageGroup: "adult",
    summary: "Gregor Samsa wakes up one morning to discover he has transformed into a giant, horrific insect.",
    pages: [
      "One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.",
      "He lay on his armor-like back, and if he lifted his head a little he could see his brown belly, slightly domed.",
      "'What's happened to me?' he thought. It wasn't a dream. His room, a proper human room, lay quietly between its four walls."
    ]
  },
  { 
    id: 4, 
    title: "Introduction to JavaScript", 
    author: "Praneh Tech Academy", 
    genre: "Technology", 
    cover: "💻", 
    ageGroup: "teen",
    summary: "Learn the core foundations of modern programming, logic loops, variables, and full-stack web structure.",
    pages: [
      "Welcome to Code Magic. A variable is like a magical chest where you store data: `let magicWord = 'Pookie';`",
      "Functions are spells. You define them once, and execute them whenever you want your website to perform actions.",
      "The DOM is the digital skeleton of your web page. JavaScript is the life-force that makes it bounce, dance, and react."
    ]
  }
];

export default function PranehTalesMaster() {
  // --- STATE SYSTEMS ---
  const [currentTheme, setCurrentTheme] = useState<'kids' | 'teen' | 'adult' | 'older'>('teen');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [activePageIdx, setActivePageIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  
  // Custom reading features
  const [fontSize, setFontSize] = useState(18);
  const [notes, setNotes] = useState<string>('');
  const [savedNotes, setSavedNotes] = useState<Record<number, string>>({});
  const [streak, setStreak] = useState(5);
  
  // AI Chat System
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: "✨ Hi reader friend! I'm your Praneh Companion. Select a book, and I'll help you summarize chapters or quiz you!" }
  ]);

  // --- AGE-BASED THEME CONFIGURATIONS ---
  const themeStyles = {
    kids: "bg-gradient-to-b from-pink-100 via-purple-100 to-cyan-100 text-purple-900 font-sans selection:bg-pink-300",
    teen: "bg-slate-900 text-pink-300 font-mono selection:bg-purple-600 selection:text-white",
    adult: "bg-[#FDFBF7] text-[#2C251E] font-serif selection:bg-amber-200",
    older: "bg-stone-100 text-stone-900 font-sans text-xl tracking-wide selection:bg-yellow-200"
  };

  const cardStyles = {
    kids: "bg-white border-4 border-pink-300 rounded-3xl p-6 shadow-xl text-center hover:scale-105 transition transform",
    teen: "bg-slate-800/80 border border-purple-500/30 rounded-xl p-6 shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:border-pink-400 transition",
    adult: "bg-white border border-stone-200 rounded-none p-8 shadow-sm hover:shadow-md transition",
    older: "bg-white border-2 border-stone-300 p-8 rounded-lg shadow-md hover:border-stone-500 transition"
  };

  // --- SIMULATED SPEECH SEARCH RECOGNITION ---
  const toggleVoiceSearch = () => {
    setIsListening(true);
    // Simulate speech detection
    setTimeout(() => {
      setIsListening(false);
      setSearchQuery("Wonderland");
      alert("🎤 Voice recognized command: 'Search Wonderland!'");
    }, 2000);
  };

  // --- AI SIMULATOR RESPONSE ENGINE ---
  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    setTimeout(() => {
      let responseText = "🤖 That's a great observation! Books open up whole new universes. Want me to summarize this entire chapter for your study guide?";
      if (selectedBook) {
        if (chatInput.toLowerCase().includes('explain') || chatInput.toLowerCase().includes('summarize')) {
          responseText = `📖 Analyzing "${selectedBook.title}": Page ${activePageIdx + 1} showcases classic style themes. It establishes the main atmosphere and introduces structural symbols designed to engage the generation's mindset!`;
        }
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: responseText }]);
    }, 1000);
  };

  // Save specific reading notes per book
  const saveNote = () => {
    if (selectedBook) {
      setSavedNotes(prev => ({ ...prev, [selectedBook.id]: notes }));
      alert("✨ Magical Reading Note Saved!");
    }
  };

  // Trigger loading personal note when book switches
  useEffect(() => {
    if (selectedBook) {
      setNotes(savedNotes[selectedBook.id] || '');
      setActivePageIdx(0);
    }
  }, [selectedBook]);

  return (
    <div className={`min-h-screen pb-24 transition-all duration-700 ${themeStyles[currentTheme]}`}>
      
      {/* --- TOP COZY NAVIGATION HEADER --- */}
      <nav className="p-4 border-b border-black/10 backdrop-blur-md sticky top-0 z-40 flex flex-wrap gap-4 items-center justify-between bg-black/5">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setSelectedBook(null)}>
          <span className="text-3xl">📚</span>
          <span className="text-2xl font-black tracking-wider">PRANEH TALES</span>
        </div>

        {/* Theme Dynamic Controller Buttons */}
        <div className="flex flex-wrap items-center gap-2 bg-black/10 p-1.5 rounded-full">
          <button onClick={() => setCurrentTheme('kids')} className={`px-3 py-1 rounded-full text-xs font-bold transition ${currentTheme === 'kids' ? 'bg-pink-400 text-white' : 'opacity-60'}`}>🎀 Pookie Kids</button>
          <button onClick={() => setCurrentTheme('teen')} className={`px-3 py-1 rounded-full text-xs font-bold transition ${currentTheme === 'teen' ? 'bg-purple-600 text-white' : 'opacity-60'}`}>👾 Gen Z</button>
          <button onClick={() => setCurrentTheme('adult')} className={`px-3 py-1 rounded-full text-xs font-bold transition ${currentTheme === 'adult' ? 'bg-stone-800 text-white' : 'opacity-60'}`}>⏳ Elegant</button>
          <button onClick={() => setCurrentTheme('older')} className={`px-3 py-1 rounded-full text-xs font-bold transition ${currentTheme === 'older' ? 'bg-amber-700 text-white' : 'opacity-60'}`}>👁️ Readable</button>
        </div>

        {/* Reading Streak Badge */}
        <div className="flex items-center gap-1 bg-orange-500/20 px-3 py-1 rounded-full border border-orange-500/40 text-orange-500 font-bold text-sm animate-pulse">
          <Flame size={16} />
          <span>{streak} Day Streak!</span>
        </div>
      </nav>

      {/* --- CORE BODY CONTENT CONTROLLER --- */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {!selectedBook ? (
          <>
            {/* --- HOME LAYOUT DISPLAY --- */}
            <header className="text-center my-12">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
                Step Into The <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400">Magical Library</span>
              </h1>
              <p className="text-lg opacity-80 max-w-xl mx-auto">
                Discover completely free public domain classics, interactive tech study guides, and custom cozy fiction built for every generation.
              </p>
            </header>

            {/* Simulated Voice and Text Search Bar */}
            <div className="max-w-2xl mx-auto mb-12 flex items-center gap-2 relative">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Type or click the microphone to search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-purple-500/40 bg-white/10 backdrop-blur-md focus:outline-none focus:ring-4 focus:ring-purple-400 text-lg transition"
                />
                <Search className="absolute left-4 top-4 opacity-50" />
              </div>
              <button 
                onClick={toggleVoiceSearch}
                className={`p-4 rounded-full transition shadow-lg ${isListening ? 'bg-red-500 text-white animate-ping' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
              >
                {isListening ? <MicOff /> : <Mic />}
              </button>
            </div>

            {/* Dynamic Library Shelf Display Grid */}
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              <Sparkles className="text-yellow-500" /> Digital Book Shelf
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {MOCK_BOOKS
                .filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.genre.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((book) => (
                  <div 
                    key={book.id} 
                    className={cardStyles[currentTheme]}
                    onClick={() => setSelectedBook(book)}
                  >
                    <div className="text-6xl my-4 select-none drop-shadow-md">{book.cover}</div>
                    <h3 className="text-xl font-bold tracking-tight line-clamp-1">{book.title}</h3>
                    <p className="text-xs opacity-75 mb-3">By {book.author}</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-black/10">
                        {book.genre}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">
                        Target: {book.ageGroup}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </>
        ) : (
          /* --- COZY BOOK READER IMMERSIVE SCREEN --- */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-6">
            
            {/* Reading Interface Engine Panel */}
            <div className="lg:col-span-2 bg-white/5 border border-black/10 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
              
              {/* Toolbar Controls */}
              <div className="flex flex-wrap items-center justify-between border-b border-black/10 pb-4 mb-4 gap-2">
                <button 
                  onClick={() => setSelectedBook(null)}
                  className="px-4 py-2 bg-black/10 hover:bg-black/20 text-sm font-bold rounded-lg transition"
                >
                  ⬅️ Back to Shelf
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-black/10 p-1 rounded-md">
                    <button onClick={() => setFontSize(f => Math.max(12, f-2))} className="p-1"><ZoomOut size={16}/></button>
                    <span className="text-xs font-bold w-12 text-center">{fontSize}px</span>
                    <button onClick={() => setFontSize(f => Math.min(32, f+2))} className="p-1"><ZoomIn size={16}/></button>
                  </div>
                  <button onClick={() => alert("🔗 Book share link copied to clipboard!")} className="p-2 bg-black/10 rounded-md"><Share2 size={16}/></button>
                </div>
              </div>

              {/* Active Book Identity Metadata */}
              <div className="mb-4">
                <span className="text-xs uppercase font-extrabold tracking-widest text-purple-500 bg-purple-500/10 px-2 py-1 rounded">
                  {selectedBook.genre} Collection
                </span>
                <h2 className="text-3xl font-black mt-2">{selectedBook.title}</h2>
                <p className="text-xs opacity-60">Authored by {selectedBook.author}</p>
              </div>

              {/* Immersive Dynamic Text Screen Page Box */}
              <div 
                className="bg-white/80 dark:bg-black/40 p-8 rounded-xl min-h-[300px] shadow-inner transition-all border border-black/5"
                style={{ fontSize: `${fontSize}px`, lineHeight: '1.7' }}
              >
                <p className="transition-all duration-300">
                  {selectedBook.pages[activePageIdx]}
                </p>
              </div>

              {/* Digital Page Navigation Footer */}
              <div className="flex items-center justify-between mt-6">
                <button 
                  disabled={activePageIdx === 0}
                  onClick={() => setActivePageIdx(i => i - 1)}
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded disabled:opacity-30 transition"
                >
                  Previous Page
                </button>
                <span className="text-sm font-bold">
                  Page {activePageIdx + 1} of {selectedBook.pages.length}
                </span>
                <button 
                  disabled={activePageIdx === selectedBook.pages.length - 1}
                  onClick={() => {
                    setActivePageIdx(i => i + 1);
                    if (activePageIdx + 1 === selectedBook.pages.length - 1) setStreak(s => s + 1);
                  }}
                  className="px-4 py-2 bg-purple-600 text-white font-bold rounded disabled:opacity-30 transition"
                >
                  Next Page
                </button>
              </div>

              {/* Progress Loading Bar */}
              <div className="w-full bg-black/10 rounded-full h-2 mt-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 transition-all duration-300"
                  style={{ width: `${((activePageIdx + 1) / selectedBook.pages.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Side Magical Companion Workspace (Notes & Book Info) */}
            <div className="space-y-6">
              <div className="bg-white/5 border border-black/10 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <FileText size={18} className="text-purple-500" /> Reader Notebook
                </h3>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Type notes, highlight key concepts, or write down questions for the AI here..."
                  className="w-full h-32 p-3 bg-white/10 border border-black/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
                />
                <button 
                  onClick={saveNote}
                  className="mt-2 w-full py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow transition"
                >
                  Save Note to Cloud Storage
                </button>
              </div>

              <div className="p-6 bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-2xl">
                <h4 className="font-bold text-sm mb-1 text-purple-300">💡 Fast Summary Context</h4>
                <p className="text-xs opacity-80 leading-relaxed">{selectedBook.summary}</p>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* --- --- AI BOOK COMPANION FLOATING CHAT DRAWER --- --- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="bg-slate-900 text-white border border-purple-500/30 w-80 sm:w-96 h-[450px] rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4"
            >
              {/* Chat Header Header */}
              <div className="bg-gradient-to-r from-purple-700 to-pink-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🪄</span>
                  <div>
                    <h3 className="font-black text-sm">Praneh AI Companion</h3>
                    <p className="text-[10px] text-pink-200">Online & ready to read with you</p>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="text-white/70 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Message History Body */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${msg.sender === 'user' ? 'bg-purple-600 text-white rounded-br-none' : 'bg-slate-800 text-stone-200 border border-white/5 rounded-bl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input Bar Footer */}
              <div className="p-3 bg-slate-950 border-t border-white/5 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Ask me to 'explain this scene'..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-purple-400 text-white"
                />
                <button 
                  onClick={handleSendMessage}
                  className="p-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition"
                >
                  <Send size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Core Floating Magical Icon Action Button */}
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 font-bold text-sm tracking-wide"
        >
          <MessageSquare size={20} />
          <span>Ask AI Friend ✨</span>
        </motion.button>
      </div>

    </div>
  );
}