import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Copy, 
  Check, 
  Facebook, 
  Instagram, 
  Smartphone, 
  RefreshCw,
  Sparkles,
  ChevronRight,
  Youtube,
  User,
  Users,
  Target,
  FileText,
  Layout,
  MessageSquare,
  Package,
  MapPin,
  Heart
} from "lucide-react";
import { cn } from "./lib/utils";

type CaptionResult = {
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
};

type Platform = "facebook" | "instagram" | "tiktok" | "youtube";

const CATEGORIES = [
  { id: "food", label: "อาหาร/คาเฟ่", icon: Heart },
  { id: "product", label: "สินค้าทั่วไป", icon: Package },
  { id: "place", label: "สถานที่/เที่ยว", icon: MapPin },
  { id: "service", label: "บริการ/คลินิก", icon: Target },
  { id: "general", label: "ทั่วไป", icon: MessageSquare },
];

const TONES = [
  { id: "friendly", label: "เป็นกันเอง" },
  { id: "formal", label: "ทางการ/หรูหรา" },
  { id: "funny", label: "ฮาๆ/อ้อนๆ" },
  { id: "praising", label: "อวยยศ/ระดับเทพ" },
  { id: "genz", label: "GenZ 2026 (ฉ่ำมาก)" },
  { id: "lu", label: "ภาษาลู (ไวรัล)" },
];

