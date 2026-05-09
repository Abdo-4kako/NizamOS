"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, ShieldCheck, Zap, BarChart3, Globe, 
  CheckCircle2, Command, ChevronRight, Languages,
  Smartphone, Bell, ScanLine, TrendingUp, LayoutDashboard, Database, Activity,
  Menu, X, ArrowUpRight, ArrowDownRight, Package, Users
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function SaaSPage() {
  // اللغة الافتراضية أصبحت الإنجليزية
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      nav: { login: "دخول النظام", register: "ابدأ مجاناً", features: "المميزات", pricing: "الباقات" },
      hero: {
        badge: "الإصدار 2.0 من النظام متاح الآن",
        title: "تحكم في مصنعك",
        titleGradient: "بذكاء وأرقام حية",
        desc: "منصة سحابية متطورة تدير فروعك، ترصد المخزون، وتحلل بياناتك المالية في لوحة تحكم واحدة مصممة للمستقبل.",
        cta: "ابدأ رحلتك الآن",
        secondaryCta: "شاهد لوحة التحكم"
      },
      stats: [
        { label: "عملية ناجحة", val: "+1M" },
        { label: "مصنع نشط", val: "+500" },
        { label: "دقة البيانات", val: "99.9%" },
        { label: "دعم فني", val: "24/7" }
      ],
      dashboard: {
        kpis: [
          { title: "إجمالي المبيعات", val: "$124,500", growth: "+14.5%", isUp: true },
          { title: "العمالة النشطة", val: "842", growth: "+5.2%", isUp: true },
          { title: "المصروفات", val: "$32,100", growth: "-2.4%", isUp: false },
        ],
        chartTitle: "أداء الإنتاج الأسبوعي",
        table: {
          title: "حالة الفروع والمستودعات",
          headers: ["الفرع", "الحالة", "قيمة المخزون", "الطلبات"],
          rows: [
            { name: "المصنع الرئيسي (أكتوبر)", status: "ممتاز", statusColor: "text-emerald-400 bg-emerald-400/10", val: "$450k", orders: "1,240" },
            { name: "فرع التوزيع (القاهرة)", status: "منخفض", statusColor: "text-yellow-400 bg-yellow-400/10", val: "$85k", orders: "412" },
            { name: "مستودع الإسكندرية", status: "حرج", statusColor: "text-red-400 bg-red-400/10", val: "$12k", orders: "89" },
          ]
        }
      },
      features: {
        title: "بنية تحتية تليق بطموحك",
        desc: "لم نصمم مجرد أداة، بل صممنا عقلاً رقمياً يراقب، يحلل، ويوجه إمبراطوريتك الصناعية.",
        items: [
          { title: "إدارة الفروع المتعددة", desc: "ربط لحظي بين المصانع والمستودعات ونقاط البيع في شاشة واحدة." },
          { title: "تحليلات مالية عميقة", desc: "تقارير أرباح وخسائر دقيقة مع تتبع مباشر للمصروفات." },
          { title: "أمان سيبراني متقدم", desc: "تشفير عسكري لبياناتك على خوادم NizamOS الخاصة." }
        ]
      },
      mobileSection: {
        tag: "التطبيق الذكي",
        title: "مصنعك بالكامل في جيبك",
        desc: "سافر وتابع أعمالك بسلام. التطبيق يرسل لك إشعارات ذكية لنقص المخزون ويسمح لك بمراجعة الأرقام من أي مكان.",
        features: [
          { icon: <Bell size={16}/>, text: "تنبيهات فورية للمخزون الحرج" },
          { icon: <ScanLine size={16}/>, text: "ماسح باركود ذكي للعمليات" },
          { icon: <TrendingUp size={16}/>, text: "مراقبة الإيرادات لحظة بلحظة" }
        ],
        appMockup: {
          balance: "الرصيد المتاح",
          val: "$1,240,500",
          branches: [
            { name: "المصنع الرئيسي", items: "1,240 صنف" },
            { name: "فرع الإسكندرية", items: "412 صنف" },
            { name: "مستودع العبور", items: "89 صنف" },
          ]
        }
      },
      pricing: {
        title: "استثمر في كفاءة عملك",
        tiers: {
          basic: { name: "الأساسية", price: "79", features: ["فرع واحد", "3 مستخدمين", "دعم فني عادي"] },
          business: { name: "الأعمال", price: "120", features: ["5 فروع", "مستخدمين لا محدود", "تقارير حية", "مدير حساب"] },
          enterprise: { name: "المؤسسات", price: "299", features: ["فروع لا محدودة", "سيرفر خاص", "ذكاء اصطناعي"] }
        }
      },
      ctaSection: {
        title: "جاهز لتغيير قواعد اللعبة؟",
        desc: "انضم لأكثر من 500 مصنع يعتمدون على NizamOS يومياً لإدارة نجاحهم.",
        button: "ابدأ نسختك التجريبية"
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      nav: { login: "Sign In", register: "Start Free", features: "Features", pricing: "Pricing" },
      hero: {
        badge: "NizamOS v2.0 is Live",
        title: "Command Your Factory",
        titleGradient: "With Live Data",
        desc: "An advanced cloud platform to manage branches, track inventory, and analyze financials in one futuristic dashboard.",
        cta: "Start Your Journey",
        secondaryCta: "View Dashboard"
      },
      stats: [
        { label: "Operations", val: "+1M" },
        { label: "Active Factories", val: "+500" },
        { label: "Data Accuracy", val: "99.9%" },
        { label: "Support", val: "24/7" }
      ],
      dashboard: {
        kpis: [
          { title: "Total Revenue", val: "$124,500", growth: "+14.5%", isUp: true },
          { title: "Active Workers", val: "842", growth: "+5.2%", isUp: true },
          { title: "Expenses", val: "$32,100", growth: "-2.4%", isUp: false },
        ],
        chartTitle: "Weekly Production",
        table: {
          title: "Branches & Warehouses Status",
          headers: ["Branch", "Status", "Stock Value", "Orders"],
          rows: [
            { name: "Main Factory (Oct)", status: "Good", statusColor: "text-emerald-400 bg-emerald-400/10", val: "$450k", orders: "1,240" },
            { name: "Distribution (Cairo)", status: "Low", statusColor: "text-yellow-400 bg-yellow-400/10", val: "$85k", orders: "412" },
            { name: "Alex Warehouse", status: "Critical", statusColor: "text-red-400 bg-red-400/10", val: "$12k", orders: "89" },
          ]
        }
      },
      features: {
        title: "Infrastructure For Your Ambition",
        desc: "We didn't build a tool; we built a digital brain that monitors and guides your industrial empire.",
        items: [
          { title: "Multi-Branch Management", desc: "Real-time connection between factories, warehouses, and POS." },
          { title: "Deep Financial Analytics", desc: "Accurate P&L reports with live expense tracking." },
          { title: "Advanced Cyber Security", desc: "Military-grade encryption for your data on NizamOS servers." }
        ]
      },
      mobileSection: {
        tag: "Mobile App",
        title: "Your Entire Factory in Your Pocket",
        desc: "Travel and monitor your business in peace. Get smart alerts for low stock and review numbers from anywhere.",
        features: [
          { icon: <Bell size={16}/>, text: "Instant critical stock alerts" },
          { icon: <ScanLine size={16}/>, text: "Smart barcode operations scanner" },
          { icon: <TrendingUp size={16}/>, text: "Real-time revenue monitoring" }
        ],
        appMockup: {
          balance: "Available Balance",
          val: "$1,240,500",
          branches: [
            { name: "Main Factory", items: "1,240 Items" },
            { name: "Alex Branch", items: "412 Items" },
            { name: "Obour Warehouse", items: "89 Items" },
          ]
        }
      },
      pricing: {
        title: "Invest in Your Efficiency",
        tiers: {
          basic: { name: "Basic", price: "79", features: ["1 Branch", "3 Users", "Standard Support"] },
          business: { name: "Business", price: "120", features: ["5 Branches", "Unlimited Users", "Live Reports", "Account Manager"] },
          enterprise: { name: "Enterprise", price: "299", features: ["Unlimited Branches", "Dedicated Server", "AI Features"] }
        }
      },
      ctaSection: {
        title: "Ready to Change the Game?",
        desc: "Join over 500 factories relying on NizamOS daily to manage their success.",
        button: "Start Your Free Trial"
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <div className={`min-h-screen bg-[#0C0E14] text-slate-300 ${t.font} selection:bg-[#00C896] selection:text-[#0C0E14] overflow-x-hidden relative`} dir={t.dir}>
      
      {/* 1. CSS Noise Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.025] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* 2. Abstract Glow Orbs & Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[60%] md:w-[40%] h-[50%] rounded-full bg-[#00C896]/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] md:w-[40%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-40 py-3 lg:py-4 border-b border-white/5 bg-[#0C0E14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-[#00C896] to-emerald-600 rounded-md flex items-center justify-center text-[#0C0E14] shadow-[0_0_15px_rgba(0,200,150,0.5)]">
              <Command size={16} strokeWidth={3} />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-wider">NizamOS</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-6">
            <Link href="#features" className="text-xs font-medium text-slate-400 hover:text-white transition-colors">{t.nav.features}</Link>
            <Link href="#pricing" className="text-xs font-medium text-slate-400 hover:text-white transition-colors">{t.nav.pricing}</Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => setLang(isAr ? 'en' : 'ar')} className="hidden sm:flex text-slate-400 hover:text-white font-bold text-[10px] items-center gap-1 bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-md transition-colors">
              <Languages size={12} /> {isAr ? 'EN' : 'عربي'}
            </button>
            <Link href="/login" className="hidden sm:block text-xs font-semibold text-slate-300 hover:text-white transition-colors">
              {t.nav.login}
            </Link>
            <Link href="/register" className="hidden sm:block px-4 py-2 bg-[#00C896] text-[#0C0E14] text-xs font-bold rounded-md hover:bg-[#00a87d] transition-all shadow-[0_0_15px_rgba(0,200,150,0.3)] hover:shadow-[0_0_20px_rgba(0,200,150,0.5)]">
              {t.nav.register}
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-1.5 text-slate-300 hover:text-white bg-white/5 rounded-md border border-white/5">
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0C0E14] border-b border-white/5 px-4 py-5 flex flex-col gap-3 overflow-hidden"
            >
              <Link href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 text-sm font-medium p-2 bg-white/5 rounded-md">{t.nav.features}</Link>
              <Link href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300 text-sm font-medium p-2 bg-white/5 rounded-md">{t.nav.pricing}</Link>
              <div className="flex justify-between items-center px-2 mt-1">
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-bold">
                  {t.nav.login}
                </Link>
                <button onClick={() => { setLang(isAr ? 'en' : 'ar'); setIsMobileMenuOpen(false); }} className="text-slate-300 font-bold text-[10px] flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-md">
                  <Languages size={12} /> {isAr ? 'EN' : 'عربي'}
                </button>
              </div>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center px-4 py-3 mt-1 bg-[#00C896] text-[#0C0E14] text-xs font-bold rounded-md">
                {t.nav.register}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10">
        
        {/* === HERO SECTION === */}
        <section className="pt-28 sm:pt-36 pb-16 px-4 md:px-6 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] text-[9px] sm:text-[10px] font-bold mb-5 sm:mb-6 backdrop-blur-md">
              <Zap size={12} fill="currentColor" /> {t.hero.badge}
            </div>
            {/* تصغير العناوين لتصبح أكثر احترافية وأقل ضخامة */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-4 sm:mb-5 leading-tight text-white tracking-tight">
              {t.hero.title} <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] to-teal-400">{t.hero.titleGradient}</span>
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              {t.hero.desc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full px-4 sm:px-0">
              <Link href="/register" className="w-full sm:w-auto px-6 py-3 bg-[#00C896] text-[#0C0E14] font-bold text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-[#00a87d] transition-all shadow-[0_0_20px_rgba(0,200,150,0.3)] hover:scale-105">
                {t.hero.cta} {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </Link>
              <Link href="#features" className="w-full sm:w-auto px-6 py-3 bg-white/5 border border-white/10 text-white font-medium text-sm rounded-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                <LayoutDashboard size={16} className="text-slate-400" /> {t.hero.secondaryCta}
              </Link>
            </div>
          </motion.div>
        </section>

        {/* === STATS BAR === */}
        <section className="max-w-4xl mx-auto px-4 md:px-6 mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 backdrop-blur-xl">
              {t.stats.map((s, i) => (
                <div key={i} className={`flex flex-col items-center justify-center ${i !== 0 && (!isAr ? 'md:border-l' : 'md:border-r')} border-white/5`}>
                  <h4 className="text-xl sm:text-2xl font-black text-white mb-1">{s.val}</h4>
                  <p className="text-slate-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">{s.label}</p>
                </div>
              ))}
            </motion.div>
        </section>

        {/* === DASHBOARD MOCKUP (RESIZED & COMPACT) === */}
        <section className="max-w-5xl mx-auto px-4 md:px-6 mb-24 perspective-1000">
          <motion.div 
            initial={{ opacity: 0, rotateX: 10, y: 30 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full bg-[#11141D] border border-white/10 rounded-[1.5rem] shadow-[0_20px_80px_-20px_rgba(0,200,150,0.2)] flex flex-col overflow-hidden"
          >
            {/* Window Mac Header */}
            <div className="h-10 bg-[#0C0E14] border-b border-white/5 flex items-center px-4 gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
              <div className="mx-auto flex items-center gap-1.5 px-3 py-0.5 rounded md:rounded-md bg-white/5 text-slate-500 text-[10px] font-mono">
                <ShieldCheck size={10}/> app.nizamos.com
              </div>
            </div>

            <div className="flex flex-col lg:flex-row p-4 sm:p-5 gap-4">
              
              {/* Sidebar Skeleton (Compact) */}
              <div className="hidden lg:flex flex-col gap-3 w-48 border-l border-white/5 pl-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-[#00C896]/10 text-[#00C896] rounded-lg font-bold text-xs">
                  <LayoutDashboard size={14}/> Dashboard
                </div>
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex items-center gap-2 px-3 py-2 text-slate-500 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="w-4 h-4 rounded bg-slate-700/50"></div>
                    <div className="h-1.5 w-20 bg-slate-700/50 rounded"></div>
                  </div>
                ))}
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col gap-4">
                
                {/* Real KPIs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {t.dashboard.kpis.map((kpi, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-xl flex flex-col">
                      <p className="text-slate-400 text-xs font-medium mb-1.5">{kpi.title}</p>
                      <div className="flex items-end justify-between">
                        <h4 className="text-lg font-black text-white">{kpi.val}</h4>
                        <div className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded ${kpi.isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                          {kpi.isUp ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>} {kpi.growth}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Table & Chart Row */}
                <div className="flex flex-col xl:flex-row gap-4">
                  
                  {/* Real Table */}
                  <div className="flex-1 bg-white/5 border border-white/5 rounded-xl p-4 overflow-x-auto custom-scrollbar">
                    <h5 className="text-white text-xs font-bold mb-3 flex items-center gap-1.5">
                      <Database size={14} className="text-[#00C896]"/> {t.dashboard.table.title}
                    </h5>
                    <table className="w-full text-xs text-start min-w-[450px]">
                      <thead className="text-slate-500 border-b border-white/5">
                        <tr>
                          {t.dashboard.table.headers.map((h, i) => <th key={i} className="pb-2 font-medium px-2">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody className="text-slate-300">
                        {t.dashboard.table.rows.map((row, i) => (
                          <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="py-3 px-2 font-semibold text-white">{row.name}</td>
                            <td className="py-3 px-2">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${row.statusColor}`}>
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3 px-2 font-mono text-[11px]">{row.val}</td>
                            <td className="py-3 px-2 text-slate-400">{row.orders}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Weekly Bar Chart */}
                  <div className="w-full xl:w-64 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
                    <h5 className="text-white text-xs font-bold mb-4 flex items-center gap-1.5">
                      <BarChart3 size={14} className="text-[#00C896]"/> {t.dashboard.chartTitle}
                    </h5>
                    <div className="flex-1 flex items-end justify-between gap-1.5 mt-auto h-24">
                      {[40, 60, 45, 90, 65, 100, 80].map((h, i) => (
                        <div key={i} className="w-full bg-slate-800 rounded-t-sm relative group">
                          <div className="absolute bottom-0 w-full bg-gradient-to-t from-[#00C896]/20 to-[#00C896] rounded-t-sm transition-all duration-500 group-hover:from-teal-400" style={{ height: `${h}%` }}></div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* === FEATURES BENTO GRID (COMPACT) === */}
        <section id="features" className="max-w-6xl mx-auto px-4 md:px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-3">{t.features.title}</h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">{t.features.desc}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {t.features.items.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl backdrop-blur-sm hover:bg-white/10 hover:border-[#00C896]/30 hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0C0E14] border border-white/10 rounded-xl flex items-center justify-center mb-4 text-[#00C896] shadow-inner group-hover:scale-105 transition-transform">
                  {i === 0 ? <Globe size={20}/> : i === 1 ? <TrendingUp size={20}/> : <ShieldCheck size={20}/>}
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2 text-white">{f.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* === MOBILE PHONE SECTION (SMALLER MOCKUP) === */}
        <section className="py-20 relative overflow-hidden border-y border-white/5 bg-[#0A0C10]">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00C896]/10 via-[#0C0E14] to-[#0C0E14] z-0 pointer-events-none"></div>
          
          <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Resized Mobile Phone Mockup */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
              <div className="w-[240px] sm:w-[260px] h-[480px] sm:h-[520px] bg-[#0C0E14] border-[6px] border-slate-800 rounded-[2.5rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden flex-shrink-0 ring-1 ring-white/10">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-xl z-20"></div>
                
                {/* Phone Inside Screen */}
                <div className="p-4 pt-10 bg-[#11141D] h-full flex flex-col gap-3">
                  {/* App Header */}
                  <div className="flex justify-between items-center text-white">
                    <div className="font-bold text-xs">NizamOS Mobile</div>
                    <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[#00C896]">
                      <Bell size={12}/>
                    </div>
                  </div>
                  
                  {/* Gradient Balance Card */}
                  <div className="bg-gradient-to-br from-[#00C896] to-teal-700 rounded-xl p-4 text-[#0C0E14] shadow-md mt-1 relative overflow-hidden">
                    <div className="absolute top-[-20%] right-[-10%] w-16 h-16 bg-white/20 rounded-full blur-xl"></div>
                    <p className="text-[10px] font-bold opacity-80 mb-1">{t.mobileSection.appMockup.balance}</p>
                    <h4 className="text-xl font-black">{t.mobileSection.appMockup.val}</h4>
                  </div>
                  
                  {/* Live Branches List */}
                  <div className="flex-1 space-y-2 mt-1 overflow-hidden">
                    {t.mobileSection.appMockup.branches.map((b, i) => (
                      <div key={i} className="bg-white/5 p-3 rounded-lg border border-white/5 flex items-center gap-2.5 backdrop-blur-sm">
                        <div className="w-8 h-8 rounded-md bg-[#00C896]/10 flex items-center justify-center text-[#00C896] border border-[#00C896]/20">
                          <Package size={14}/>
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold text-white">{b.name}</div>
                          <div className="text-[10px] font-medium text-slate-400 mt-0.5">{b.items}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Bottom App Nav */}
                  <div className="mt-auto h-12 bg-[#0C0E14] rounded-xl border border-white/5 flex items-center justify-around text-slate-500">
                    <LayoutDashboard size={16} className="text-[#00C896]"/>
                    <ScanLine size={16} />
                    <Users size={16} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text Side (Resized Typography) */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-start">
              <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] text-[10px] font-bold mb-5">
                <Smartphone size={12} /> {t.mobileSection.tag}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 leading-tight text-white">{t.mobileSection.title}</h2>
              <p className="text-slate-400 mb-8 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">{t.mobileSection.desc}</p>
              
              <div className="space-y-4 flex flex-col items-center lg:items-start">
                {t.mobileSection.features.map((feat, i) => (
                  <div key={i} className={`flex items-center gap-3 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#00C896] shadow-inner flex-shrink-0">
                      {feat.icon}
                    </div>
                    <span className="text-slate-300 font-medium text-xs sm:text-sm">{feat.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* === PRICING === */}
        <section id="pricing" className="max-w-6xl mx-auto px-4 md:px-6 py-20">
          <div className="text-center mb-12">
             <h2 className="text-2xl md:text-4xl font-black text-white mb-3">{t.pricing.title}</h2>
             <div className="w-12 h-1 bg-[#00C896] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 items-center">
            {Object.entries(t.pricing.tiers).map(([key, tier]) => (
              <div key={key} className={`rounded-2xl p-6 md:p-8 transition-all ${key === 'business' ? 'bg-gradient-to-b from-[#11141D] to-[#0C0E14] text-white shadow-2xl scale-100 lg:scale-105 border border-[#00C896]/40 relative overflow-hidden' : 'bg-white/5 text-white border border-white/10'}`}>
                {key === 'business' && <div className="absolute top-0 right-0 w-24 h-24 bg-[#00C896]/10 blur-[30px] rounded-full"></div>}
                {key === 'business' && <div className="text-[9px] font-bold bg-[#00C896] text-[#0C0E14] inline-block px-2 py-0.5 rounded-full mb-3 uppercase tracking-wider">Most Popular</div>}
                <h3 className="text-lg font-bold mb-1.5">{tier.name}</h3>
                <div className="mb-5 flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-black">${tier.price}</span>
                  <span className="text-xs font-medium text-slate-500">/mo</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-300">
                      <CheckCircle2 size={16} className={key === 'business' ? 'text-[#00C896]' : 'text-slate-500'}/> {feat}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`block w-full py-2.5 md:py-3 text-center text-xs font-bold rounded-lg transition-all ${key === 'business' ? 'bg-[#00C896] text-[#0C0E14] hover:bg-[#00a87d] shadow-[0_0_15px_rgba(0,200,150,0.3)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/5'}`}>
                  {t.nav.register}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* === CTA BANNER === */}
        <section className="px-4 md:px-6 pb-20">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#11141D] to-[#0C0E14] border border-[#00C896]/20 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-[0_0_40px_rgba(0,200,150,0.1)]">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#00C896]/10 rounded-full blur-[60px]"></div>
            <h2 className="text-2xl md:text-4xl font-black mb-4 relative z-10 leading-tight">{t.ctaSection.title}</h2>
            <p className="text-slate-400 mb-8 text-sm md:text-base relative z-10 max-w-lg mx-auto">{t.ctaSection.desc}</p>
            <Link href="/register" className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3 bg-[#00C896] text-[#0C0E14] font-bold text-sm rounded-lg hover:scale-105 transition-transform relative z-10 shadow-[0_0_20px_rgba(0,200,150,0.2)]">
              {t.ctaSection.button} <ArrowLeft size={16} className={isAr ? '' : 'rotate-180'} />
            </Link>
          </div>
        </section>
      </main>

      {/* === FOOTER === */}
      <footer className="border-t border-white/5 bg-[#0C0E14] py-8 px-4 md:px-6 text-center md:text-start text-slate-500 text-[10px] md:text-xs relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-1.5 text-white">
                <Command size={14} className="text-[#00C896]" />
                <span className="font-bold text-sm uppercase tracking-widest">NizamOS</span>
            </div>
            <p className="font-medium text-slate-400">© 2026 NizamOS. All rights reserved.</p>
            <p className="font-medium text-slate-400">Built by <span className="text-white font-bold">Abdeltawap Mohamed</span></p>
        </div>
      </footer>
    </div>
  );
}