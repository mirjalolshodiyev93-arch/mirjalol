import { useState, useEffect, createContext, useContext } from "react";
 
// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const TEXTS = {
  uz: {
    nav: {
      home: "Bosh sahifa", about: "Men haqimda", aboutUs: "Biz haqimda",
      dashboard: "Dashboard", contact: "Aloqa", signin: "Kirish", signup: "Ro'yxatdan o'tish",
    },
    hero: {
      badge: "Loyiha qabul qilinadi", greeting: "Salom, men",
      desc: "Zamonaviy va tezkor veb-ilovalar yaratuvchi Frontend Developer. React.js, Tailwind CSS va JavaScript bilan chiroyli UI'lar yasayman.",
      cta: "Dashboard", contact: "Bog'lanish", s1: "Loyiha", s2: "Yil tajriba", s3: "Sifat",
    },
    skills:   { label: "Texnologiyalar",  title: "Nimalar bilan ishlayman" },
    projects: { label: "Portfolio", title: "Mening loyihalarim", view: "Ko'rish", done: "Tayyor", wip: "Jarayonda" },
    about: {
      label: "Men haqimda", title: "Mirjalol — Frontend Developer",
      desc: "Men zamonaviy, tezkor va foydalanuvchi qulay veb-ilovalar yaratishga ixtisoslashgan Frontend Developerman.",
      whoTitle: "Kim bumenman?",
      who1: "Mirjalol — O'zbekistonlik Frontend Developer. Foydalanuvchi tajribasini yaxshilash uchun chiroyli va tezkor interfeys yaratishni yoqtiraman.",
      who2: "Har bir loyihaga alohida e'tibor beraman — dizayn, performance va accessibility menga teng muhim.",
      loc: "Joylashuv", job: "Kasb", stack: "Stack", email: "Email", site: "Portfolio", timeline: "Mening yo'lim",
      tl: [
        { year: "2022", title: "Frontend yo'lini boshladim", desc: "HTML, CSS va JavaScript asoslarini o'rgandim." },
        { year: "2023", title: "React.js o'rgandim", desc: "Komponent arxitekturasi, hooks, state management." },
        { year: "2024", title: "Tailwind CSS va loyihalar", desc: "Dastlabki professional loyihalarni yakunladim." },
        { year: "2025", title: "To'la professional", desc: "Mustaqil developer sifatida ish olib bormoqdaman." },
      ],
    },
    aboutUs: {
      label: "Biz haqimda", title: "Kichik lekin kuchli", span: "jamoa",
      desc: "Biz zamonaviy veb-yechimlarga ixtisoslashgan yoshlar jamoasimiz.",
      values: [
        { icon: "⚡", title: "Tezkorlik",  desc: "Har bir loyiha o'z vaqtida va sifatli topshiriladi." },
        { icon: "🎯", title: "Aniqlik",    desc: "Foydalanuvchi ehtiyojlarini to'liq tushunib ishlaymiz." },
        { icon: "🤝", title: "Hamkorlik",  desc: "Mijoz bilan yonma-yon ishlash biz uchun muhim." },
        { icon: "🌱", title: "O'sish",     desc: "Har doim yangi texnologiyalarni o'rganib boramiz." },
      ],
      team: "Jamoa a'zolari", statsTitle: "Raqamlarda",
      stats: [["50+","Loyiha"],["30+","Mijoz"],["4","Jamoa"],["99%","Mamnuniyat"]],
    },
    dashboard: {
      title: "Dashboard", welcome: "Xush kelibsiz,",
      stats: [
        { label: "Jami loyihalar", ch: "+3 bu oy" }, { label: "Faol loyihalar", ch: "+1 bu oy" },
        { label: "Yakunlangan",    ch: "+2 bu oy" }, { label: "Mijozlar",       ch: "+4 bu oy" },
      ],
      recent: "So'nggi loyihalar", all: "Barchasi →",
      chartTitle: "Haftalik faollik", chartSub: "Commit soni (soatlar)", total: "Jami soat",
      days: ["Du","Se","Ch","Pa","Ju","Sh","Ya"],
      sl: { done: "Tayyor", wip: "Jarayonda", planned: "Rejalashtirilgan" },
    },
    contact: {
      label: "Aloqa", title: "Bog'lanaylik",
      desc: "Loyiha, hamkorlik yoki shunchaki salom — har doim ochiqman!",
      formTitle: "Xabar yuboring",
      nameL: "Ismingiz", emailL: "Email", msgL: "Xabar",
      namePh: "Mirjalol Toshmatov", msgPh: "Xabaringizni yozing...", send: "Yuborish →",
      sentTitle: "Xabar yuborildi!", sentDesc: "Tez orada javob beraman.", back: "Qaytish",
      socialTitle: "Ijtimoiy tarmoqlar",
      locTitle: "Joylashuv", locVal: "O'zbekiston 🇺🇿", locSub: "Masofaviy loyihalarga ochiqman",
    },
    auth: {
      si: { title:"Kirish", sub:"Hisobingizga kiring", btn:"Kirish", forgot:"Parolni unutdingizmi?", google:"Google bilan kirish", sw1:"Hisobingiz yo'qmi? ", sw2:"Ro'yxatdan o'ting", or:"yoki" },
      su: { title:"Ro'yxatdan o'tish", sub:"Yangi hisob yarating", btn:"Ro'yxatdan o'tish", google:"Google bilan kirish", sw1:"Hisobingiz bormi? ", sw2:"Kiring", or:"yoki" },
      nameL: "Ism Familiya", emailL: "Email", passL: "Parol", confirmL: "Parolni tasdiqlang",
      okSi: "Xush kelibsiz!", okSu: "Ro'yxatdan o'tdingiz!", okDesc: "Mirjalol Portfolio'ga kirish muvaffaqiyatli", toHome: "Bosh sahifaga →",
    },
    footer: "Barcha huquqlar himoyalangan.",
  },
  en: {
    nav: {
      home: "Home", about: "About Me", aboutUs: "About Us",
      dashboard: "Dashboard", contact: "Contact", signin: "Sign In", signup: "Sign Up",
    },
    hero: {
      badge: "Available for projects", greeting: "Hi, I'm",
      desc: "A Frontend Developer building modern, fast web apps. I craft beautiful UIs with React.js, Tailwind CSS and JavaScript.",
      cta: "Dashboard", contact: "Contact Me", s1: "Projects", s2: "Yrs Experience", s3: "Quality",
    },
    skills:   { label: "Technologies", title: "What I Work With" },
    projects: { label: "Portfolio", title: "My Projects", view: "View", done: "Done", wip: "In Progress" },
    about: {
      label: "About Me", title: "Mirjalol — Frontend Developer",
      desc: "I specialize in building modern, fast, user-friendly web applications.",
      whoTitle: "Who am I?",
      who1: "Mirjalol is an Uzbek Frontend Developer who loves crafting beautiful, performant interfaces that improve user experience.",
      who2: "I pay equal attention to design, performance, and accessibility in every project.",
      loc: "Location", job: "Profession", stack: "Stack", email: "Email", site: "Portfolio", timeline: "My Journey",
      tl: [
        { year: "2022", title: "Started Frontend path", desc: "Learned HTML, CSS and JavaScript fundamentals." },
        { year: "2023", title: "Learned React.js", desc: "Component architecture, hooks, state management." },
        { year: "2024", title: "Tailwind CSS & Projects", desc: "Completed first professional projects." },
        { year: "2025", title: "Full Professional", desc: "Working as an independent developer." },
      ],
    },
    aboutUs: {
      label: "About Us", title: "Small but mighty", span: "team",
      desc: "We are a team of young professionals specializing in modern web solutions.",
      values: [
        { icon: "⚡", title: "Speed",     desc: "Every project is delivered on time and with quality." },
        { icon: "🎯", title: "Precision", desc: "We fully understand user needs before we build." },
        { icon: "🤝", title: "Teamwork",  desc: "Working side by side with the client is key." },
        { icon: "🌱", title: "Growth",    desc: "We constantly learn and adopt new technologies." },
      ],
      team: "Team Members", statsTitle: "By the Numbers",
      stats: [["50+","Projects"],["30+","Clients"],["4","Team"],["99%","Satisfaction"]],
    },
    dashboard: {
      title: "Dashboard", welcome: "Welcome back,",
      stats: [
        { label: "Total Projects",  ch: "+3 this month" }, { label: "Active Projects", ch: "+1 this month" },
        { label: "Completed",       ch: "+2 this month" }, { label: "Clients",         ch: "+4 this month" },
      ],
      recent: "Recent Projects", all: "See all →",
      chartTitle: "Weekly Activity", chartSub: "Commit count (hours)", total: "Total hours",
      days: ["Mo","Tu","We","Th","Fr","Sa","Su"],
      sl: { done: "Done", wip: "In Progress", planned: "Planned" },
    },
    contact: {
      label: "Contact", title: "Let's Connect",
      desc: "A project, collaboration, or just a hello — I'm always open!",
      formTitle: "Send a Message",
      nameL: "Your Name", emailL: "Email", msgL: "Message",
      namePh: "John Doe", msgPh: "Write your message...", send: "Send →",
      sentTitle: "Message sent!", sentDesc: "I'll get back to you soon.", back: "Go Back",
      socialTitle: "Social Media",
      locTitle: "Location", locVal: "Uzbekistan 🇺🇿", locSub: "Open to remote projects",
    },
    auth: {
      si: { title:"Sign In", sub:"Access your account", btn:"Sign In", forgot:"Forgot password?", google:"Continue with Google", sw1:"Don't have an account? ", sw2:"Sign Up", or:"or" },
      su: { title:"Sign Up", sub:"Create a new account", btn:"Sign Up", google:"Continue with Google", sw1:"Already have an account? ", sw2:"Sign In", or:"or" },
      nameL: "Full Name", emailL: "Email", passL: "Password", confirmL: "Confirm Password",
      okSi: "Welcome back!", okSu: "You're registered!", okDesc: "Successfully signed into Mirjalol Portfolio", toHome: "Go to Home →",
    },
    footer: "All rights reserved.",
  },
};
 
