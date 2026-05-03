/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, ReactNode } from 'react';
import { 
  Home as HomeIcon, 
  Search, 
  Compass, 
  PlusSquare, 
  MessageCircle, 
  User, 
  Star, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Send,
  MoreVertical,
  Camera,
  CheckCircle2,
  Filter,
  LocateFixed,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tab, Listing, ExploreItem, ChatThread, Message, Review } from './types';
import { LISTINGS, EXPLORE_ITEMS, CHAT_THREADS, CATEGORIES, REVIEWS } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden relative shadow-2xl">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pb-20 custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-4"
          >
            {activeTab === 'home' && <HomeScreen searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
            {activeTab === 'explore' && <ExploreScreen />}
            {activeTab === 'post' && <PostScreen />}
            {activeTab === 'chat' && <ChatScreen />}
            {activeTab === 'profile' && <ProfileScreen />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <NavButton active={activeTab === 'home'} icon={<HomeIcon size={24} />} label="Home" onClick={() => setActiveTab('home')} />
        <NavButton active={activeTab === 'explore'} icon={<Compass size={24} />} label="Explore" onClick={() => setActiveTab('explore')} />
        <NavButton active={activeTab === 'post'} icon={<PlusSquare size={24} />} label="Post" onClick={() => setActiveTab('post')} />
        <NavButton active={activeTab === 'chat'} icon={<MessageCircle size={24} />} label="Chat" onClick={() => setActiveTab('chat')} />
        <NavButton active={activeTab === 'profile'} icon={<User size={24} />} label="Profile" onClick={() => setActiveTab('profile')} />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean; icon: ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      id={`nav-${label.toLowerCase()}`}
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-blue-900' : 'text-slate-400'}`}
    >
      <motion.div
        whileTap={{ scale: 0.8 }}
        className="flex flex-col items-center"
      >
        {icon}
        <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
      </motion.div>
      {active && (
        <motion.div layoutId="nav-indicator" className="w-1 h-1 bg-blue-900 rounded-full" />
      )}
    </button>
  );
}

// --- SCREENS ---

