import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Image, 
  Paperclip, 
  Check, 
  CheckCheck, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Search,
  MessageSquare,
  ArrowLeft
} from 'lucide-react';
import { ChatConversation, ChatMessage, User, PropertyListing } from '../types';

interface ChatViewProps {
  conversations: ChatConversation[];
  messages: Record<string, ChatMessage[]>;
  currentUser: User;
  properties: PropertyListing[];
  onSendMessage: (conversationId: string, text: string, imageUrl?: string) => void;
  onSelectProperty: (property: PropertyListing) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({
  conversations,
  messages,
  currentUser,
  properties,
  onSendMessage,
  onSelectProperty,
}) => {
  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || '');
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find((c) => c.id === activeConvId);
  const activeMessages = messages[activeConvId] || [];

  const associatedProperty = properties.find((p) => p.id === activeConv?.propertyId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  const handleSend = () => {
    if (!inputText.trim() && !selectedImage) return;
    onSendMessage(activeConvId, inputText, selectedImage || undefined);
    setInputText('');
    setSelectedImage(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const QUICK_TEMPLATES = [
    'Is this property available for Fall 2026?',
    'Can we schedule a 15-min virtual tour?',
    'Are utilities (Wi-Fi, water, heating) included in rent?',
    'I would love to move forward with a rental request!',
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden h-[calc(100vh-140px)] flex flex-col md:flex-row">
      
      {/* Left Sidebar: Conversations List */}
      <div className={`w-full md:w-80 lg:w-96 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-slate-900/50 ${activeConvId ? 'hidden md:flex' : 'flex'}`}>
        
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-rose-500" />
              <span>Messages</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold dark:bg-rose-950 dark:text-rose-300">
              {conversations.length} Threads
            </span>
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.map((c) => {
            const isActive = c.id === activeConvId;
            return (
              <div
                key={c.id}
                onClick={() => setActiveConvId(c.id)}
                className={`p-3 rounded-2xl transition-all cursor-pointer flex items-center gap-3 relative ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700'
                    : 'hover:bg-white/60 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="relative shrink-0">
                  <img src={c.participantAvatar} alt={c.participantName} className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-500/20" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900 absolute bottom-0 right-0" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {c.participantName}
                    </h4>
                    <span className="text-[10px] text-slate-400 shrink-0">{c.lastMessageTime}</span>
                  </div>

                  <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400 truncate">
                    {c.participantRole}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {c.lastMessage}
                  </p>
                </div>

                {c.unreadCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {c.unreadCount}
                  </span>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Right Area: Active Chat Thread */}
      {activeConv ? (
        <div className={`flex-1 flex flex-col bg-white dark:bg-slate-900 ${!activeConvId ? 'hidden md:flex' : 'flex'}`}>
          
          {/* Thread Header */}
          <div className="p-4 px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveConvId('')}
                className="md:hidden p-2 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <img src={activeConv.participantAvatar} className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500/30" />

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                    {activeConv.participantName}
                  </h3>
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {activeConv.participantRole} • Active Now
                </p>
              </div>
            </div>

            {/* Associated Property Widget */}
            {associatedProperty && (
              <button
                onClick={() => onSelectProperty(associatedProperty)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-colors border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-rose-500" />
                <span className="truncate max-w-[140px]">{associatedProperty.title}</span>
              </button>
            )}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
            
            {/* Context Card Header */}
            {associatedProperty && (
              <div className="bg-rose-50 dark:bg-rose-950/40 p-3.5 rounded-2xl border border-rose-200 dark:border-rose-900/60 flex items-center justify-between gap-3 max-w-lg mx-auto">
                <div className="flex items-center gap-3">
                  <img src={associatedProperty.photos[0]} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                      {associatedProperty.title}
                    </h4>
                    <p className="text-[11px] text-rose-600 dark:text-rose-400 font-bold">
                      {associatedProperty.currency}{associatedProperty.rent} / month • {associatedProperty.city}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onSelectProperty(associatedProperty)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-[11px] shrink-0"
                >
                  View
                </button>
              </div>
            )}

            {/* Chat Bubble List */}
            {activeMessages.map((msg) => {
              const isMe = msg.senderId === currentUser.id;
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  {!isMe && (
                    <img src={msg.senderAvatar} className="w-7 h-7 rounded-full object-cover shrink-0 mb-1" />
                  )}

                  <div className={`max-w-[80%] sm:max-w-md rounded-2xl p-3.5 space-y-1 ${
                    isMe
                      ? 'bg-rose-500 text-white rounded-br-none shadow-md shadow-rose-500/10'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none border border-slate-200/60 dark:border-slate-700/60'
                  }`}>
                    {msg.imageUrl && (
                      <img src={msg.imageUrl} className="rounded-xl max-h-48 w-full object-cover my-1" />
                    )}
                    <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                    <div className={`flex items-center justify-end gap-1 text-[10px] ${isMe ? 'text-rose-100' : 'text-slate-400'}`}>
                      <span>{msg.timestamp}</span>
                      {isMe && <CheckCheck className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies Bar */}
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 overflow-x-auto flex items-center gap-2">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase shrink-0">Quick Answers:</span>
            {QUICK_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl}
                onClick={() => setInputText(tmpl)}
                className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-rose-500 hover:text-rose-600 transition-colors shrink-0 cursor-pointer"
              >
                {tmpl}
              </button>
            ))}
          </div>

          {/* Message Input Box */}
          <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {selectedImage && (
              <div className="mb-2 relative inline-block">
                <img src={selectedImage} className="w-16 h-16 rounded-xl object-cover border" />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-1.5 -right-1.5 p-0.5 rounded-full bg-black text-white text-xs"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedImage('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80');
                }}
                className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Attach floorplan or photo"
              >
                <Image className="w-5 h-5" />
              </button>

              <input
                type="text"
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:outline-none text-xs sm:text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
              />

              <button
                onClick={handleSend}
                disabled={!inputText.trim() && !selectedImage}
                className="p-3 rounded-2xl bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white shadow-md shadow-rose-500/20 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      ) : (
        <div className="flex-1 hidden md:flex items-center justify-center p-8 text-center text-slate-400">
          <p className="text-sm font-medium">Select a conversation thread to start messaging</p>
        </div>
      )}

    </div>
  );
};
