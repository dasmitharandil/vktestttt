'use client';

import React from 'react';
import {
  Home, Calendar, ImageIcon, Bot, Users, Video, Copy, Code, Wrench,
  PlugZap, TerminalSquare, Plus, Settings, MessageSquare, Sparkles,
  Music, UserIcon, ArrowUp, Banknote, Send, Phone
} from 'lucide-react';
import Image from 'next/image';

const ClawLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className}>
    <path d="M30 80 C 10 70, 10 30, 30 20 C 50 10, 70 30, 70 50 C 70 70, 55 85, 40 85 C 35 85, 30 80, 35 75 C 45 75, 55 65, 55 50 C 55 35, 45 25, 35 25 C 25 25, 20 35, 20 50 C 20 65, 25 75, 30 80 Z" fill="#FF4B4B"/>
    <circle cx="65" cy="45" r="10" fill="#FF4B4B"/>
  </svg>
);

const SidebarItem = ({ icon: Icon, label, active, badge, dot }: any) => (
  <div className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-gray-100 text-black font-semibold' : 'text-gray-600 hover:bg-gray-50 font-medium'}`}>
    <div className="flex items-center gap-3">
      <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-gray-500'}`} />
      <span className="text-[13px]">{label}</span>
    </div>
    {badge && (
      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 tracking-wide">{badge}</span>
    )}
    {dot && <div className="w-2 h-2 rounded-full bg-blue-600 mr-1"></div>}
  </div>
);