export default function App() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("food");
  const [details, setDetails] = useState("");
  const [tone, setTone] = useState("เป็นกันเอง");
  const [persona, setPersona] = useState("first");
  const [gender, setGender] = useState("neutral");
  const [style, setStyle] = useState("storytelling");
  const [length, setLength] = useState("medium");
  const [antiAi, setAntiAi] = useState(true);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CaptionResult | null>(null);
  const [activePlatform, setActivePlatform] = useState<Platform>("facebook");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!title || !details) return;

    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          title, 
          category, 
          details, 
          tone, 
          persona, 
          gender, 
          style, 
          length,
          antiAi
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (error) {
      console.error("Error generating captions:", error);
      alert("ขออภัย เกิดข้อผิดพลาดในการสร้างแคปชั่น กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const platforms: { id: Platform; icon: any; label: string; color: string }[] = [
    { id: "facebook", icon: Facebook, label: "Facebook", color: "text-[#1877F2]" },
    { id: "instagram", icon: Instagram, label: "Instagram", color: "text-[#E4405F]" },
    { id: "tiktok", icon: Smartphone, label: "TikTok", color: "text-[#000000]" },
    { id: "youtube", icon: Youtube, label: "YouTube", color: "text-[#FF0000]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff9a9e] via-[#fad0c4] to-[#fbc2eb] text-gray-800 font-sans selection:bg-rose-100 selection:text-rose-900 pb-12">
      {/* Header */}
      <header className="border-b border-white/40 bg-white/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/40 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/40 shadow-lg">
              <span className="text-2xl">🚀</span>
            </div>
            <div>
              <h1 className="font-bold text-2xl tracking-tight text-gray-800">APOST</h1>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-600">SwSw Visuals Co • AI Content Engine</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-bold text-gray-700">
            <div className="px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-[10px] uppercase tracking-widest">
              Humanized AI v2026
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Left Column: Form (xl:col-span-4) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-5 space-y-6"
          >
            <div className="bg-white/40 backdrop-blur-xl p-8 rounded-[32px] border border-white/50 shadow-2xl flex flex-col gap-6">
              <h2 className="text-2xl font-bold text-gray-800 border-b border-white/20 pb-4 flex items-center gap-2">
                <Sparkles className="text-rose-500" size={24} /> ปั้นแคปชั่นให้ปัง
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Topic and Category */}
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">หัวข้อ / ชื่อสินค้า-ร้าน</label>
                  <input 
                    type="text"
                    placeholder="เช่น กะเพราถาดเจ้าเก่า"
                    className="w-full bg-white/50 border border-white/60 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300 transition-all placeholder:text-gray-400"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1 mb-2 block">หมวดหมู่</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setCategory(cat.id)}
                        className={cn(
                          "py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border",
                          category === cat.id 
                            ? "bg-white/80 border-rose-300 text-rose-600 shadow-sm" 
                            : "bg-white/10 border-white/40 text-gray-600 hover:bg-white/20"
                        )}
                      >
                        <cat.icon size={14} />
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">รายละเอียดสินค้า/รีวิว</label>
                  <textarea 
                    rows={4}
                    placeholder="ใส่จุดเด่น โปรโมชั่น หรือบรรยากาศ..."
                    className="w-full bg-white/50 border border-white/60 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300 transition-all resize-none placeholder:text-gray-400"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                {/* Persona & Gender */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1 flex items-center gap-1">
                    <User size={14} /> มุมมองเล่าเรื่อง
                  </label>
                  <div className="flex bg-white/20 rounded-2xl p-1 border border-white/40">
                    <button 
                      onClick={() => setPersona("first")}
                      className={cn("flex-1 py-2 text-xs font-bold rounded-xl transition-all", persona === "first" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}
                    >บุคคลที่ 1</button>
                    <button 
                      onClick={() => setPersona("third")}
                      className={cn("flex-1 py-2 text-xs font-bold rounded-xl transition-all", persona === "third" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}
                    >บุคคลที่ 3</button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1 flex items-center gap-1">
                    <Users size={14} /> เพศ/หางเสียง
                  </label>
                  <div className="flex bg-white/20 rounded-2xl p-1 border border-white/40 text-[10px]">
                    <button onClick={() => setGender("male")} className={cn("flex-1 py-2 font-bold rounded-xl", gender === "male" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>ชาย</button>
                    <button onClick={() => setGender("female")} className={cn("flex-1 py-2 font-bold rounded-xl", gender === "female" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>หญิง</button>
                    <button onClick={() => setGender("neutral")} className={cn("flex-1 py-2 font-bold rounded-xl", gender === "neutral" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>กลาง</button>
                  </div>
                </div>

                {/* Tone & Style */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">สไตล์</label>
                  <div className="flex bg-white/20 rounded-2xl p-1 border border-white/40">
                    <button onClick={() => setStyle("structured")} className={cn("flex-1 py-2 text-[10px] font-bold rounded-xl", style === "structured" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>แบบหัวข้อ</button>
                    <button onClick={() => setStyle("storytelling")} className={cn("flex-1 py-2 text-[10px] font-bold rounded-xl", style === "storytelling" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>เล่าเรื่อง</button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">ความยาว</label>
                  <div className="flex bg-white/20 rounded-2xl p-1 border border-white/40 text-[10px]">
                    <button onClick={() => setLength("short")} className={cn("flex-1 py-2 font-bold rounded-xl", length === "short" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>สั้น</button>
                    <button onClick={() => setLength("medium")} className={cn("flex-1 py-2 font-bold rounded-xl", length === "medium" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>กลาง</button>
                    <button onClick={() => setLength("long")} className={cn("flex-1 py-2 font-bold rounded-xl", length === "long" ? "bg-white shadow-sm text-rose-600" : "text-gray-500")}>ยาว</button>
                  </div>
                </div>

                <div className="md:col-span-2 flex items-center justify-between bg-white/20 p-4 rounded-2xl border border-white/40">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">Anti-AI Tone (Humanized)</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">ลบคำประดิษฐ์ AI ให้ดูเป็นธรรมชาติ</span>
                  </div>
                  <button 
                    onClick={() => setAntiAi(!antiAi)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all relative border border-white/40 shadow-inner",
                      antiAi ? "bg-rose-500" : "bg-gray-300"
                    )}
                  >
                    <motion.div 
                      animate={{ x: antiAi ? 24 : 2 }}
                      className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">น้ำเสียงและมูด</label>
                  <select 
                    className="w-full bg-white/50 border border-white/60 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-rose-300 transition-all font-bold text-sm"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    {TONES.map(t => (
                      <option key={t.id} value={t.label}>{t.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading || !title || !details}
                className={cn(
                  "mt-4 w-full py-5 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold rounded-2xl shadow-lg transition-all",
                  loading || !title || !details
                    ? "opacity-50 cursor-not-allowed"
                    : "shadow-rose-200 hover:brightness-110 active:scale-95"
                )}
              >
                {loading ? (
                  <RefreshCw size={24} className="animate-spin mx-auto" />
                ) : (
                  <span className="flex items-center justify-center gap-2 text-lg">
                    เสกแคปชั่นปังๆ ✨
                  </span>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Results (xl:col-span-8) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-7 flex flex-col bg-white/20 backdrop-blur-md rounded-[32px] border border-white/40 shadow-2xl overflow-hidden min-h-[600px]"
          >
            {/* Platform Tabs */}
            <div className="flex border-b border-white/30 bg-white/10 overflow-x-auto">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePlatform(p.id)}
                  className={cn(
                    "flex-1 min-w-[120px] py-6 text-xs font-black transition-all relative flex items-center justify-center gap-2",
                    activePlatform === p.id 
                      ? "text-gray-800" 
                      : "text-gray-500 hover:bg-white/10"
                  )}
                >
                  <p.icon size={16} className={activePlatform === p.id ? p.color : ""} />
                  {p.label.toUpperCase()}
                  {activePlatform === p.id && (
                    <motion.div 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-rose-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 p-8 flex flex-col">
              {!result && !loading && (
                <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center">
                  <div className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center shadow-lg border border-white/50">
                    <Sparkles size={40} className="text-rose-300" />
                  </div>
                  <div>
                    <h3 className="font-black text-2xl text-gray-800">รอดูความปังตรงนี้</h3>
                    <p className="text-gray-600 mt-2 font-medium max-w-sm mx-auto">
                      กรอกรายละเอียดด้านซ้าย แล้วให้ AI ของ SwSw Visuals เสกความมหัศจรรย์ออกมา
                    </p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center space-y-8 relative overflow-hidden">
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-rose-50/50 to-transparent pointer-events-none"
                    animate={{ 
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="relative">
                    <div className="w-32 h-32 border-[6px] border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
                    <Sparkles size={32} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-rose-500" />
                  </div>
                  <div className="space-y-2 text-center relative z-10">
                    <h3 className="font-black text-3xl text-gray-800">Humanizing Content...</h3>
                    <p className="text-gray-600 font-bold tracking-widest text-xs uppercase">กำลังคัดเลือกคำที่ดูเป็นธรรมชาติที่สุด</p>
                  </div>
                </div>
              )}

              {result && !loading && (
                <div className="flex-1 flex flex-col h-full">
                  <div className="flex-1 bg-white/60 rounded-[28px] p-8 shadow-inner border border-white/50 overflow-auto scrollbar-hide backdrop-blur-sm">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePlatform}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-gray-800 leading-relaxed whitespace-pre-wrap text-[17px] font-medium"
                      >
                        {result[activePlatform]}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-2 text-[10px] font-black text-rose-600 bg-rose-50/50 px-4 py-1.5 rounded-full border border-rose-100 uppercase tracking-[0.1em] self-start">
                        <span>✓ Humanized Check</span>
                        <span>•</span>
                        <span>Anti-AI Tone Active</span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-2">Copied text will match platform requirements</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(result[activePlatform])}
                      className={cn(
                        "w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-gray-900 text-white font-black rounded-2xl hover:bg-black transition-all shadow-xl active:scale-95 group",
                        copied && "bg-green-600"
                      )}
                    >
                      {copied ? (
                        <Check size={22} />
                      ) : (
                        <Copy size={22} className="group-hover:scale-110 transition-transform" />
                      )}
                      {copied ? "คัดลอกแล้ว!" : "คัดลอกแคปชั่น"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-12 text-center space-y-4 px-6 pb-8">
        <div className="flex justify-center gap-4">
           {platforms.map(p => (
             <div key={p.id} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-gray-600 backdrop-blur-sm border border-white/40 shadow-sm hover:text-rose-500 cursor-pointer transition-colors">
               <p.icon size={18} />
             </div>
           ))}
        </div>
        <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.3em]">
          APOST Engine • v2.4.0 • Designed for Perfection
        </p>
      </footer>
    </div>
  );
}
