import React, { useState, useEffect } from 'react';
import { ChatMessage, TripItinerary } from '../types';

interface AIPlanViewProps {
  initialPrompt?: string;
  onTripGenerated: (trip: TripItinerary) => void;
}

export const AIPlanView: React.FC<AIPlanViewProps> = ({
  initialPrompt,
  onTripGenerated,
}) => {
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'ai',
      text: "Hello! I'm VoyaAI, your intelligent travel curator. Tell me about your dream escape, preferred budget, duration, or travel vibe, and I'll craft a bespoke itinerary for you.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const quickPrompts = [
    'A beach retreat in Bali',
    'Cultural tour of Kyoto',
    'Alpine ski adventure',
    '10 days in Japan in April for Cherry Blossom season',
    '7 days luxury in Amalfi Coast Italy',
  ];

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleGenerateTrip(initialPrompt);
    }
  }, [initialPrompt]);

  const handleGenerateTrip = async (promptToUse?: string) => {
    const query = promptToUse || inputText;
    if (!query.trim() || isGenerating) return;

    const userMsgId = `msg-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate trip');
      }

      const newTrip: TripItinerary = await response.json();

      const aiReplyMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: `I've curated a bespoke "${newTrip.title}" itinerary for you! It features ${newTrip.duration} in ${newTrip.location} with a ${newTrip.budgetTier} budget.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        structuredTrip: newTrip,
      };

      setChatMessages((prev) => [...prev, aiReplyMsg]);
      // Pass generated trip up
      onTripGenerated(newTrip);
    } catch (err) {
      console.error('Error generating trip:', err);
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: "I encountered an issue generating your trip. Let me answer your question directly: I can help craft custom itineraries for any destination with curated hotel recommendations, local food pairings, and daily routes. Try asking e.g. '7 days in Santorini'.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="pt-20 pb-36 max-w-4xl mx-auto px-4 md:px-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Banner */}
      <div className="text-center space-y-3 mt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2dd4bf]/10 text-[#57f1db] border border-[#2dd4bf]/20">
          <span className="material-symbols-outlined text-sm material-symbols-filled">
            auto_awesome
          </span>
          <span className="font-mono-code text-xs uppercase tracking-wider font-semibold">
            AI Powered Itinerary Curator
          </span>
        </div>
        <h1 className="font-sora text-3xl md:text-4xl font-bold text-white">
          Where should we go next?
        </h1>
        <p className="font-geist text-base text-[#bacac5] max-w-md mx-auto">
          Tell me about your dream escape, and I&apos;ll curate a personalized journey just for you.
        </p>
      </div>

      {/* Main Input Box (Nocturne Glass Style) */}
      <div className="glass-panel rounded-2xl p-6 shadow-2xl relative border border-white/10 group transition-all duration-300 hover:border-[#57f1db]/30">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Describe your dream trip... (e.g. 10 days in Japan with cherry blossoms, boutique hotels, and seafood dining)"
          rows={4}
          className="w-full bg-transparent border-none focus:outline-none text-white font-geist text-lg resize-none placeholder:text-[#859490]/50"
        />

        <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setInputText((prev) => prev + ' Include beach & water activities.')}
              className="p-2 rounded-full text-[#bacac5] hover:text-[#57f1db] hover:bg-white/5 transition-colors"
              title="Add Image / Activity suggestion"
            >
              <span className="material-symbols-outlined text-xl">image</span>
            </button>
            <button
              onClick={() => setInputText((prev) => prev + ' Duration: 7 days in Spring.')}
              className="p-2 rounded-full text-[#bacac5] hover:text-[#57f1db] hover:bg-white/5 transition-colors"
              title="Add Date / Season preference"
            >
              <span className="material-symbols-outlined text-xl">calendar_today</span>
            </button>
          </div>

          <button
            onClick={() => handleGenerateTrip()}
            disabled={isGenerating || !inputText.trim()}
            className="w-14 h-14 rounded-full horizon-gradient-bg text-black shadow-lg flex items-center justify-center mic-pulse hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <span className="material-symbols-outlined text-2xl animate-spin">sync</span>
            ) : (
              <span className="material-symbols-outlined text-2xl material-symbols-filled">
                auto_awesome
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Quick Suggestion Pills */}
      <div className="space-y-2">
        <p className="font-mono-code text-xs text-[#859490] uppercase tracking-wider text-center">
          Popular Ideas
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleGenerateTrip(prompt)}
              disabled={isGenerating}
              className="px-4 py-2 rounded-full glass-panel text-sm text-[#bacac5] font-geist hover:text-[#57f1db] hover:bg-white/10 active:scale-95 transition-all border border-white/5"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Chat / Generated Results Stream */}
      <div className="space-y-6 pt-4">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 items-start ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-10 h-10 rounded-full bg-[#2dd4bf]/20 flex items-center justify-center border border-[#2dd4bf]/30 shrink-0">
                <span className="material-symbols-outlined text-[#57f1db] text-xl material-symbols-filled">
                  auto_awesome
                </span>
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-6 font-geist text-base shadow-xl border ${
                msg.sender === 'user'
                  ? 'bg-[#2dd4bf]/15 text-white border-[#2dd4bf]/30'
                  : 'glass-card text-[#dee2f0] border-white/10'
              }`}
            >
              <p className="leading-relaxed">{msg.text}</p>

              {/* If message includes generated trip card preview */}
              {msg.structuredTrip && (
                <div className="mt-6 p-4 rounded-xl bg-[#171c25] border border-white/10 space-y-4">
                  <div className="relative h-44 rounded-lg overflow-hidden">
                    <img
                      src={msg.structuredTrip.coverImage}
                      alt={msg.structuredTrip.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
                      <div>
                        <span className="text-[#57f1db] font-mono-code text-xs uppercase font-bold">
                          {msg.structuredTrip.country}
                        </span>
                        <h3 className="text-white font-sora text-xl font-bold">
                          {msg.structuredTrip.title}
                        </h3>
                      </div>
                      <span className="bg-[#2dd4bf] text-black font-sora font-bold text-xs px-3 py-1 rounded-full">
                        {msg.structuredTrip.duration}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono-code text-[#bacac5]">
                    <div>Est. Budget: <span className="text-white font-bold">{msg.structuredTrip.budget}</span></div>
                    <div>Weather: <span className="text-white font-bold">{msg.structuredTrip.weatherTemp}</span></div>
                  </div>

                  <button
                    onClick={() => onTripGenerated(msg.structuredTrip!)}
                    className="w-full horizon-gradient-bg text-black font-sora font-bold py-3 rounded-xl text-sm shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Full Interactive Itinerary</span>
                    <span className="material-symbols-outlined text-base">east</span>
                  </button>
                </div>
              )}

              <span className="block text-[10px] font-mono-code text-[#859490] mt-2 text-right opacity-70">
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div className="w-10 h-10 rounded-full bg-[#1b2029] flex items-center justify-center border border-white/20 shrink-0 text-[#57f1db]">
                <span className="material-symbols-outlined text-xl">person</span>
              </div>
            )}
          </div>
        ))}

        {isGenerating && (
          <div className="flex gap-4 items-start animate-pulse">
            <div className="w-10 h-10 rounded-full bg-[#2dd4bf]/20 flex items-center justify-center border border-[#2dd4bf]/30 shrink-0">
              <span className="material-symbols-outlined text-[#57f1db] text-xl material-symbols-filled">
                auto_awesome
              </span>
            </div>
            <div className="glass-card rounded-2xl p-6 border border-[#2dd4bf]/30 space-y-3">
              <div className="flex items-center gap-3 text-[#57f1db]">
                <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                <span className="font-sora font-semibold text-sm">
                  VoyaAI is curating your personalized journey...
                </span>
              </div>
              <p className="text-xs font-mono-code text-[#bacac5]">
                Analyzing optimal routes, luxury hotel stays, regional wine pairings, and local attractions...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