// ─── CONTEXT ──────────────────────────────────────────────────────────────────
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);
 
// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icons = {
  Home:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
  User:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
  Users:   ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  Mail:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  Grid:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>,
  LogIn:   ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/></svg>,
  UserPlus:()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>,
  Close:   ()=><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>,
  Menu:    ()=><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>,
  Code:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
  Eye:     ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>,
  EyeOff:  ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>,
  Sun:     ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path strokeLinecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  Moon:    ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  Globe:   ()=><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>,
  Arrow:   ()=><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>,
  TG:      ()=><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.09 13.928l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.726.658z"/></svg>,
  GH:      ()=><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
  LI:      ()=><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
};
 
// ─── THEME: inline style objects keyed by dark boolean ───────────────────────
// Instead of Tailwind dark: classes (needs config), we use conditional classNames directly.
// Every component reads `dark` from context and picks the right class string.
 
function s(dark, darkCls, lightCls) {
  return dark ? darkCls : lightCls;
}
 
// Common reusable theme strings
const T = {
  pageBg:   d => s(d, "bg-[#060611]",       "bg-gray-50"),
  navBg:    d => s(d, "bg-[#060611]/90 border-white/[0.06]", "bg-white/90 border-gray-200"),
  cardBg:   d => s(d, "bg-[#10101f]",       "bg-white"),
  border:   d => s(d, "border-white/[0.07]", "border-gray-200"),
  textMain: d => s(d, "text-white",          "text-gray-900"),
  textSub:  d => s(d, "text-gray-400",       "text-gray-500"),
  textMut:  d => s(d, "text-gray-500",       "text-gray-400"),
  sectionBg:d => s(d, "bg-[#0a0a1a]",       "bg-gray-100"),
  inputBg:  d => s(d, "bg-[#0a0a1a] border-white/[0.08] text-white placeholder-gray-600 focus:border-violet-500", "bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-violet-500"),
  hoverRow: d => s(d, "hover:bg-white/[0.03]","hover:bg-gray-50"),
  divider:  d => s(d, "bg-white/[0.06]",    "bg-gray-200"),
  activeNav:d => s(d, "bg-violet-500/20 text-violet-300 border border-violet-500/30", "bg-violet-100 text-violet-700 border border-violet-200"),
  idleNav:  d => s(d, "text-gray-400 hover:text-white hover:bg-white/[0.06]", "text-gray-600 hover:text-gray-900 hover:bg-gray-100"),
};
 
