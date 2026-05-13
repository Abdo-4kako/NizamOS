"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, ArrowRight, ShieldCheck, Zap, BarChart3, Globe, 
  CheckCircle2, Command, Languages,
  Smartphone, Bell, ScanLine, TrendingUp, LayoutDashboard, Database,
  Menu, X, ArrowUpRight, ArrowDownRight, Package, Users, Star, ChevronDown,
  Cpu, Lock, Fingerprint
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function SaaSPage() {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const content = {
    ar: {
      dir: "rtl" as const,
      font: "font-cairo",
      nav: { login: "دخول النظام", register: "ابدأ مجاناً", features: "المميزات", testimonials: "العملاء", pricing: "الباقات", faq: "الأسئلة" },
      hero: {
        badge: "الإصدار 2.0 من النظام مدعوم بالذكاء الاصطناعي",
        title: "تحكم في مصنعك",
        titleGradient: "بذكاء وأرقام حية",
        desc: "منصة سحابية متطورة تدير فروعك، ترصد المخزون، وتحلل بياناتك المالية في لوحة تحكم واحدة مصممة للمستقبل.",
        cta: "ابدأ رحلتك الآن",
        secondaryCta: "شاهد العرض التجريبي"
      },
      trustedBy: "يثق بنا أكثر من 500+ مصنع رائد",
      stats: [
        { label: "عملية ناجحة", val: "+1M" },
        { label: "مصنع نشط", val: "+500" },
        { label: "دقة البيانات", val: "99.9%" },
        { label: "دعم فني", val: "24/7" }
      ],
      features: {
        title: "بنية تحتية تليق بطموحك",
        desc: "لم نصمم مجرد أداة، بل صممنا عقلاً رقمياً يراقب، يحلل، ويوجه إمبراطوريتك الصناعية.",
        bento: [
          { title: "تحليلات مالية عميقة ومباشرة", desc: "تقارير أرباح وخسائر دقيقة مع تتبع مباشر للمصروفات والتدفقات النقدية مدعومة بتوقعات الذكاء الاصطناعي.", icon: <BarChart3 size={24}/>, span: "md:col-span-2 md:row-span-2" },
          { title: "أمان سيبراني متقدم", desc: "تشفير عسكري لبياناتك.", icon: <Lock size={24}/>, span: "col-span-1" },
          { title: "إدارة الفروع المتعددة", desc: "ربط لحظي بين المصانع والمستودعات.", icon: <Globe size={24}/>, span: "col-span-1" },
          { title: "أتمتة العمليات (RPA)", desc: "دع النظام يتخذ القرارات الروتينية بدلاً عنك لتسريع الإنتاج.", icon: <Cpu size={24}/>, span: "md:col-span-2" },
        ]
      },
      testimonials: {
        title: "ماذا يقول قادة الصناعة؟",
        list: [
          { name: "م. أحمد سامي", role: "مدير إنتاج - مصانع الأمل", text: "NizamOS غيّر طريقة إدارتنا للمخزون تماماً. انخفضت نسبة الهدر لدينا بـ 30% في أول شهرين." },
          { name: "سارة النجار", role: "CFO - مجموعة القمة", text: "التقارير المالية الحية تجعلني أنام قريرة العين. كل دولار يدخل أو يخرج مسجل بدقة متناهية." },
          { name: "خالد منصور", role: "الرئيس التنفيذي - مصنع زاد", text: "التطبيق الذكي جعلني أتابع المصنع من أي مكان في العالم كأنني أجلس في مكتب الإدارة." }
        ]
      },
      faq: {
        title: "الأسئلة الشائعة",
        items: [
          { q: "هل أحتاج إلى سيرفرات خاصة لتشغيل النظام؟", a: "لا، نظامنا سحابي بالكامل بنسبة 100%. كل ما تحتاجه هو متصفح إنترنت أو هاتف ذكي للبدء." },
          { q: "هل يمكن ربط النظام مع ماكينات المصنع (IoT)؟", a: "نعم! في الباقة المؤسسية نوفر API متقدم يمكنه استخراج البيانات مباشرة من خطوط الإنتاج الحديثة." },
          { q: "ما هي سياسة حماية البيانات لديكم؟", a: "نستخدم تشفير 256-bit AES، وبياناتك تُخزن في خوادم منفصلة مع نسخ احتياطي آلي كل ساعة." },
        ]
      },
      dashboard: { /* نفس البيانات السابقة للوحة التحكم */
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
            { name: "المصنع الرئيسي", status: "ممتاز", statusColor: "text-emerald-400 bg-emerald-400/10", val: "$450k", orders: "1,240" },
            { name: "فرع التوزيع", status: "منخفض", statusColor: "text-yellow-400 bg-yellow-400/10", val: "$85k", orders: "412" },
            { name: "مستودع العبور", status: "حرج", statusColor: "text-red-400 bg-red-400/10", val: "$12k", orders: "89" },
          ]
        }
      },
      mobileSection: { /* نفس البيانات */
        tag: "التطبيق الذكي",
        title: "مصنعك بالكامل في جيبك",
        desc: "سافر وتابع أعمالك بسلام. التطبيق يرسل لك إشعارات ذكية لنقص المخزون ويسمح لك بمراجعة الأرقام من أي مكان.",
        features: [
          { icon: <Bell size={16}/>, text: "تنبيهات فورية للمخزون الحرج" },
          { icon: <ScanLine size={16}/>, text: "ماسح باركود ذكي للعمليات" },
          { icon: <TrendingUp size={16}/>, text: "مراقبة الإيرادات لحظة بلحظة" }
        ],
        appMockup: {
          balance: "الرصيد المتاح", val: "$1,240,500",
          branches: [
            { name: "المصنع الرئيسي", items: "1,240 صنف" },
            { name: "فرع الإسكندرية", items: "412 صنف" },
            { name: "مستودع العبور", items: "89 صنف" },
          ]
        }
      },
      pricing: { /* نفس البيانات */
        title: "استثمر في كفاءة عملك",
        tiers: {
          basic: { name: "الأساسية", price: "79", features: ["فرع واحد", "3 مستخدمين", "دعم فني عادي"] },
          business: { name: "الأعمال", price: "120", features: ["5 فروع", "مستخدمين لا محدود", "تقارير حية", "مدير حساب"] },
          enterprise: { name: "المؤسسات", price: "299", features: ["فروع لا محدودة", "سيرفر خاص", "ذكاء اصطناعي"] }
        }
      },
      ctaSection: { /* نفس البيانات */
        title: "جاهز لتغيير قواعد اللعبة؟",
        desc: "انضم لأكثر من 500 مصنع يعتمدون على NizamOS يومياً لإدارة نجاحهم.",
        button: "ابدأ نسختك التجريبية مجاناً"
      }
    },
    en: {
      dir: "ltr" as const,
      font: "font-sans",
      nav: { login: "Sign In", register: "Start Free", features: "Features", testimonials: "Clients", pricing: "Pricing", faq: "FAQ" },
      hero: {
        badge: "NizamOS v2.0 AI-Powered is Live",
        title: "Command Your Factory",
        titleGradient: "With Live Data",
        desc: "An advanced cloud platform to manage branches, track inventory, and analyze financials in one futuristic dashboard.",
        cta: "Start Your Journey",
        secondaryCta: "Watch Demo"
      },
      trustedBy: "Trusted by 500+ leading factories",
      stats: [
        { label: "Operations", val: "+1M" },
        { label: "Active Factories", val: "+500" },
        { label: "Data Accuracy", val: "99.9%" },
        { label: "Support", val: "24/7" }
      ],
      features: {
        title: "Infrastructure For Your Ambition",
        desc: "We didn't build a tool; we built a digital brain that monitors and guides your industrial empire.",
        bento: [
          { title: "Deep & Live Financial Analytics", desc: "Accurate P&L reports with real-time expense and cashflow tracking, powered by AI predictions.", icon: <BarChart3 size={24}/>, span: "md:col-span-2 md:row-span-2" },
          { title: "Advanced Cyber Security", desc: "Military-grade data encryption.", icon: <Lock size={24}/>, span: "col-span-1" },
          { title: "Multi-Branch Management", desc: "Real-time sync across warehouses.", icon: <Globe size={24}/>, span: "col-span-1" },
          { title: "Robotic Process Automation (RPA)", desc: "Let the system make routine decisions for you to accelerate production lines.", icon: <Cpu size={24}/>, span: "md:col-span-2" },
        ]
      },
      testimonials: {
        title: "What Industry Leaders Say",
        list: [
          { name: "Eng. Ahmed Sami", role: "Production Mgr - Al-Amal", text: "NizamOS completely changed how we manage inventory. Waste dropped by 30% in the first two months." },
          { name: "Sarah Al-Najjar", role: "CFO - Summit Group", text: "Live financial reports let me sleep peacefully. Every dollar in or out is recorded flawlessly." },
          { name: "Khaled Mansour", role: "CEO - Zad Factories", text: "The smart app lets me monitor the factory from anywhere in the world as if I'm at my desk." }
        ]
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          { q: "Do I need dedicated servers to run the system?", a: "No, our system is 100% cloud-based. You only need a web browser or smartphone to start." },
          { q: "Can it be integrated with factory machines (IoT)?", a: "Yes! In our Enterprise plan, we provide an advanced API that extracts data directly from modern production lines." },
          { q: "What is your data protection policy?", a: "We use 256-bit AES encryption. Your data is stored on isolated servers with automated hourly backups." },
        ]
      },
      dashboard: {
        kpis: [
          { title: "Total Revenue", val: "$124,500", growth: "+14.5%", isUp: true },
          { title: "Active Workers", val: "842", growth: "+5.2%", isUp: true },
          { title: "Expenses", val: "$32,100", growth: "-2.4%", isUp: false },
        ],
        chartTitle: "Weekly Production",
        table: {
          title: "Branches Status",
          headers: ["Branch", "Status", "Stock Value", "Orders"],
          rows: [
            { name: "Main Factory", status: "Good", statusColor: "text-emerald-400 bg-emerald-400/10", val: "$450k", orders: "1,240" },
            { name: "Distribution", status: "Low", statusColor: "text-yellow-400 bg-yellow-400/10", val: "$85k", orders: "412" },
            { name: "Obour Warehouse", status: "Critical", statusColor: "text-red-400 bg-red-400/10", val: "$12k", orders: "89" },
          ]
        }
      },
      mobileSection: {
        tag: "Mobile App", title: "Your Entire Factory in Your Pocket",
        desc: "Travel and monitor your business in peace. Get smart alerts for low stock and review numbers from anywhere.",
        features: [
          { icon: <Bell size={16}/>, text: "Instant critical stock alerts" },
          { icon: <ScanLine size={16}/>, text: "Smart barcode operations scanner" },
          { icon: <TrendingUp size={16}/>, text: "Real-time revenue monitoring" }
        ],
        appMockup: {
          balance: "Available Balance", val: "$1,240,500",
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
        title: "Ready to Change the Game?", desc: "Join over 500 factories relying on NizamOS daily.", button: "Start Your Free Trial"
      }
    }
  };

  const t = content[lang];
  const isAr = lang === 'ar';

  // Animations
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className={`min-h-screen bg-[#0A0C10] text-slate-300 ${t.font} selection:bg-[#00C896] selection:text-[#0C0E14] overflow-x-hidden relative`} dir={t.dir}>
      
      {/* 1. Enhanced Noise & Background Glares */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.015] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-size-[4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_100%)]"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[60%] rounded-full bg-emerald-600/10 blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[60%] rounded-full bg-teal-800/10 blur-[150px]"></div>
      </div>

      {/* Navbar (Same as before but with updated links) */}
      <nav className="fixed top-0 left-0 w-full z-40 py-3 lg:py-4 border-b border-white/5 bg-[#0A0C10]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-linear-to-br from-[#00C896] to-emerald-700 rounded-lg flex items-center justify-center text-[#0A0C10] shadow-[0_0_20px_rgba(0,200,150,0.4)] transition-transform group-hover:scale-105">
              <Command size={18} strokeWidth={2.5} />
            </div>
            <span className="font-black text-lg tracking-wider">NizamOS</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.features}</Link>
            <Link href="#testimonials" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.testimonials}</Link>
            <Link href="#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.pricing}</Link>
            <Link href="#faq" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.faq}</Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button onClick={() => setLang(isAr ? 'en' : 'ar')} className="hidden sm:flex text-slate-300 hover:text-white font-bold text-xs items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-2 rounded-lg transition-colors hover:bg-white/10">
              <Languages size={14} /> {isAr ? 'EN' : 'عربي'}
            </button>
            <Link href="/login" className="hidden sm:block text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              {t.nav.login}
            </Link>
            <Link href="/register" className="hidden sm:block px-5 py-2.5 bg-[#00C896] text-[#0A0C10] text-sm font-bold rounded-lg hover:bg-[#00a87d] transition-all shadow-[0_0_15px_rgba(0,200,150,0.3)] hover:shadow-[0_0_25px_rgba(0,200,150,0.5)]">
              {t.nav.register}
            </Link>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-slate-300 hover:text-white bg-white/5 rounded-lg border border-white/10">
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-28">
        
        {/* === HERO SECTION (Enhanced) === */}
        <section className="pt-10 md:pt-20 pb-16 px-4 md:px-6 text-center relative">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl mx-auto relative z-10">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] text-xs font-bold mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]"></span>
              </span>
              {t.hero.badge}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl md:text-7xl font-black mb-6 leading-[1.1] text-white tracking-tight">
              {t.hero.title} <br className="hidden sm:block"/>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#00C896] via-emerald-400 to-teal-600">{t.hero.titleGradient}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.hero.desc}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
              <Link href="/register" className="w-full sm:w-auto px-8 py-4 bg-[#00C896] text-[#0A0C10] font-black text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-[#00a87d] transition-all shadow-[0_0_30px_rgba(0,200,150,0.3)] hover:scale-105 hover:-translate-y-1 group">
                {t.hero.cta} 
                <ArrowRight size={18} className={`transition-transform group-hover:translate-x-1 ${isAr ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
              </Link>
              <Link href="#features" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold text-sm rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 hover:-translate-y-1">
                <LayoutDashboard size={18} className="text-slate-400" /> {t.hero.secondaryCta}
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* === TRUSTED BY MARQUEE === */}
        <section className="border-y border-white/5 bg-white/[0.02] py-8 overflow-hidden mb-16">
          <div className="max-w-7xl mx-auto px-4 text-center mb-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
            {t.trustedBy}
          </div>
          <div className="flex gap-12 sm:gap-24 items-center justify-center opacity-40 grayscale pointer-events-none flex-wrap px-4">
            {/* Using text as placeholder for logos */}
            <span className="text-xl font-black font-sans">SAMSUNG</span>
            <span className="text-xl font-black font-serif italic">Néstle</span>
            <span className="text-xl font-black font-mono">BOSCH</span>
            <span className="text-xl font-black font-sans">SONY</span>
            <span className="text-xl font-black font-serif">P&G</span>
          </div>
        </section>

        {/* === DASHBOARD MOCKUP (Same but tweaked shadow) === */}
        <section className="max-w-5xl mx-auto px-4 md:px-6 mb-32 perspective-1000">
          <motion.div 
            initial={{ opacity: 0, rotateX: 15, y: 50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full bg-[#11141D] border border-white/10 rounded-3xl shadow-[0_30px_100px_-20px_rgba(0,200,150,0.25)] flex flex-col overflow-hidden ring-1 ring-white/5"
          >
             {/* Mockup Window Header */}
             <div className="h-12 bg-[#0A0C10] border-b border-white/5 flex items-center px-5 gap-2.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <div className="mx-auto flex items-center gap-2 px-4 py-1.5 rounded-md bg-white/5 text-slate-400 text-xs font-mono shadow-inner">
                <ShieldCheck size={14} className="text-[#00C896]"/> app.nizamos.com
              </div>
            </div>
            
            {/* Main Mockup Content */}
            <div className="p-4 sm:p-6 flex flex-col gap-5 bg-grid-white/[0.02]">
              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {t.dashboard.kpis.map((kpi, i) => (
                  <div key={i} className="bg-[#0A0C10]/50 backdrop-blur-sm border border-white/5 p-5 rounded-2xl">
                    <p className="text-slate-400 text-sm font-medium mb-2">{kpi.title}</p>
                    <div className="flex items-end justify-between">
                      <h4 className="text-2xl font-black text-white">{kpi.val}</h4>
                      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md ${kpi.isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                        {kpi.isUp ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {kpi.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Table Area (simplified representation for code length, using the previous robust structure) */}
               <div className="flex flex-col xl:flex-row gap-4">
                 <div className="flex-1 bg-[#0A0C10]/50 backdrop-blur-sm border border-white/5 rounded-2xl p-5 overflow-x-auto">
                    <h5 className="text-white text-sm font-bold mb-4 flex items-center gap-2">
                      <Database size={16} className="text-[#00C896]"/> {t.dashboard.table.title}
                    </h5>
                    <table className="w-full text-sm text-start min-w-[500px]">
                      <thead className="text-slate-500 border-b border-white/5">
                        <tr>{t.dashboard.table.headers.map((h, i) => <th key={i} className="pb-3 font-medium px-2">{h}</th>)}</tr>
                      </thead>
                      <tbody className="text-slate-300">
                        {t.dashboard.table.rows.map((row, i) => (
                          <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                            <td className="py-4 px-2 font-bold text-white">{row.name}</td>
                            <td className="py-4 px-2"><span className={`px-2.5 py-1 rounded-md text-xs font-bold ${row.statusColor}`}>{row.status}</span></td>
                            <td className="py-4 px-2 font-mono text-slate-300">{row.val}</td>
                            <td className="py-4 px-2 text-slate-400">{row.orders}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                 </div>
               </div>
            </div>
          </motion.div>
        </section>

        {/* === BENTO GRID FEATURES === */}
        <section id="features" className="max-w-6xl mx-auto px-4 md:px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">{t.features.title}</h2>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">{t.features.desc}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[220px]">
            {t.features.bento.map((f, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-[#11141D] border border-white/5 p-6 md:p-8 rounded-3xl relative overflow-hidden group hover:border-white/10 transition-all ${f.span}`}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-linear-to-br from-[#00C896]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-auto text-[#00C896] shadow-inner">
                    {f.icon}
                  </div>
                  <div className="mt-6">
                    <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">{f.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* === MOBILE SECTION WITH FLOATING ELEMENTS === */}
        <section className="py-24 relative overflow-hidden border-y border-white/5 bg-[#0C0E14] mb-32">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00C896]/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Phone Mockup with floating cards */}
            <div className="w-full lg:w-1/2 flex justify-center relative order-2 lg:order-1 perspective-1000">
              {/* Floating Element 1 */}
              <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute -left-4 sm:left-4 top-20 z-20 bg-[#11141D] border border-white/10 p-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-xl">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center"><CheckCircle2 size={16}/></div>
                <div><p className="text-white text-xs font-bold">Stock Updated</p><p className="text-slate-400 text-[10px]">Just now</p></div>
              </motion.div>
              
              {/* Floating Element 2 */}
              <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute -right-4 sm:right-4 bottom-32 z-20 bg-[#11141D] border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-2"><TrendingUp size={14} className="text-[#00C896]"/><span className="text-white text-xs font-bold">+18.2% Revenue</span></div>
                <div className="w-24 h-8 bg-white/5 rounded-md overflow-hidden relative"><div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#00C896]/20"></div></div>
              </motion.div>

              <div className="w-64 sm:w-72 h-[32rem] sm:h-[36rem] bg-[#0A0C10] border-[8px] border-slate-800/80 rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden shrink-0 ring-1 ring-white/10 z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800/80 rounded-b-2xl z-20"></div>
                <div className="p-5 pt-12 bg-[#11141D] h-full flex flex-col gap-4">
                   {/* Gradient Balance Card */}
                   <div className="bg-linear-to-br from-[#00C896] to-teal-700 rounded-2xl p-5 text-[#0A0C10] shadow-lg relative overflow-hidden mt-2">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                    <p className="text-xs font-bold opacity-80 mb-2">{t.mobileSection.appMockup.balance}</p>
                    <h4 className="text-3xl font-black">{t.mobileSection.appMockup.val}</h4>
                  </div>
                  {/* List */}
                  <div className="flex-1 space-y-3 mt-2">
                    {t.mobileSection.appMockup.branches.map((b, i) => (
                      <div key={i} className="bg-white/5 p-3.5 rounded-xl border border-white/5 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#00C896]/10 flex items-center justify-center text-[#00C896]"><Package size={18}/></div>
                        <div><div className="text-sm font-bold text-white">{b.name}</div><div className="text-xs font-medium text-slate-400 mt-1">{b.items}</div></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-start">
              <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-[#00C896]/10 border border-[#00C896]/20 text-[#00C896] text-xs font-bold mb-6">
                <Smartphone size={14} /> {t.mobileSection.tag}
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight text-white">{t.mobileSection.title}</h2>
              <p className="text-slate-400 mb-10 text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0">{t.mobileSection.desc}</p>
              
              <div className="space-y-6 flex flex-col items-center lg:items-start">
                {t.mobileSection.features.map((feat, i) => (
                  <motion.div initial={{ opacity: 0, x: isAr ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} key={i} className={`flex items-center gap-4 ${isAr ? 'lg:flex-row-reverse' : ''}`}>
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00C896] shadow-inner shrink-0">
                      {feat.icon}
                    </div>
                    <span className="text-slate-300 font-bold text-sm sm:text-base">{feat.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* === TESTIMONIALS === */}
        <section id="testimonials" className="max-w-7xl mx-auto px-4 md:px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white">{t.testimonials.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.list.map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-3xl relative group hover:bg-white/10 transition-colors">
                <div className="flex gap-1 text-yellow-500 mb-6">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor"/>)}
                </div>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 italic">&quot;{item.text}&quot;</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-[#00C896] to-teal-800 flex items-center justify-center text-[#0A0C10] font-black text-xl">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{item.name}</h4>
                    <p className="text-slate-500 text-xs mt-1">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === PRICING === */}
        <section id="pricing" className="max-w-6xl mx-auto px-4 md:px-6 mb-32">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-black text-white mb-6">{t.pricing.title}</h2>
             <div className="w-16 h-1.5 bg-[#00C896] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {Object.entries(t.pricing.tiers).map(([key, tier]) => (
              <div key={key} className={`rounded-3xl p-8 transition-all duration-300 ${key === 'business' ? 'bg-[#11141D] text-white shadow-2xl scale-100 md:scale-105 border-2 border-[#00C896] relative overflow-hidden' : 'bg-white/5 text-white border border-white/10 hover:border-white/20'}`}>
                {key === 'business' && <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#00C896]/20 blur-[50px] rounded-full"></div>}
                {key === 'business' && <div className="text-[10px] font-black bg-[#00C896] text-[#0A0C10] inline-block px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Most Popular</div>}
                
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-black">${tier.price}</span>
                  <span className="text-sm font-medium text-slate-500">/mo</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                      <CheckCircle2 size={18} className={key === 'business' ? 'text-[#00C896]' : 'text-slate-500'}/> {feat}
                    </li>
                  ))}
                </ul>
                
                <Link href="/register" className={`block w-full py-4 text-center text-sm font-bold rounded-xl transition-all ${key === 'business' ? 'bg-[#00C896] text-[#0A0C10] hover:bg-[#00a87d] shadow-[0_0_20px_rgba(0,200,150,0.3)] hover:scale-105' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}>
                  {t.nav.register}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* === FAQ SECTION === */}
        <section id="faq" className="max-w-3xl mx-auto px-4 md:px-6 mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white">{t.faq.title}</h2>
          </div>
          <div className="space-y-4">
            {t.faq.items.map((item, i) => (
              <div key={i} className="border border-white/10 bg-white/5 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-start px-6 py-5 flex items-center justify-between text-white font-bold text-sm md:text-base focus:outline-hidden"
                >
                  {item.q}
                  <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${activeFaq === i ? 'rotate-180 text-[#00C896]' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-5 text-slate-400 text-sm leading-relaxed">
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* === CTA BANNER === */}
        <section className="px-4 md:px-6 pb-24">
          <div className="max-w-5xl mx-auto bg-linear-to-r from-[#11141D] to-[#0A0C10] border border-[#00C896]/30 rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-[0_0_50px_rgba(0,200,150,0.15)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C896]/10 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-[80px]"></div>
            
            <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10 leading-tight">{t.ctaSection.title}</h2>
            <p className="text-slate-400 mb-10 text-base md:text-lg relative z-10 max-w-2xl mx-auto">{t.ctaSection.desc}</p>
            <Link href="/register" className="inline-flex items-center justify-center w-full sm:w-auto gap-3 px-10 py-5 bg-[#00C896] text-[#0A0C10] font-black text-base rounded-xl hover:scale-105 transition-transform relative z-10 shadow-[0_0_30px_rgba(0,200,150,0.25)]">
              {t.ctaSection.button} <ArrowRight size={20} className={isAr ? 'rotate-180' : ''} />
            </Link>
          </div>
        </section>
      </main>

      {/* === FOOTER === */}
      <footer className="border-t border-white/5 bg-[#0A0C10] py-10 px-4 md:px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-white">
                <Command size={18} className="text-[#00C896]" />
                <span className="font-black text-base uppercase tracking-widest">NizamOS</span>
            </div>
            <p className="font-medium text-slate-500 text-xs md:text-sm">© 2026 NizamOS. All rights reserved.</p>
            <div className="flex gap-4 text-xs font-bold text-slate-500">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            </div>
        </div>
      </footer>
    </div>
  );
}