function HomeScreen({ searchQuery, setSearchQuery }: { searchQuery: string; setSearchQuery: (q: string) => void }) {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center bg-transparent pt-2">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">BingaConnect</h1>
          <p className="text-slate-500 text-sm">Buy, Sell & Explore Binga</p>
        </div>
        <button id="toggle-filter" className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
          <Filter size={20} className="text-slate-600" />
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-900 transition-colors" size={20} />
        <input 
          id="search-bar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search items, services, or places..."
          className="w-full bg-white pl-10 pr-4 py-3 rounded-2xl shadow-sm border border-transparent focus:border-blue-200 outline-none transition-all placeholder:text-slate-400"
        />
      </div>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-center mb-3 px-1">
          <h2 className="font-semibold text-lg">Categories</h2>
          <button className="text-blue-700 text-sm font-medium">View all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat} 
              id={`cat-${cat}`}
              className="flex-shrink-0 bg-white border border-slate-100 px-4 py-2 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all text-sm font-medium whitespace-nowrap"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section>
        <h2 className="font-semibold text-lg mb-4 px-1">Featured Listings</h2>
        <div className="grid gap-4">
          {LISTINGS.filter(l => l.isFeatured).map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Recent Listings */}
      <section>
        <h2 className="font-semibold text-lg mb-4 px-1">Recent Listings</h2>
        <div className="grid gap-4">
          {LISTINGS.filter(l => !l.isFeatured).map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
          {LISTINGS.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <PlusSquare size={48} className="mb-2 opacity-20" />
              <p>No listings yet</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function ListingCard({ listing }: { listing: Listing; key?: string | number }) {
  return (
    <motion.div 
      layout
      id={`listing-${listing.id}`}
      className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-lg transition-all"
    >
      <div className="relative h-48">
        <img draggable="false" src={listing.image} alt={listing.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-green-600 shadow-sm">
          {listing.price}
        </div>
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-slate-900 leading-tight">{listing.title}</h3>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>{listing.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{listing.time}</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
          <div className="flex items-center gap-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.floor(listing.sellerRating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-400">{listing.sellerRating}</span>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs font-semibold text-blue-900 border border-blue-100 rounded-lg hover:bg-blue-50 transition-colors">View</button>
            <button className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-colors">Message</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ExploreScreen() {
  return (
    <div className="space-y-6">
      <header className="pt-2">
        <h1 className="text-2xl font-bold text-blue-900">Explore Binga</h1>
        <p className="text-slate-500 text-sm">Discover hidden gems</p>
      </header>

      <div className="space-y-8">
        {['Resorts & Getaways', 'Crafts & Culture', 'Things To Do', 'Local Food'].map((cat) => (
          <section key={cat}>
            <h2 className="font-semibold text-lg mb-4 px-1">{cat}</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {EXPLORE_ITEMS.filter(item => 
                (cat.includes('Resorts') && item.category === 'Resorts') ||
                (cat.includes('Activity') && item.category === 'Activity') ||
                item.category === 'Activity' // fallback for demo
              ).map(item => (
                <motion.div 
                  key={item.id} 
                  id={`explore-${item.id}`}
                  className="w-64 flex-shrink-0 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
                >
                  <img draggable="false" src={item.image} alt={item.name} className="w-full h-36 object-cover" referrerPolicy="no-referrer" />
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                      <MapPin size={10} />
                      {item.location}
                    </div>
                    <button className="w-full mt-2 py-2 text-xs font-bold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all">View Details</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function PostScreen() {
  return (
    <div className="space-y-6">
      <header className="pt-2">
        <h1 className="text-2xl font-bold text-blue-900">Post Your Item</h1>
        <p className="text-slate-500 text-sm">Convert your items to cash</p>
      </header>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Image Upload */}
        <div id="image-upload" className="w-full aspect-video bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer">
          <div className="p-4 bg-slate-50 rounded-full text-slate-400">
            <Camera size={32} />
          </div>
          <span className="text-sm font-medium text-slate-500">Add up to 10 photos</span>
          <span className="text-[10px] uppercase text-slate-400 font-bold">Max size 5MB</span>
        </div>

        <div className="space-y-4">
          <InputGroup id="title" label="Title" placeholder="What are you selling?" />
          <InputGroup id="price" label="Price" placeholder="e.g. $10.00" />
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Category</label>
            <select id="category" defaultValue="" className="w-full bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100 outline-none focus:border-blue-200 transition-all text-sm appearance-none">
              <option value="" disabled>Select a category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Location</label>
            <LocationSelector />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Description</label>
            <textarea id="description" rows={4} placeholder="Describe your item in detail..." className="w-full bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100 outline-none focus:border-blue-200 transition-all text-sm resize-none"></textarea>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-4">
          <button id="submit-post" className="w-full py-4 bg-blue-900 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-800 hover:shadow-xl transition-all active:scale-[0.98]">
            Post Item
          </button>
          <button id="boost-listing" className="w-full py-4 bg-white text-green-600 font-bold rounded-2xl border-2 border-green-50 hover:bg-green-50 transition-all flex items-center justify-center gap-2">
            <Star size={18} fill="currentColor" />
            Boost Listing
          </button>
        </div>
      </form>
    </div>
  );
}

function InputGroup({ id, label, placeholder, type = "text" }: { id: string; label: string; placeholder: string; type?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">{label}</label>
      <input 
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100 outline-none focus:border-blue-200 transition-all text-sm placeholder:text-slate-300"
      />
    </div>
  );
}

function LocationSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('Binga');
  const [isLocating, setIsLocating] = useState(false);

  const locations = [
    'Binga Center', 'Binga Harbor', 'Siabuwa', 'Manjolo', 'Bulawayo', 'Harare', 'Victoria Falls', 'Hwange', 'Gweru', 'Mutare'
  ].filter(loc => loc.toLowerCase().includes(search.toLowerCase()));

  const handleSelect = (loc: string) => {
    setSelected(loc);
    setIsOpen(false);
  };

  const useCurrentLocation = () => {
    setIsLocating(true);
    // Simulate geo-location
    setTimeout(() => {
      setSelected('Near Binga Center (Detected)');
      setIsLocating(false);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between hover:border-blue-200 transition-all text-sm"
      >
        <div className="flex items-center gap-2 text-slate-700">
          <MapPin size={16} className="text-blue-900" />
          <span className="font-medium">{selected}</span>
        </div>
        <ChevronRight size={16} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-[60] overflow-hidden"
          >
            <div className="p-3 border-b border-slate-50 space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  autoFocus
                  placeholder="Search locations..."
                  className="w-full bg-slate-50 pl-9 pr-4 py-2 rounded-lg text-xs outline-none focus:bg-blue-50 transition-colors"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button 
                type="button"
                onClick={useCurrentLocation}
                disabled={isLocating}
                className="w-full py-2.5 px-3 bg-blue-50 hover:bg-blue-100 text-blue-900 rounded-lg text-[10px] uppercase font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isLocating ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <LocateFixed size={14} />
                  </motion.div>
                ) : (
                  <LocateFixed size={14} />
                )}
                {isLocating ? 'Detecting...' : 'Use Current Location'}
              </button>
            </div>
            <div className="max-h-48 overflow-y-auto pt-1 pb-2 custom-scrollbar">
              {locations.length > 0 ? (
                locations.map(loc => (
                  <button 
                    key={loc}
                    type="button"
                    onClick={() => handleSelect(loc)}
                    className="w-full px-4 py-2.5 text-left text-xs text-slate-600 hover:bg-slate-50 flex items-center justify-between group transition-colors"
                  >
                    <span>{loc}</span>
                    {selected === loc && <Check size={14} className="text-green-600" />}
                  </button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-slate-400 text-xs">
                  No matching locations
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChatScreen() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        {!selectedChat ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <header className="pt-2">
              <h1 className="text-2xl font-bold text-blue-900">Messages</h1>
              <p className="text-slate-500 text-sm">Your recent conversations</p>
            </header>

            <div className="space-y-1">
              {CHAT_THREADS.map(chat => (
                <button 
                  key={chat.id}
                  id={`chat-${chat.id}`}
                  onClick={() => setSelectedChat(chat.id)}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-transparent hover:border-blue-50 hover:bg-blue-50/10 transition-all group active:scale-[0.98]"
                >
                  <div className="relative">
                    <img draggable="false" src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-full object-cover shadow-sm ring-2 ring-white" referrerPolicy="no-referrer" />
                    {chat.isActive && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <h3 className="font-bold text-slate-900 truncate">{chat.name}</h3>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{chat.time}</span>
                    </div>
                    <p className="text-sm text-slate-500 truncate group-hover:text-slate-900 transition-colors uppercase text-[10px] tracking-tight">{chat.lastMessage}</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-900 transition-colors" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <ChatDetail id={selectedChat} onBack={() => setSelectedChat(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ChatDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const chat = CHAT_THREADS.find(c => c.id === id);
  const [msg, setMsg] = useState('');

  return (
    <motion.div 
      key="detail"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex flex-col h-[calc(100vh-140px)] -mx-4 -mt-4 bg-white"
    >
      <header className="p-4 border-b flex items-center gap-4 sticky top-0 bg-white/80 backdrop-blur-md z-10 shadow-sm">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-500">
          <ChevronRight className="rotate-180" size={24} />
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <img draggable="false" src={chat?.avatar} alt={chat?.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">{chat?.name}</h3>
            <span className="text-[10px] font-medium text-green-600">Active now</span>
          </div>
        </div>
        <button className="ml-auto p-2 text-slate-400"><MoreVertical size={20} /></button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        <div className="flex flex-col gap-3">
          <MessageBubble type="them" text="Hello! Is the Tonga Basket still available?" time="10:30 AM" />
          <MessageBubble type="me" text="Yes, it is! When would you like to collect it?" time="10:32 AM" />
          <MessageBubble type="them" text="I can come by tomorrow afternoon around 2 PM." time="10:35 AM" />
        </div>
      </div>

      <div className="p-4 border-t space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {["Is this still available?", "What’s the last price?", "Call me"].map((q) => (
            <button key={q} className="flex-shrink-0 px-4 py-2 bg-slate-50 rounded-full text-xs font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-900 transition-all border border-slate-200">
              {q}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input 
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type a message..." 
            className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm outline-none focus:border-blue-200" 
          />
          <button className="p-3 bg-blue-900 text-white rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-90">
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function MessageBubble({ type, text, time }: { type: 'me' | 'them'; text: string; time: string }) {
  return (
    <div className={`flex ${type === 'me' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm text-sm ${
        type === 'me' ? 'bg-blue-900 text-white rounded-tr-none' : 'bg-slate-100 text-slate-900 rounded-tl-none'
      }`}>
        <p>{text}</p>
        <span className={`text-[9px] mt-1 block font-medium ${type === 'me' ? 'text-blue-100' : 'text-slate-400'}`}>
          {time}
        </span>
      </div>
    </div>
  );
}

function ProfileScreen() {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<'unverified' | 'pending' | 'verified'>('unverified');
  const [userReviews, setUserReviews] = useState<Review[]>(REVIEWS);

  const handleAddReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: Math.random().toString(36).substr(2, 9),
      date: 'Just now'
    };
    setUserReviews([newReview, ...userReviews]);
    setShowReviewModal(false);
  };

  const handleReplyReview = (reviewId: string, replyText: string) => {
    setUserReviews(prev => prev.map(r => 
      r.id === reviewId 
        ? { ...r, reply: { text: replyText, date: 'Just now' } } 
        : r
    ));
  };

  const handleApplyVerification = () => {
    setVerificationStatus('pending');
    setShowVerificationModal(false);
  };

  return (
    <div className="space-y-8">
      <header className="pt-2 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img 
            draggable="false" 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" 
            alt="Profile" 
            className="w-28 h-28 rounded-full object-cover shadow-xl border-4 border-white ring-1 ring-slate-100" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-lg">
            {verificationStatus === 'verified' ? (
              <CheckCircle2 size={24} className="text-blue-600" />
            ) : verificationStatus === 'pending' ? (
              <Clock size={24} className="text-amber-500" />
            ) : (
              <User size={24} className="text-slate-300" />
            )}
          </div>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Dumisani Buza</h1>
        <div className="flex items-center gap-2 mt-1 px-3 py-1 bg-white rounded-full shadow-sm border border-slate-100">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
          </div>
          <span className="text-sm font-bold text-slate-600">5.0</span>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
            {verificationStatus === 'verified' && <span className="text-blue-600">Verified Seller</span>}
            {verificationStatus === 'pending' && <span className="text-amber-600">Verification Pending</span>}
            {verificationStatus === 'unverified' && <span className="text-slate-400">Standard Member</span>}
          </span>
        </div>
      </header>

      <div className="space-y-6">
        {/* Verification Call to Action */}
        {verificationStatus === 'unverified' && (
          <section className="bg-blue-900 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-800 rounded-full blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-xl">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="font-bold text-lg">Get Verified</h3>
              </div>
              <p className="text-sm text-blue-100/80 leading-relaxed">
                Build trust with buyers and sell faster. Verified sellers get 2x more views on their listings.
              </p>
              <button 
                onClick={() => setShowVerificationModal(true)}
                className="w-full py-3 bg-white text-blue-900 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-md"
              >
                Start Verification
              </button>
            </div>
          </section>
        )}

        <ProfileSection title="My Listings" items={[
          { label: 'Active Listings', value: '8', icon: <PlusSquare size={18} /> },
          { label: 'Boosted Listings', value: '3', icon: <Star size={18} /> },
          { label: 'Sold Items', value: '24', icon: <CheckCircle2 size={18} /> },
        ]} />

        {/* Reviews Section */}
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h2 className="font-bold text-sm text-slate-400 uppercase tracking-widest">Reviews</h2>
            <button 
              onClick={() => setShowReviewModal(true)}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 px-3 py-1.5 rounded-full"
            >
              Write Review
            </button>
          </div>
          <div className="space-y-3">
            {userReviews.map(review => (
              <ReviewCard key={review.id} review={review} onReply={(text) => handleReplyReview(review.id, text)} />
            ))}
          </div>
        </section>

        <ProfileSection title="Account Settings" items={[
          { label: 'Payment Methods', value: '', icon: <PlusSquare size={18} /> },
          { label: 'Business Profile', value: 'Advanced', icon: <User size={18} /> },
          { label: 'Notification Settings', value: '', icon: <MessageCircle size={18} /> },
        ]} />
        
        <button className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl border border-red-100 hover:bg-red-100 transition-all">
          Log Out
        </button>
      </div>

      <p className="text-center text-[10px] uppercase tracking-[0.2em] font-bold text-slate-300 pt-4">BingaConnect V1.0.4</p>

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <LeaveReviewModal 
            onClose={() => setShowReviewModal(false)}
            onSubmit={handleAddReview}
          />
        )}
      </AnimatePresence>

      {/* Verification Modal */}
      <AnimatePresence>
        {showVerificationModal && (
          <VerificationModal 
            onClose={() => setShowVerificationModal(false)}
            onSubmit={handleApplyVerification}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function VerificationModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: () => void }) {
  const [step, setStep] = useState(1);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="w-full bg-white rounded-t-[32px] p-8 space-y-6 max-w-md mx-auto shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-2" />
        
        {step === 1 && (
          <div className="space-y-6">
            <header className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">Get Verified</h2>
              <p className="text-sm text-slate-500">Step 1 of 2: ID Verification</p>
            </header>
            <div className="space-y-4">
              <div className="p-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-3 text-slate-400">
                <Camera size={40} />
                <span className="text-sm font-medium">Upload ID Photo</span>
              </div>
              <p className="text-xs text-center text-slate-400 px-4">
                We accept National ID, Passport, or Driver's License. Ensure the text is clear.
              </p>
            </div>
            <button 
              onClick={() => setStep(2)}
              className="w-full py-4 bg-blue-900 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all shadow-lg"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <header className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-slate-900">Profile Check</h2>
              <p className="text-sm text-slate-500">Step 2 of 2: Business Info</p>
            </header>
            <div className="space-y-4">
              <InputGroup id="verify-shop" label="Shop / Business Name" placeholder="e.g. Binga Fresh Fish" />
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Social Media Link (Optional)</label>
                <input 
                  placeholder="https://facebook.com/yourshop"
                  className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 outline-none focus:border-blue-200 transition-all text-sm"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setStep(1)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl"
              >
                Back
              </button>
              <button 
                onClick={onSubmit}
                className="flex-2 py-4 bg-blue-900 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-800 transition-all"
              >
                Submit Application
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function ReviewCard({ review, onReply }: { review: Review; onReply: (text: string) => void; key?: string | number }) {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleSubmitReply = () => {
    if (replyText.trim()) {
      onReply(replyText);
      setIsReplying(false);
      setReplyText('');
    }
  };

  return (
    <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-3">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <img draggable="false" src={review.avatar} alt={review.author} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
          <div className="flex-1">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-sm text-slate-900">{review.author}</h4>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{review.date}</span>
            </div>
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} fill={i < review.rating ? "currentColor" : "none"} />
              ))}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{review.comment}</p>
        
        {!review.reply && !isReplying && (
          <button 
            onClick={() => setIsReplying(true)}
            className="text-[10px] font-bold text-blue-900 uppercase tracking-wider hover:text-blue-700 transition-colors"
          >
            Reply
          </button>
        )}
      </div>

      {review.reply && (
        <div className="ml-6 pl-4 border-l-2 border-blue-50 bg-blue-50/30 p-2 rounded-r-xl space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-blue-900 uppercase tracking-widest">Your Reply</span>
            <span className="text-[9px] text-slate-400">{review.reply.date}</span>
          </div>
          <p className="text-xs text-slate-700 italic leading-relaxed">{review.reply.text}</p>
        </div>
      )}

      {isReplying && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="ml-6 space-y-2"
        >
          <textarea 
            autoFocus
            rows={2}
            placeholder="Write your response..."
            className="w-full bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 outline-none focus:border-blue-200 transition-all text-xs resize-none"
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
          />
          <div className="flex gap-2">
            <button 
              onClick={() => setIsReplying(false)}
              className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmitReply}
              disabled={!replyText.trim()}
              className="px-3 py-1 bg-blue-900 text-white text-[10px] font-bold rounded-lg disabled:opacity-50"
            >
              Post Reply
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function LeaveReviewModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (review: Omit<Review, 'id' | 'date'>) => void }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="w-full bg-white rounded-t-[32px] p-8 space-y-6 max-w-md mx-auto shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-2" />
        <header className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900">Leave a Review</h2>
          <p className="text-sm text-slate-500">How was your transaction?</p>
        </header>

        <div className="flex justify-center gap-3">
          {[...Array(5)].map((_, i) => (
            <button 
              key={i} 
              onClick={() => setRating(i + 1)}
              className={`p-1 transition-all ${i < rating ? 'text-amber-400 scale-110' : 'text-slate-200'}`}
            >
              <Star size={32} fill="currentColor" />
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Your Comment</label>
          <textarea 
            rows={3}
            placeholder="Tell others about your experience..."
            className="w-full bg-slate-50 px-4 py-3 rounded-2xl border border-slate-100 outline-none focus:border-blue-200 transition-all text-sm resize-none"
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button 
            onClick={onClose}
            className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSubmit({ 
              author: 'You', 
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
              rating, 
              comment 
            })}
            disabled={!comment.trim()}
            className="flex-1 py-4 bg-blue-900 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:shadow-none"
          >
            Submit
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProfileSection({ title, items }: { title: string; items: { label: string; value: string; icon: ReactNode }[] }) {
  return (
    <section className="space-y-3">
      <h2 className="font-bold text-sm text-slate-400 uppercase tracking-widest ml-1">{title}</h2>
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
        {items.map((item, i) => (
          <button 
            key={item.label}
            className={`w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors ${i !== items.length - 1 ? 'border-b border-slate-50' : ''}`}
          >
            <div className="p-2 bg-slate-100 rounded-xl text-slate-600">{item.icon}</div>
            <span className="flex-1 text-left font-semibold text-slate-700">{item.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-blue-900">{item.value}</span>
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