// ─── TOOLBAR ─────────────────────────────────────────────────────────────────
function Toolbar() {
  const { dark, setDark, lang, setLang } = useApp();
  return (
    <div className="flex items-center gap-1.5">
      {/* Language */}
      <button
        onClick={() => setLang(lang === "uz" ? "en" : "uz")}
        className={[
          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black border transition-all duration-200",
          s(dark,
            "border-white/10 text-gray-300 hover:bg-white/[0.08] hover:text-white",
            "border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          ),
        ].join(" ")}
      >
        <Icons.Globe />
        {lang === "uz" ? "EN" : "UZ"}
      </button>
 
      {/* Dark / Light */}
      <button
        onClick={() => setDark(!dark)}
        className={[
          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
          s(dark,
            "border-white/10 text-amber-300 hover:bg-amber-500/10 hover:border-amber-500/30",
            "border-gray-200 text-violet-600 hover:bg-violet-50 hover:border-violet-300"
          ),
        ].join(" ")}
      >
        {dark ? <Icons.Sun /> : <Icons.Moon />}
        <span className="hidden sm:block">{dark ? "Light" : "Dark"}</span>
      </button>
    </div>
  );
}
 
// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, menuOpen, setMenuOpen }) {
  const { dark, t } = useApp();
 
  const items = [
    { id: "home",      label: t.nav.home,      icon: <Icons.Home /> },
    { id: "about",     label: t.nav.about,     icon: <Icons.User /> },
    { id: "about-us",  label: t.nav.aboutUs,   icon: <Icons.Users /> },
    { id: "dashboard", label: t.nav.dashboard, icon: <Icons.Grid /> },
    { id: "contact",   label: t.nav.contact,   icon: <Icons.Mail /> },
  ];
 
  return (
    <nav className={`fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${T.navBg(dark)}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-16 gap-3">
 
        {/* Logo */}
        <button
          onClick={() => setPage("home")}
          className={`font-black text-xl tracking-tight flex-shrink-0 transition-colors ${T.textMain(dark)}`}
        >
          <span className="text-violet-500">M</span>irjalol<span className="text-violet-500">.</span>
        </button>
 
        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                page === item.id ? T.activeNav(dark) : T.idleNav(dark)
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
 
        {/* Right: toolbar + auth */}
        <div className="hidden md:flex items-center gap-2 ml-auto">
          <Toolbar />
          <div className={`w-px h-5 ${T.divider(dark)}`} />
          <button
            onClick={() => setPage("signin")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${T.idleNav(dark)} ${T.border(dark)}`}
          >
            <Icons.LogIn /> {t.nav.signin}
          </button>
          <button
            onClick={() => setPage("signup")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-lg shadow-violet-900/40"
          >
            <Icons.UserPlus /> {t.nav.signup}
          </button>
        </div>
 
        {/* Mobile right */}
        <div className="md:hidden flex items-center gap-2 ml-auto">
          <Toolbar />
          <button
            className={`transition-colors ${T.textSub(dark)}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>
      </div>
 
      {/* Mobile drawer */}
      {menuOpen && (
        <div className={`lg:hidden border-t px-4 py-3 flex flex-col gap-1 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => { setPage(item.id); setMenuOpen(false); }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                page === item.id ? T.activeNav(dark) : T.idleNav(dark)
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
          <div className={`border-t mt-2 pt-2 flex flex-col gap-1 ${T.border(dark)}`}>
            <button
              onClick={() => { setPage("signin"); setMenuOpen(false); }}
              className={`flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg transition-all ${T.idleNav(dark)}`}
            >
              <Icons.LogIn /> {t.nav.signin}
            </button>
            <button
              onClick={() => { setPage("signup"); setMenuOpen(false); }}
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold bg-violet-600 text-white rounded-lg"
            >
              <Icons.UserPlus /> {t.nav.signup}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
 
// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const { dark, t } = useApp();
  const h = t.hero, sk = t.skills, pr = t.projects;
 
  const skills = [
    { name: "React.js",    icon: "⚛️", lv: 90 },
    { name: "JavaScript",  icon: "🟨", lv: 88 },
    { name: "Tailwind CSS",icon: "💨", lv: 92 },
    { name: "HTML5",       icon: "🌐", lv: 95 },
    { name: "CSS3",        icon: "🎨", lv: 87 },
    { name: "Git",         icon: "🔀", lv: 80 },
  ];
 
  const projects = [
    { name: "Iqtidor",       emoji: "🎓", done: true,  url: "https://iqtidor-v2eem355.durable.site/" },
    { name: "Yuksalish Bank",emoji: "🏦", done: true,  url: "https://yuksalish-banki-new.vercel.app/" },
    { name: "Uzum Clone",    emoji: "🛒", done: false, url: "https://uzum-market-umber-tau.vercel.app/" },
    { name: "PUBG Landing",  emoji: "🎮", done: false, url: "https://pubk.vercel.app/" },
  ];
 
  return (
    <div className="min-h-screen pt-16">
 
      {/* ── HERO ── */}
      <section className={`relative min-h-screen flex items-center overflow-hidden transition-colors ${T.pageBg(dark)}`}>
        {/* glow blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl" />
          {dark && (
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px,rgba(255,255,255,.025) 1px,transparent 0)", backgroundSize: "40px 40px" }} />
          )}
        </div>
 
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 grid md:grid-cols-2 gap-14 items-center w-full">
          <div>
            {/* badge */}
            <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 text-xs font-medium mb-6 transition-colors ${
              s(dark, "bg-violet-500/10 border-violet-500/20 text-violet-300", "bg-violet-100 border-violet-200 text-violet-700")
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {h.badge}
            </div>
 
            <h1 className={`text-5xl md:text-7xl font-black tracking-tight leading-[1.02] mb-5 transition-colors ${T.textMain(dark)}`}>
              {h.greeting}<br />
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Mirjalol
              </span>
            </h1>
 
            <p className={`text-lg font-light leading-relaxed mb-8 max-w-md transition-colors ${T.textSub(dark)}`}>
              {h.desc}
            </p>
 
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setPage("dashboard")}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-violet-900/40 hover:-translate-y-0.5"
              >
                {h.cta} <Icons.Arrow />
              </button>
              <button
                onClick={() => setPage("contact")}
                className={`flex items-center gap-2 border px-6 py-3 rounded-xl font-medium text-sm transition-all hover:-translate-y-0.5 ${T.border(dark)} ${T.idleNav(dark)}`}
              >
                {h.contact} <Icons.Mail />
              </button>
            </div>
 
            <div className="flex items-center gap-8 mt-10">
              {[["15+", h.s1], ["2+", h.s2], ["100%", h.s3]].map(([n, l]) => (
                <div key={l}>
                  <div className={`text-2xl font-black ${T.textMain(dark)}`}>{n}</div>
                  <div className={`text-xs ${T.textMut(dark)}`}>{l}</div>
                </div>
              ))}
            </div>
          </div>
 
          {/* Avatar card */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-60 h-60">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-3xl opacity-20 blur-2xl" />
              <div className={`relative w-full h-full border rounded-3xl flex flex-col items-center justify-center gap-2.5 transition-colors ${T.border(dark)} ${
                s(dark, "bg-gradient-to-br from-[#1c1040] to-[#0d0d22]", "bg-gradient-to-br from-violet-50 to-white")
              }`}>
                <div className="text-6xl">👨‍💻</div>
                <div className={`font-bold text-base transition-colors ${T.textMain(dark)}`}>Mirjalol</div>
                <div className="text-violet-500 text-xs font-medium">Frontend Developer</div>
                <div className="flex gap-1.5 mt-1">
                  {["React", "Tailwind", "JS"].map(sk => (
                    <span key={sk} className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                      s(dark, "bg-violet-500/15 text-violet-300 border-violet-500/20", "bg-violet-100 text-violet-700 border-violet-200")
                    }`}>{sk}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 
      {/* ── SKILLS ── */}
      <section className={`py-20 border-y transition-colors ${T.sectionBg(dark)} ${T.border(dark)}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-violet-500 text-xs font-semibold tracking-widest uppercase mb-2">{sk.label}</p>
            <h2 className={`text-3xl md:text-4xl font-black tracking-tight transition-colors ${T.textMain(dark)}`}>{sk.title}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {skills.map(sk => (
              <div key={sk.name} className={`border rounded-2xl p-5 flex flex-col items-center gap-2.5 transition-all duration-300 hover:-translate-y-1 cursor-default ${T.cardBg(dark)} ${T.border(dark)} hover:border-violet-500/50`}>
                <div className="text-3xl">{sk.icon}</div>
                <div className={`text-xs font-medium text-center transition-colors ${T.textMain(dark)}`}>{sk.name}</div>
                <div className={`w-full rounded-full h-1 transition-colors ${s(dark, "bg-white/[0.07]", "bg-gray-200")}`}>
                  <div className="h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" style={{ width: `${sk.lv}%` }} />
                </div>
                <div className={`text-xs transition-colors ${T.textMut(dark)}`}>{sk.lv}%</div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ── PROJECTS ── */}
      <section className={`py-20 transition-colors ${T.pageBg(dark)}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-violet-500 text-xs font-semibold tracking-widest uppercase mb-2">{pr.label}</p>
            <h2 className={`text-3xl md:text-4xl font-black tracking-tight transition-colors ${T.textMain(dark)}`}>{pr.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.map(p => (
              <div key={p.name} className={`border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col ${T.cardBg(dark)} ${T.border(dark)} hover:border-violet-500/40`}>
                <div className={`h-32 flex items-center justify-center text-5xl border-b transition-colors ${T.border(dark)} ${
                  s(dark, "bg-gradient-to-br from-[#160f3a] to-[#0a0a1e]", "bg-gradient-to-br from-violet-50 to-slate-100")
                }`}>
                  {p.emoji}
                </div>
                <div className="p-5 flex flex-col gap-2.5 flex-1">
                  <span className={`text-xs font-semibold border px-2 py-0.5 rounded-full w-fit ${
                    p.done
                      ? s(dark, "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", "text-emerald-700 bg-emerald-50 border-emerald-200")
                      : s(dark, "text-amber-400 bg-amber-500/10 border-amber-500/20",       "text-amber-700 bg-amber-50 border-amber-200")
                  }`}>
                    {p.done ? pr.done : pr.wip}
                  </span>
                  <div className={`font-bold text-sm transition-colors ${T.textMain(dark)}`}>{p.name}</div>
                  <a
                    href={p.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-violet-500 hover:text-violet-400 text-xs font-semibold mt-auto pt-1"
                  >
                    {pr.view} <Icons.Arrow />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
 
// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage() {
  const { dark, t } = useApp();
  const a = t.about;
  return (
    <div className={`min-h-screen pt-20 transition-colors ${T.pageBg(dark)}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-12">
          <p className="text-violet-500 text-xs font-semibold tracking-widest uppercase mb-3">{a.label}</p>
          <h1 className={`text-4xl md:text-5xl font-black tracking-tight mb-4 transition-colors ${T.textMain(dark)}`}>{a.title}</h1>
          <p className={`text-lg font-light max-w-xl leading-relaxed transition-colors ${T.textSub(dark)}`}>{a.desc}</p>
        </div>
 
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className={`border rounded-2xl p-8 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
            <div className="text-5xl mb-4">👨‍💻</div>
            <h3 className={`font-bold text-lg mb-3 transition-colors ${T.textMain(dark)}`}>{a.whoTitle}</h3>
            <p className={`text-sm leading-relaxed mb-3 transition-colors ${T.textSub(dark)}`}>{a.who1}</p>
            <p className={`text-sm leading-relaxed transition-colors ${T.textSub(dark)}`}>{a.who2}</p>
          </div>
 
          <div className={`border rounded-2xl p-8 flex flex-col gap-3.5 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
            {[
              ["📍", a.loc,   "O'zbekiston"],
              ["💼", a.job,   "Frontend Developer"],
              ["🛠",  a.stack, "React, Tailwind, JS"],
              ["📧", a.email, "mirjalol@example.com"],
              ["🌐", a.site,  "mirjalol.dev"],
            ].map(([icon, label, val]) => (
              <div key={label} className={`flex items-center gap-3 border-b pb-3 last:border-0 last:pb-0 transition-colors ${T.border(dark)}`}>
                <span className="text-lg w-7">{icon}</span>
                <div>
                  <div className={`text-xs transition-colors ${T.textMut(dark)}`}>{label}</div>
                  <div className={`text-sm font-medium transition-colors ${T.textMain(dark)}`}>{val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
 
        <h3 className={`font-bold text-xl mb-6 transition-colors ${T.textMain(dark)}`}>{a.timeline}</h3>
        <div className="relative">
          <div className="absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-violet-500 to-transparent" />
          <div className="flex flex-col gap-6">
            {a.tl.map(item => (
              <div key={item.year} className="flex gap-4 items-start pl-1">
                <div className="w-11 h-11 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-violet-400 text-xs font-bold flex-shrink-0">
                  {item.year}
                </div>
                <div className={`border rounded-xl p-4 flex-1 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
                  <div className={`font-semibold text-sm mb-1 transition-colors ${T.textMain(dark)}`}>{item.title}</div>
                  <div className={`text-sm transition-colors ${T.textSub(dark)}`}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── ABOUT US PAGE ────────────────────────────────────────────────────────────
function AboutUsPage() {
  const { dark, t } = useApp();
  const a = t.aboutUs;
  const teamSkills = [["React","Tailwind","JS"],["Figma","Sketch","XD"],["Node.js","Express","Mongo"],["Docker","CI/CD","Nginx"]];
  const teamMembers = [
    { name: "Mirjalol", role: "Lead Frontend Dev", emoji: "👨‍💻" },
    { name: "Sardor",   role: "UI/UX Designer",    emoji: "🎨" },
    { name: "Kamola",   role: "Backend Developer",  emoji: "⚙️" },
    { name: "Bobur",    role: "DevOps Engineer",    emoji: "🚀" },
  ];
 
  return (
    <div className={`min-h-screen pt-20 transition-colors ${T.pageBg(dark)}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-violet-500 text-xs font-semibold tracking-widest uppercase mb-3">{a.label}</p>
          <h1 className={`text-4xl md:text-5xl font-black tracking-tight mb-3 transition-colors ${T.textMain(dark)}`}>
            {a.title} <span className="text-violet-500">{a.span}</span>
          </h1>
          <p className={`text-lg font-light max-w-lg mx-auto transition-colors ${T.textSub(dark)}`}>{a.desc}</p>
        </div>
 
        {/* Values */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {a.values.map(v => (
            <div key={v.title} className={`border rounded-2xl p-6 text-center transition-all hover:-translate-y-1 ${T.cardBg(dark)} ${T.border(dark)} hover:border-violet-500/40`}>
              <div className="text-4xl mb-3">{v.icon}</div>
              <div className={`font-bold text-sm mb-1.5 transition-colors ${T.textMain(dark)}`}>{v.title}</div>
              <div className={`text-xs leading-relaxed transition-colors ${T.textSub(dark)}`}>{v.desc}</div>
            </div>
          ))}
        </div>
 
        {/* Team */}
        <h2 className={`text-xl font-black mb-6 transition-colors ${T.textMain(dark)}`}>{a.team}</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 mb-14">
          {teamMembers.map((m, i) => (
            <div key={m.name} className={`border rounded-2xl p-6 text-center transition-all hover:-translate-y-1 ${T.cardBg(dark)} ${T.border(dark)} hover:border-violet-500/40`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 border transition-colors ${
                s(dark, "bg-violet-600/15 border-violet-500/20", "bg-violet-100 border-violet-200")
              }`}>{m.emoji}</div>
              <div className={`font-bold text-sm mb-0.5 transition-colors ${T.textMain(dark)}`}>{m.name}</div>
              <div className="text-violet-500 text-xs mb-2.5">{m.role}</div>
              <div className="flex flex-wrap justify-center gap-1">
                {teamSkills[i].map(sk => (
                  <span key={sk} className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                    s(dark, "bg-white/[0.06] text-gray-400 border-white/[0.08]", "bg-gray-100 text-gray-600 border-gray-200")
                  }`}>{sk}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
 
        {/* Stats */}
        <div className={`border rounded-2xl p-8 transition-colors ${T.border(dark)} ${
          s(dark, "bg-gradient-to-br from-violet-900/20 to-fuchsia-900/10", "bg-gradient-to-br from-violet-50 to-fuchsia-50")
        }`}>
          <h3 className={`font-bold text-lg mb-6 text-center transition-colors ${T.textMain(dark)}`}>{a.statsTitle}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {a.stats.map(([n, l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl font-black text-violet-500 mb-1">{n}</div>
                <div className={`text-xs transition-colors ${T.textSub(dark)}`}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────────
function DashboardPage() {
  const { dark, lang, t } = useApp();
  const d = t.dashboard;
 
  const statsMeta = [
    { v: "24", icon: "📁", dark: "from-violet-600/20 to-violet-900/10 border-violet-500/20", light: "from-violet-50 to-violet-100 border-violet-200" },
    { v: "7",  icon: "🚀", dark: "from-cyan-600/20 to-cyan-900/10 border-cyan-500/20",       light: "from-cyan-50 to-cyan-100 border-cyan-200" },
    { v: "15", icon: "✅", dark: "from-emerald-600/20 to-emerald-900/10 border-emerald-500/20", light: "from-emerald-50 to-emerald-100 border-emerald-200" },
    { v: "12", icon: "👥", dark: "from-fuchsia-600/20 to-fuchsia-900/10 border-fuchsia-500/20", light: "from-fuchsia-50 to-fuchsia-100 border-fuchsia-200" },
  ];
 
  const projects = [
    { name: "Iqtidor Platform", st: "done",    pct: 100, tech: "React" },
    { name: "Yuksalish Bank",   st: "done",    pct: 100, tech: "React" },
    { name: "Uzum Clone",       st: "wip",     pct: 68,  tech: "React" },
    { name: "PUBG Landing",     st: "wip",     pct: 45,  tech: "HTML/CSS" },
    { name: "Portfolio v3",     st: "planned", pct: 10,  tech: "Next.js" },
  ];
 
  const pBar = { done: "bg-emerald-500", wip: "bg-amber-500", planned: "bg-gray-400" };
  const stBadge = {
    done:    s(dark, "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", "text-emerald-700 bg-emerald-50 border-emerald-200"),
    wip:     s(dark, "text-amber-400 bg-amber-500/10 border-amber-500/20",       "text-amber-700 bg-amber-50 border-amber-200"),
    planned: s(dark, "text-gray-400 bg-gray-500/10 border-gray-500/20",          "text-gray-500 bg-gray-100 border-gray-200"),
  };
 
  const bars = [65, 82, 75, 91, 68, 87, 72];
  const dateStr = new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
 
  return (
    <div className={`min-h-screen pt-20 transition-colors ${T.pageBg(dark)}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
 
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <h1 className={`text-2xl font-black transition-colors ${T.textMain(dark)}`}>{d.title}</h1>
            <p className={`text-sm mt-0.5 transition-colors ${T.textSub(dark)}`}>
              {d.welcome} <span className="text-violet-500 font-semibold">Mirjalol</span>!
            </p>
          </div>
          <div className={`border rounded-xl px-4 py-2 text-sm transition-colors ${T.cardBg(dark)} ${T.border(dark)} ${T.textSub(dark)}`}>
            {dateStr}
          </div>
        </div>
 
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statsMeta.map((sm, i) => (
            <div key={i} className={`bg-gradient-to-br border rounded-2xl p-5 ${s(dark, sm.dark, sm.light)}`}>
              <div className="text-2xl mb-3">{sm.icon}</div>
              <div className={`text-3xl font-black mb-0.5 transition-colors ${T.textMain(dark)}`}>{sm.v}</div>
              <div className={`text-xs mb-1.5 transition-colors ${T.textSub(dark)}`}>{d.stats[i].label}</div>
              <div className="text-emerald-500 text-xs font-semibold">{d.stats[i].ch}</div>
            </div>
          ))}
        </div>
 
        <div className="grid md:grid-cols-3 gap-6">
          {/* Projects list */}
          <div className={`md:col-span-2 border rounded-2xl overflow-hidden transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
            <div className={`p-5 border-b flex items-center justify-between transition-colors ${T.border(dark)}`}>
              <h3 className={`font-bold text-sm transition-colors ${T.textMain(dark)}`}>{d.recent}</h3>
              <span className="text-violet-500 text-xs font-medium cursor-pointer hover:underline">{d.all}</span>
            </div>
            <div className={`divide-y transition-colors ${s(dark, "divide-white/[0.06]", "divide-gray-100")}`}>
              {projects.map(p => (
                <div key={p.name} className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${T.hoverRow(dark)}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                    s(dark, "bg-violet-500/10 border border-violet-500/15", "bg-violet-100 border border-violet-200")
                  }`}>
                    <Icons.Code />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium truncate transition-colors ${T.textMain(dark)}`}>{p.name}</div>
                    <div className={`text-xs transition-colors ${T.textMut(dark)}`}>{p.tech}</div>
                  </div>
                  <div className="w-24 hidden sm:block">
                    <div className={`text-xs mb-1 transition-colors ${T.textMut(dark)}`}>{p.pct}%</div>
                    <div className={`h-1 rounded-full transition-colors ${s(dark, "bg-white/[0.07]", "bg-gray-200")}`}>
                      <div className={`h-1 rounded-full ${pBar[p.st]}`} style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                  <span className={`text-xs border px-2 py-0.5 rounded-full flex-shrink-0 ${stBadge[p.st]}`}>
                    {d.sl[p.st]}
                  </span>
                </div>
              ))}
            </div>
          </div>
 
          {/* Bar chart */}
          <div className={`border rounded-2xl p-5 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
            <h3 className={`font-bold text-sm mb-0.5 transition-colors ${T.textMain(dark)}`}>{d.chartTitle}</h3>
            <p className={`text-xs mb-5 transition-colors ${T.textMut(dark)}`}>{d.chartSub}</p>
            <div className="flex items-end gap-2 h-32">
              {bars.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-violet-700 to-violet-400 min-h-[4px]"
                    style={{ height: `${(v / 100) * 112}px` }}
                  />
                  <span className={`text-[10px] transition-colors ${T.textMut(dark)}`}>{d.days[i]}</span>
                </div>
              ))}
            </div>
            <div className={`mt-5 pt-4 border-t flex items-center justify-between transition-colors ${T.border(dark)}`}>
              <div>
                <div className={`font-bold text-lg transition-colors ${T.textMain(dark)}`}>540</div>
                <div className={`text-xs transition-colors ${T.textMut(dark)}`}>{d.total}</div>
              </div>
              <div className="text-emerald-500 text-sm font-semibold">↑ 12%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const { dark, t } = useApp();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);
 
  return (
    <div className={`min-h-screen pt-20 transition-colors ${T.pageBg(dark)}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10">
          <p className="text-violet-500 text-xs font-semibold tracking-widest uppercase mb-3">{c.label}</p>
          <h1 className={`text-4xl md:text-5xl font-black tracking-tight mb-3 transition-colors ${T.textMain(dark)}`}>{c.title}</h1>
          <p className={`text-lg font-light max-w-md transition-colors ${T.textSub(dark)}`}>{c.desc}</p>
        </div>
 
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className={`border rounded-2xl p-8 transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
            {sent ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <div className={`font-bold text-xl mb-2 transition-colors ${T.textMain(dark)}`}>{c.sentTitle}</div>
                <div className={`text-sm transition-colors ${T.textSub(dark)}`}>{c.sentDesc}</div>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", msg: "" }); }}
                  className="mt-5 text-violet-500 text-sm hover:underline">{c.back}</button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h3 className={`font-bold text-lg mb-1 transition-colors ${T.textMain(dark)}`}>{c.formTitle}</h3>
                {[[c.nameL, "name", "text", c.namePh], [c.emailL, "email", "email", "you@example.com"]].map(([label, field, type, ph]) => (
                  <div key={field}>
                    <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{label}</label>
                    <input
                      type={type} value={form[field]}
                      onChange={e => setForm({ ...form, [field]: e.target.value })}
                      placeholder={ph}
                      className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${T.inputBg(dark)}`}
                    />
                  </div>
                ))}
                <div>
                  <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{c.msgL}</label>
                  <textarea
                    rows={4} value={form.msg}
                    onChange={e => setForm({ ...form, msg: e.target.value })}
                    placeholder={c.msgPh}
                    className={`w-full border rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors ${T.inputBg(dark)}`}
                  />
                </div>
                <button
                  onClick={() => form.name && form.email && form.msg && setSent(true)}
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-violet-900/30 hover:-translate-y-0.5"
                >{c.send}</button>
              </div>
            )}
          </div>
 
          {/* Social links */}
          <div className="flex flex-col gap-4">
            <h3 className={`font-bold text-lg transition-colors ${T.textMain(dark)}`}>{c.socialTitle}</h3>
            {[
              { icon: <Icons.TG />, platform: "Telegram", handle: "@mirjalol_dev" },
              { icon: <Icons.LI />, platform: "LinkedIn", handle: "Mirjalol" },
              { icon: <Icons.GH />, platform: "GitHub",   handle: "mirjalol-dev" },
            ].map(l => (
              <a key={l.platform} href="#"
                className={`flex items-center gap-4 border rounded-2xl p-5 group transition-all hover:-translate-y-0.5 ${T.cardBg(dark)} ${T.border(dark)} hover:border-violet-500/50`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  s(dark, "bg-white/[0.06] text-gray-400 group-hover:text-white", "bg-gray-100 text-gray-500 group-hover:text-violet-600")
                }`}>{l.icon}</div>
                <div>
                  <div className={`text-xs transition-colors ${T.textMut(dark)}`}>{l.platform}</div>
                  <div className={`text-sm font-semibold transition-colors ${T.textMain(dark)}`}>{l.handle}</div>
                </div>
                <div className={`ml-auto transition-colors ${T.textMut(dark)} group-hover:text-violet-500`}><Icons.Arrow /></div>
              </a>
            ))}
            <div className={`border rounded-2xl p-6 mt-1 transition-colors ${T.border(dark)} ${
              s(dark, "bg-gradient-to-br from-violet-900/20 to-fuchsia-900/10", "bg-gradient-to-br from-violet-50 to-fuchsia-50")
            }`}>
              <div className="text-2xl mb-2">📍</div>
              <div className={`font-bold text-sm mb-0.5 transition-colors ${T.textMain(dark)}`}>{c.locTitle}</div>
              <div className={`text-sm transition-colors ${T.textSub(dark)}`}>{c.locVal}</div>
              <div className={`mt-2 text-xs transition-colors ${T.textMut(dark)}`}>{c.locSub}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ mode, setPage }) {
  const { dark, t } = useApp();
  const isIn = mode === "signin";
  const at = isIn ? t.auth.si : t.auth.su;
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [done, setDone] = useState(false);
 
  if (done) return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors ${T.pageBg(dark)}`}>
      <div className={`border rounded-2xl p-10 text-center max-w-sm w-full transition-colors ${T.cardBg(dark)} ${T.border(dark)}`}>
        <div className="text-5xl mb-4">{isIn ? "👋" : "🎉"}</div>
        <div className={`font-black text-xl mb-2 transition-colors ${T.textMain(dark)}`}>{isIn ? t.auth.okSi : t.auth.okSu}</div>
        <div className={`text-sm mb-6 transition-colors ${T.textSub(dark)}`}>{t.auth.okDesc}</div>
        <button onClick={() => setPage("home")} className="w-full bg-violet-600 hover:bg-violet-500 text-white py-2.5 rounded-xl text-sm font-semibold transition-all">
          {t.auth.toHome}
        </button>
      </div>
    </div>
  );
 
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 pt-16 transition-colors ${T.pageBg(dark)}`}>
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/6 rounded-full blur-3xl" />
      </div>
 
      <div className="relative z-10 w-full max-w-md">
        <div className={`border rounded-2xl p-8 transition-colors ${T.cardBg(dark)} ${T.border(dark)} ${
          s(dark, "shadow-2xl shadow-black/50", "shadow-2xl shadow-gray-200")
        }`}>
          <div className="text-center mb-7">
            <div className={`inline-flex w-14 h-14 rounded-2xl items-center justify-center text-2xl mb-4 border transition-colors ${
              s(dark, "bg-violet-600/20 border-violet-500/25", "bg-violet-100 border-violet-200")
            }`}>
              {isIn ? "🔐" : "✨"}
            </div>
            <h2 className={`font-black text-2xl tracking-tight transition-colors ${T.textMain(dark)}`}>{at.title}</h2>
            <p className={`text-sm mt-1 transition-colors ${T.textSub(dark)}`}>{at.sub}</p>
          </div>
 
          <div className="flex flex-col gap-4">
            {!isIn && (
              <div>
                <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{t.auth.nameL}</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Mirjalol"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${T.inputBg(dark)}`} />
              </div>
            )}
            <div>
              <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{t.auth.emailL}</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="mirjalol@example.com"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${T.inputBg(dark)}`} />
            </div>
            <div>
              <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{t.auth.passL}</label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••"
                  className={`w-full border rounded-xl px-4 py-3 pr-11 text-sm outline-none transition-colors ${T.inputBg(dark)}`}
                />
                <button onClick={() => setShow(!show)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors ${T.textMut(dark)} hover:text-violet-500`}>
                  {show ? <Icons.EyeOff /> : <Icons.Eye />}
                </button>
              </div>
            </div>
            {!isIn && (
              <div>
                <label className={`text-xs mb-1.5 block transition-colors ${T.textMut(dark)}`}>{t.auth.confirmL}</label>
                <input type="password" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} placeholder="••••••••"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${T.inputBg(dark)}`} />
              </div>
            )}
            {isIn && (
              <div className="flex justify-end">
                <button className="text-violet-500 text-xs hover:underline">{at.forgot}</button>
              </div>
            )}
            <button
              onClick={() => form.email && form.password && setDone(true)}
              className="w-full bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-violet-900/30 hover:-translate-y-0.5 mt-1"
            >{at.btn}</button>
            <div className="flex items-center gap-3">
              <div className={`flex-1 h-px transition-colors ${T.divider(dark)}`} />
              <span className={`text-xs transition-colors ${T.textMut(dark)}`}>{at.or}</span>
              <div className={`flex-1 h-px transition-colors ${T.divider(dark)}`} />
            </div>
            <button className={`w-full flex items-center justify-center gap-3 border text-sm py-2.5 rounded-xl transition-all font-medium ${
              s(dark, "bg-white/[0.06] hover:bg-white/[0.1] border-white/[0.08] text-gray-300", "bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700")
            }`}>
              <span className="text-base">🔵</span> {at.google}
            </button>
            <p className={`text-center text-xs mt-1 transition-colors ${T.textMut(dark)}`}>
              {at.sw1}
              <button onClick={() => setPage(isIn ? "signup" : "signin")} className="text-violet-500 hover:text-violet-400 font-semibold">
                {at.sw2}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page,    setPage]    = useState("home");
  const [menu,    setMenu]    = useState(false);
  const [dark,    setDark]    = useState(true);
  const [lang,    setLang]    = useState("uz");
 
  const t = TEXTS[lang];
 
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenu(false);
  }, [page]);
 
  const footerLinks = [
    { id: "home",    label: t.nav.home },
    { id: "about",   label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];
 
  return (
    <AppCtx.Provider value={{ dark, setDark, lang, setLang, t }}>
      <div className={`min-h-screen transition-colors duration-300 ${T.pageBg(dark)}`}>
 
        <Navbar page={page} setPage={setPage} menuOpen={menu} setMenuOpen={setMenu} />
 
        {page === "home"      && <HomePage      setPage={setPage} />}
        {page === "about"     && <AboutPage />}
        {page === "about-us"  && <AboutUsPage />}
        {page === "dashboard" && <DashboardPage />}
        {page === "contact"   && <ContactPage />}
        {page === "signin"    && <AuthPage mode="signin" setPage={setPage} />}
        {page === "signup"    && <AuthPage mode="signup" setPage={setPage} />}
 
        {!["signin", "signup"].includes(page) && (
          <footer className={`border-t py-6 px-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs max-w-7xl mx-auto transition-colors ${T.border(dark)} ${T.textMut(dark)}`}>
            <div>
              © 2025 <span className="text-violet-500 font-semibold">Mirjalol</span>. {t.footer}
            </div>
            <div className="flex gap-4">
              {footerLinks.map(({ id, label }) => (
                <button key={id} onClick={() => setPage(id)}
                  className={`transition-colors hover:text-violet-500 ${T.textSub(dark)}`}>
                  {label}
                </button>
              ))}
            </div>
          </footer>
        )}
      </div>
    </AppCtx.Provider>
  );
}