const SocialLogos = () => (
  <div className="flex flex-wrap w-[180px] gap-2 relative z-10 justify-center">
    <div className="w-[28px] h-[28px] bg-black rounded-full flex items-center justify-center text-white"><Music className="w-3.5 h-3.5"/></div>
    <div className="w-[28px] h-[28px] bg-[#1877F2] rounded-full flex items-center justify-center text-white"><span className="font-bold text-sm font-serif">f</span></div>
    <div className="w-[28px] h-[28px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white"><ImageIcon className="w-3.5 h-3.5"/></div>
    <div className="w-[28px] h-[28px] bg-black rounded-full flex items-center justify-center text-white"><span className="font-bold text-sm">X</span></div>
    <div className="w-[28px] h-[28px] bg-[#FF0000] rounded-full flex items-center justify-center text-white"><div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[4px] border-l-white border-b-[3px] border-b-transparent ml-0.5"></div></div>
    <div className="w-[28px] h-[28px] bg-[#229ED9] rounded-full flex items-center justify-center text-white"><Send className="w-3 h-3 -ml-0.5 mt-0.5"/></div>
    
    <div className="w-[28px] h-[28px] bg-[#5865F2] rounded-full flex items-center justify-center text-white"><MessageSquare className="w-3 h-3 fill-current"/></div>
    <div className="w-[28px] h-[28px] bg-[#0A66C2] rounded-md flex items-center justify-center text-white font-bold text-[10px]">in</div>
    <div className="w-[28px] h-[28px] bg-[#FFFC00] rounded-full flex items-center justify-center text-black"><Bot className="w-4 h-4" /></div>
    <div className="w-[28px] h-[28px] bg-[#25D366] rounded-full flex items-center justify-center text-white"><Phone className="w-3.5 h-3.5 fill-current"/></div>
    <div className="w-[28px] h-[28px] bg-[#FF4500] rounded-full flex items-center justify-center text-white"><Bot className="w-3.5 h-3.5"/></div>
    <div className="w-[28px] h-[28px] bg-[#21759B] rounded-full flex items-center justify-center text-white"><span className="font-serif font-bold text-sm">W</span></div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-white text-gray-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[240px] border-r border-gray-100 flex flex-col h-full shrink-0">
        <div className="p-5 pb-4 flex items-center gap-2">
          <ClawLogo className="w-6 h-6" />
          <span className="font-bold text-lg tracking-tight">SocialClaw</span>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
          <div className="space-y-0.5">
            <SidebarItem label="Home" icon={Home} active />
            <SidebarItem label="Post schedule" icon={Calendar} />
            <SidebarItem label="Media" icon={ImageIcon} />
            <SidebarItem label="AI Agent" icon={Bot} />
            <SidebarItem label="Accounts" icon={Users} dot />
          </div>

          <div className="pt-2 border-t border-gray-100 space-y-0.5">
            <SidebarItem label="Viral Video" icon={Video} badge="BETA" />
            <SidebarItem label="Slideshow Cloner" icon={Copy} badge="LAB" />
          </div>

          <div className="pt-2 border-t border-gray-100 space-y-0.5">
            <SidebarItem label="API" icon={Code} />
            <SidebarItem label="Agent Skills" icon={Wrench} />
            <SidebarItem label="Connector (MCP)" icon={PlugZap} />
            <SidebarItem label="CLI" icon={TerminalSquare} />
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 space-y-4">
          <button className="w-full bg-gradient-to-b from-[#2A2A35] to-[#1A1A24] text-white py-2 px-4 text-[13px] rounded-xl flex items-center justify-center gap-2 font-medium shadow-md shadow-gray-200 hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            New post
          </button>
          
          <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#1A56DB] text-white rounded-full flex items-center justify-center font-bold text-sm">
                K
              </div>
              <span className="font-semibold text-sm">Kai Bennett</span>
            </div>
            <Settings className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative bg-white flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="px-8 py-6 flex items-center justify-between shrink-0">
          <h1 className="text-[22px] font-bold text-black tracking-tight">Hello, Kai</h1>
          <button className="flex items-center gap-2.5 bg-[#E5F7ED] px-3 py-1.5 rounded-full border border-[#D1EEDC] hover:bg-[#D5EFE0] transition-colors">
            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
              <Banknote className="w-3.5 h-3.5 text-green-600" />
            </div>
            <div className="text-left flex flex-col">
              <span className="text-[12px] font-bold text-black leading-tight">Become an affiliate</span>
              <span className="text-[10px] text-gray-600">Earn 50% recurring revenue</span>
            </div>
          </button>
        </header>

        {/* Bento Grid */}
        <div className="px-8 flex-1 overflow-y-auto pb-40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[1000px]">
            
            {/* Card 1: Connect Accounts */}
            <div className="md:col-span-2 rounded-[24px] bg-[#DBEAFA] p-6 relative flex flex-col min-h-[220px] group cursor-pointer hover:shadow-sm transition-all border border-[#D0E2F5]/50">
              <div className="flex items-center gap-4 mb-6 mt-1">
                <div className="w-[72px] h-[72px] bg-white rounded-[20px] border-[3px] border-[#FA5252] flex items-center justify-center shadow-sm relative z-10 shrink-0">
                  <ClawLogo className="w-10 h-10" />
                </div>
                <div className="text-lg font-bold text-gray-400">+</div>
                <SocialLogos />
              </div>
              <div className="mt-auto">
                <h2 className="text-[24px] font-bold text-black leading-tight tracking-tight">Connect accounts</h2>
                <p className="text-gray-500 font-medium text-[14px] mt-0.5">Post to all socials</p>
              </div>
            </div>

            {/* Card 2: Post and Schedule */}
            <div className="md:col-span-1 rounded-[24px] bg-[#CEEBCB] p-6 relative flex flex-col min-h-[220px] overflow-hidden cursor-pointer hover:shadow-sm transition-all border border-[#C2E3C0]/50">
              <div className="absolute top-5 -right-5 bg-white/60 backdrop-blur-md border border-white/80 p-2.5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] transform -rotate-[8deg] w-[160px] pointer-events-none">
                <div className="flex gap-1.5 mb-2.5 text-[8px] font-bold text-gray-400">
                  <span className="bg-white px-1.5 py-0.5 rounded shadow-sm text-black">Today</span>
                  <span className="py-0.5">Last 7 days</span>
                  <span className="py-0.5">Last month</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[7px] font-bold text-gray-400 mb-1">
                  <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[8px] font-semibold text-gray-600">
                  {[...Array(28)].map((_, i) => (
                    <span key={i} className={`py-0.5 rounded-[4px] ${i === 12 ? 'bg-black text-white shadow-sm' : 'hover:bg-white/50'}`}>
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-auto relative z-10">
                <h2 className="text-[24px] font-bold text-black leading-tight tracking-tight w-2/3">Post and<br/>Schedule</h2>
              </div>
            </div>

            {/* Card 3: Manage with AI */}
            <div className="md:col-span-1 rounded-[24px] bg-[#FAD1E6] p-6 relative flex flex-col min-h-[220px] overflow-hidden cursor-pointer hover:shadow-sm transition-all border border-[#F2C7DD]/50">
              <div className="absolute top-6 left-6 flex flex-col gap-2 w-[180px] pointer-events-none">
                <div className="flex gap-1.5">
                   <div className="h-[60px] flex-1 bg-[#1A1A1A] rounded-xl overflow-hidden relative border border-white/20 shadow-lg">
                      <Image src="https://picsum.photos/seed/desk1/200/100" width={100} height={76} className="opacity-50 object-cover w-full h-full" alt="video" />
                      <span className="absolute bottom-1 right-1 text-[8px] text-white font-medium bg-black/70 px-1 py-0.5 rounded shadow-sm">0:31</span>
                   </div>
                   <div className="h-[60px] flex-1 bg-[#1A1A1A] rounded-xl overflow-hidden relative border border-white/20 shadow-lg">
                      <Image src="https://picsum.photos/seed/laptop2/200/100" width={100} height={76} className="opacity-50 object-cover w-full h-full" alt="video" />
                      <span className="absolute bottom-1 right-1 text-[8px] text-white font-medium bg-black/70 px-1 py-0.5 rounded shadow-sm">0:18</span>
                   </div>
                </div>
                <div className="bg-black text-white text-[10px] p-2.5 rounded-xl shadow-xl leading-snug font-medium w-full">
                  Schedule these to my Instagram and YouTube Shorts
                </div>
              </div>
              <div className="mt-auto relative z-10">
                <h2 className="text-[24px] font-bold text-black leading-tight tracking-tight">Manage<br/>with AI</h2>
              </div>
            </div>

            {/* Card 4: Integrate */}
            <div className="md:col-span-1 rounded-[24px] bg-[#FDE2CC] p-6 relative flex flex-col min-h-[220px] overflow-hidden cursor-pointer hover:shadow-sm transition-all border border-[#F3D5BD]/50">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[85%] bg-[#FDFBF7] rounded-xl shadow-xl border border-white/60 overflow-hidden text-left pointer-events-none">
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-black/5 bg-white/50">
                  <div className="w-2 h-2 rounded-full bg-[#FF5F56] border border-black/10"></div>
                  <div className="w-2 h-2 rounded-full bg-[#FFBD2E] border border-black/10"></div>
                  <div className="w-2 h-2 rounded-full bg-[#27C93F] border border-black/10"></div>
                  <span className="text-[7px] text-gray-500 font-mono ml-1.5 truncate">Desktop -- Post message to X account</span>
                </div>
                <div className="p-2.5 font-mono text-[9px] text-gray-800 leading-relaxed bg-[#FDFBF7]">
                  <div className="flex items-center gap-1.5 font-bold mb-0.5">
                    <span className="text-orange-500 text-[12px] -mt-0.5">■</span> Claude Code <span className="text-gray-400 font-normal ml-0.5">v2.1.185</span>
                  </div>
                  <div className="text-gray-500 mb-2 leading-tight">Opus 4.5 with medium effort<br/>~/Desktop</div>
                  <div className="bg-gray-200 text-black px-1.5 py-0.5 rounded-[4px] mb-2 inline-block font-semibold shadow-sm">Can you post "Hey" to my X account?</div>
                  <div className="text-gray-700 mb-1">I'll use the SocialClaw skill to post this for you.</div>
                  <div className="flex items-center gap-1 font-bold text-gray-800">
                    <span className="text-green-500 text-[12px] -mt-0.5">●</span> Skill(socialclaw:socialclaw)
                  </div>
                  <div className="text-gray-500 ml-3 font-medium">Successfully loaded skill</div>
                </div>
              </div>
              <div className="mt-auto relative z-10">
                <h2 className="text-[24px] font-bold text-black leading-tight tracking-tight">Integrate</h2>
                <p className="text-gray-600 font-medium text-[14px] mt-0.5">Connect to your AI Agent</p>
              </div>
            </div>

            {/* Card 5: Generate Content */}
            <div className="md:col-span-1 rounded-[24px] bg-[#D8EAFC] p-6 relative flex flex-col min-h-[220px] overflow-hidden cursor-pointer hover:shadow-sm transition-all border border-[#CDE1F4]/50">
              <div className="absolute top-6 left-6 w-[140px] h-[86px] rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-2 border-white/30 pointer-events-none">
                <Image src="https://picsum.photos/seed/face/300/200" width={160} height={100} className="w-full h-full object-cover" alt="AI Face" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-2.5 pb-2">
                  <div className="text-white text-[10px] font-semibold leading-[1.2] text-center w-full tracking-wide">I'm sorry, AI can<br/>do what now?</div>
                </div>
              </div>
              <div className="mt-auto relative z-10">
                <h2 className="text-[24px] font-bold text-black leading-tight tracking-tight">Generate<br/>Content</h2>
                <p className="text-gray-600 font-medium text-[14px] mt-0.5">Photos, videos, sound</p>
              </div>
            </div>

          </div>
        </div>

        {/* Floating Input Bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[640px] z-50">
          <div className="bg-white rounded-[28px] shadow-[0_12px_40px_rgb(0,0,0,0.08)] border border-gray-100 flex flex-col overflow-hidden">
            {/* Tabs */}
            <div className="flex items-center gap-6 px-6 py-2.5 border-b border-gray-50 bg-white">
              <button className="flex items-center gap-2 text-[12px] font-bold text-black"><Sparkles className="w-3.5 h-3.5"/> Assistant</button>
              <button className="flex items-center gap-2 text-[12px] text-gray-500 font-semibold hover:text-black transition-colors"><ImageIcon className="w-3.5 h-3.5"/> Image</button>
              <button className="flex items-center gap-2 text-[12px] text-gray-500 font-semibold hover:text-black transition-colors"><Video className="w-3.5 h-3.5"/> Video</button>
              <button className="flex items-center gap-2 text-[12px] text-gray-500 font-semibold hover:text-black transition-colors"><Music className="w-3.5 h-3.5"/> Sound</button>
              <button className="flex items-center gap-2 text-[12px] text-gray-500 font-semibold hover:text-black transition-colors"><UserIcon className="w-3.5 h-3.5"/> Avatar</button>
            </div>
            {/* Input Area */}
            <div className="flex items-center gap-3 px-4 py-2.5 bg-white">
              <button className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black rounded-full transition-colors shrink-0">
                <Plus className="w-4 h-4" />
              </button>
              <input type="text" placeholder="Ask anything" className="flex-1 outline-none text-[14px] placeholder:text-gray-400 font-medium bg-transparent" />
              <button className="w-8 h-8 rounded-full bg-[#E5E7EB] flex items-center justify-center hover:bg-[#D1D5DB] transition-colors shrink-0">
                <ArrowUp className="w-4 h-4 text-white stroke-[3] drop-shadow-sm" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Chat Bubble */}
        <button className="absolute bottom-8 right-8 w-14 h-14 bg-[#111] hover:bg-black text-white rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 z-50">
          <MessageSquare className="w-6 h-6 fill-current text-white" />
        </button>

      </main>
    </div>
  );
}
