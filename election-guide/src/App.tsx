import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Target, Zap, ChevronRight, Check, 
  MessageSquare, Send, X, Landmark, Cpu, 
  Database, UserCheck, ShieldCheck, Flag
} from 'lucide-react';

// --- Types ---
interface TierTranslations {
  national: string;
  state: string;
  local: string;
  natDesc: string;
  stateDesc: string;
  localDesc: string;
}

interface ProcessStep {
  title: string;
  label: string;
  detail: string;
  time: string;
}

interface EligibilityTranslations {
  title: string;
  items: string[];
  eligible: string;
  notYet: string;
}

interface TechnicalTranslations {
  title: string;
  evm: string;
  ballot: string;
  vvpat: string;
  desc: string;
}

interface TranslationContent {
  tagline: string;
  forEvery: string;
  subtitle: string;
  getStarted: string;
  manifesto: string;
  tiers: TierTranslations;
  process: ProcessStep[];
  eligibility: EligibilityTranslations;
  technical: TechnicalTranslations;
  footer: string;
}

interface Translations {
  [key: string]: TranslationContent;
}

// --- Translations ---
const translations: Translations = {
  en: {
    tagline: "The New Standard of Elections",
    forEvery: "For Every Indian",
    subtitle: "ElectionGuide AI is a high-fidelity intelligence layer designed to bridge the gap between citizens and the electoral complex.",
    getStarted: "GET STARTED",
    manifesto: "READ MANIFESTO",
    tiers: {
      national: "National",
      state: "State",
      local: "Local",
      natDesc: "The supreme legislative body of India. 543 seats. Every 5 years.",
      stateDesc: "Regional power centers shaping local law and order.",
      localDesc: "The root of democracy. Direct community governance."
    },
    process: [
      { title: "Enroll", label: "REGISTRATION", detail: "Form 6 digital capture. Identity verification.", time: "~15 mins online" },
      { title: "Verify", label: "NOMINATION", detail: "Background scrub. Transparency audit.", time: "~2 days" },
      { title: "Action", label: "POLLING", detail: "The intersection of citizen and technology.", time: "~5 mins" },
      { title: "Final", label: "RESULTS", detail: "Algorithmic tallying. Hand-verified audit.", time: "Same day" }
    ],
    eligibility: {
      title: "Voter Eligibility Checker",
      items: [
        "I am an Indian Citizen",
        "I am 18 years or older",
        "I have a permanent residence in India",
        "I am not disqualified by law",
        "I have my Aadhaar or Voter ID ready"
      ],
      eligible: "You're eligible! 🎉",
      notYet: "Complete the checklist to verify eligibility."
    },
    technical: {
      title: "THE TECHNICAL VAULT",
      evm: "CONTROL UNIT",
      ballot: "BALLOT UNIT",
      vvpat: "VVPAT UNIT",
      desc: "EVMs are isolated silicon environments. No network. Pure computational integrity."
    },
    footer: "Non-partisan. Educational. For every Indian."
  },
  hi: {
    tagline: "चुनावों का नया मानक",
    forEvery: "हर भारतीय के लिए",
    subtitle: "इलेक्शनगाइड AI एक उच्च-सटीकता वाला इंटेलिजेंस लेयर है जिसे नागरिकों और चुनावी जटिलता के बीच की दूरी को पाटने के लिए डिज़ाइन किया गया है।",
    getStarted: "शुरू करें",
    manifesto: "घोषणापत्र पढ़ें",
    tiers: {
      national: "राष्ट्रीय",
      state: "राज्य",
      local: "स्थानीय",
      natDesc: "भारत का सर्वोच्च विधायी निकाय। 543 सीटें। हर 5 साल में।",
      stateDesc: "क्षेत्रীয় शक्ति केंद्र जो स्थानीय कानून और व्यवस्था को आकार देते हैं।",
      localDesc: "लोकतंत्र की जड़। प्रत्यक्ष सामुदायिक शासन।"
    },
    process: [
      { title: "नामांकन", label: "पंजीकरण", detail: "फॉर्म 6 डिजिटल कैप्चर। पहचान सत्यापन।", time: "~15 मिनट ऑनलाइन" },
      { title: "सत्यापित", label: "नामांकन", detail: "पृष्ठभूमि की जांच। पारदर्शिता ऑडिट।", time: "~2 दिन" },
      { title: "कार्रवाई", label: "मतदान", detail: "नागरिक और प्रौद्योगिकी का मिलन।", time: "~5 मिनट" },
      { title: "अंतिम", label: "परिणाम", detail: "एल्गोरिथम गणना। हाथ से सत्यापित ऑडिट।", time: "उसी दिन" }
    ],
    eligibility: {
      title: "मतदाता पात्रता जांच",
      items: [
        "मैं एक भारतीय नागरिक हूँ",
        "मेरी उम्र 18 साल या उससे अधिक है",
        "मेरा भारत में स्थायी निवास है",
        "मैं कानून द्वारा अयोग्य नहीं हूँ",
        "मेरे पास आधार या वोटर आईडी तैयार है"
      ],
      eligible: "आप पात्र हैं! 🎉",
      notYet: "पात्रता सत्यापित करने के लिए चेकलिस्ट पूरी करें।"
    },
    technical: {
      title: "तकनीकी वॉल्ट",
      evm: "कंट्रोल यूनिट",
      ballot: "बैलेट यूनिट",
      vvpat: "VVPAT यूनिट",
      desc: "ईवीएम अलग-थलग सिलिकॉन वातावरण हैं। कोई नेटवर्क नहीं। शुद्ध गणनात्मक अखंडता।"
    },
    footer: "गैर-पक्षपाती। शैक्षिक। हर भारतीय के लिए।"
  },
  bn: {
    tagline: "নির্বাচনের নতুন মানদণ্ড",
    forEvery: "প্রতিটি ভারতীয়র জন্য",
    subtitle: "ইলেকশনগাইড AI হলো একটি উচ্চ-মানের বুদ্ধিমত্তা স্তর যা নাগরিক এবং নির্বাচনী প্রক্রিয়ার মধ্যে দূরত্ব ঘোচানোর জন্য ডিজাইন করা হয়েছে।",
    getStarted: "শুরু করুন",
    manifesto: "ম্যানিফেস্টো পড়ুন",
    tiers: {
      national: "জাতীয়",
      state: "রাজ্য",
      local: "স্থানীয়",
      natDesc: "ভারতের সর্বোচ্চ আইনসভা। ৫৪৩টি আসন। প্রতি ৫ বছর অন্তর।",
      stateDesc: "আঞ্চলিক ক্ষমতা কেন্দ্র যা স্থানীয় আইন ও শৃঙ্খলা নিয়ন্ত্রণ করে।",
      localDesc: "গণতন্ত্রের মূল। সরাসরি কমিউনিটি শাসন।"
    },
    process: [
      { title: "তালিকাভুক্ত", label: "নিবন্ধন", detail: "ফর্ম ৬ ডিজিটাল ক্যাপচার। পরিচয় যাচাইকরণ।", time: "~১৫ মিনিট অনলাইন" },
      { title: "যাচাই", label: "মনোনয়ন", detail: "ব্যাকগ্রাউন্ড স্ক্রাব। স্বচ্ছতা অডিট।", time: "~২ দিন" },
      { title: "কার্য", label: "ভোটগ্রহণ", detail: "নাগরিক এবং প্রযুক্তির সংযোগস্থল।", time: "~৫ মিনিট" },
      { title: "চূড়ান্ত", label: "ফলাফল", detail: "অ্যালগরিদমিক গণনা। হাতে যাচাইকৃত অডিট।", time: "একই দিনে" }
    ],
    eligibility: {
      title: "ভোটার যোগ্যতা পরীক্ষক",
      items: [
        "আমি একজন ভারতীয় নাগরিক",
        "আমার বয়স ১৮ বছর বা তার বেশি",
        "ভারতে আমার স্থায়ী বাসস্থান আছে",
        "আমি আইনত অযোগ্য নই",
        "আমার আধার বা ভোটার আইডি প্রস্তুত আছে"
      ],
      eligible: "আপনি যোগ্য! 🎉",
      notYet: "যোগ্যতা যাচাই করতে চেকলিস্টটি পূরণ করুন।"
    },
    technical: {
      title: "টেকনিক্যাল ভল্ট",
      evm: "কন্ট্রোল ইউনিট",
      ballot: "ব্যালট ইউনিট",
      vvpat: "VVPAT ইউনিট",
      desc: "EVM হলো বিচ্ছিন্ন সিলিকন পরিবেশ। কোনো নেটওয়ার্ক নেই। বিশুদ্ধ গণনামূলক অখণ্ডতা।"
    },
    footer: "অদলীয়। শিক্ষামূলক। প্রতিটি ভারতীয়র জন্য।"
  },
  ta: {
    tagline: "தேர்தல்களின் புதிய தரம்",
    forEvery: "ஒவ்வொரு இந்தியருக்கும்",
    subtitle: "ElectionGuide AI என்பது குடிமக்களுக்கும் தேர்தல் வளாகத்திற்கும் இடையிலான இடைவெளியைக் குறைக்க வடிவமைக்கப்பட்ட ஒரு நுண்ணறிவு அடுக்கு ஆகும்.",
    getStarted: "தொடங்கவும்",
    manifesto: "அறிக்கையைப் படிக்கவும்",
    tiers: {
      national: "தேசிய",
      state: "மாநில",
      local: "உள்ளூர்",
      natDesc: "இந்தியாவின் உச்ச சட்டமியற்றும் அமைப்பு. 543 இடங்கள். ஒவ்வொரு 5 ஆண்டுகளுக்கும் ஒருமுறை.",
      stateDesc: "உள்ளூர் சட்டம் மற்றும் ஒழுங்கை வடிவமைக்கும் பிராந்திய அதிகார மையங்கள்.",
      localDesc: "ஜனநாயகத்தின் வேர். நேரடி சமூக நிர்வாகம்."
    },
    process: [
      { title: "சேருங்கள்", label: "பதிவு", detail: "படிவம் 6 டிஜிட்டல் பிடிப்பு. அடையாள சரிபார்ப்பு.", time: "~15 நிமிடம் ஆன்லைனில்" },
      { title: "சரிபார்", label: "வேட்புமனு", detail: "பின்னணி ஆய்வு. வெளிப்படைத்தன்மை தணிக்கை.", time: "~2 நாட்கள்" },
      { title: "செயல்", label: "வாக்கெடுப்பு", detail: "குடிமகனுக்கும் தொழில்நுட்பத்திற்கும் இடையிலான சந்திப்பு.", time: "~5 நிமிடம்" },
      { title: "முடிவு", label: "முடிவுகள்", detail: "அல்காரிதமிக் கணக்கீடு. கையால் சரிபார்க்கப்பட்ட தணிக்கை.", time: "அதே நாளில்" }
    ],
    eligibility: {
      title: "வாக்காளர் தகுதி சரிபார்ப்பு",
      items: [
        "நான் ஒரு இந்திய குடிமகன்",
        "எனக்கு 18 வயது அல்லது அதற்கு மேல்",
        "இந்தியாவில் எனக்கு நிரந்தர குடியிருப்பு உள்ளது",
        "நான் சட்டத்தால் தகுதியற்றவன் அல்ல",
        "என்னிடம் ஆதார் அல்லது வாக்காளர் அடையாள அட்டை உள்ளது"
      ],
      eligible: "நீங்கள் தகுதியுடையவர்! 🎉",
      notYet: "தகுதியைச் சரிபார்க்க சரிபார்ப்புப் பட்டியலை முடிக்கவும்."
    },
    technical: {
      title: "தொழில்நுட்ப பெட்டகம்",
      evm: "கட்டுப்பாட்டு அலகு",
      ballot: "வாக்குச்சீட்டு அலகு",
      vvpat: "VVPAT அலகு",
      desc: "EVMகள் தனிமைப்படுத்தப்பட்ட சிலிக்கான் சூழல்கள். நெட்வொர்க் இல்லை. தூய கணக்கீட்டு ஒருமைப்பாடு."
    },
    footer: "கட்சி சார்பற்றது. கல்வி சார்ந்தது. ஒவ்வொரு இந்தியருக்கும்."
  }
};

const App = () => {
  const [lang, setLang] = useState('en');
  const [isLargeText, setIsLargeText] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [checklist, setChecklist] = useState([false, false, false, false, false]);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! I am ElectionGuide AI. How can I help you today? 🇮🇳' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const t = translations[lang] || translations.en;

  const toggleCheck = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index] = !newChecklist[index];
    setChecklist(newChecklist);
  };

  const isEligible = checklist.every(item => item === true);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { role: 'user', text: inputValue }]);
    setInputValue('');
    
    const botReplies: Record<string, string> = {
      en: "I am ElectionGuide AI. I am here to guide you through the election process. 🗳️",
      hi: "मैं इलेक्शनगाइड AI हूँ। मैं चुनाव प्रक्रिया में आपका मार्गदर्शन करने के लिए यहाँ हूँ। 🗳️",
      bn: "আমি ইলেকশনগাইড AI। আমি আপনাকে নির্বাচনী প্রক্রিয়ার মাধ্যমে পথ দেখাতে এখানে আছি। 🗳️",
      ta: "நான் ElectionGuide AI. தேர்தல் செயல்முறையின் மூலம் உங்களுக்கு வழிகாட்ட நான் இங்கே இருக்கிறேன். 🗳️"
    };

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: botReplies[lang] || botReplies.en
      }]);
    }, 1000);
  };

  return (
    <div className={`app-container ${isLargeText ? 'large-text' : ''}`}>
      <div className="tricolor-stripe">
        <div className="stripe-saffron"></div>
        <div className="stripe-white"></div>
        <div className="stripe-green"></div>
      </div>

      <header className="top-bar">
        <div className="brand">
          <Landmark size={24} color="var(--color-saffron)" />
          <span>ElectionGuide AI</span>
        </div>
        <div className="lang-switcher">
          <button onClick={() => setIsLargeText(!isLargeText)} className="lang-pill" style={{ marginRight: '1rem' }}>
            {isLargeText ? 'Small Text' : 'Large Text'}
          </button>
          {['en', 'hi', 'bn', 'ta', 'te', 'mr', 'pa'].map(l => (
            <button 
              key={l} 
              className={`lang-pill ${lang === l ? 'active' : ''}`}
              onClick={() => setLang(l)}
            >
              {l === 'en' ? 'EN' : l === 'hi' ? 'हिंदी' : l === 'bn' ? 'বাংলা' : l === 'ta' ? 'தமிழ்' : l === 'te' ? 'తెలుగు' : l === 'mr' ? 'मராঠी' : 'ਪੰਜਾਬੀ'}
            </button>
          ))}
        </div>
      </header>

      <section className="hero">
        <svg className="chakra-bg" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
          {[...Array(24)].map((_, i) => (
            <line 
              key={i} 
              x1="50" y1="50" 
              x2={50 + 45 * Math.cos((i * 15 * Math.PI) / 180)} 
              y2={50 + 45 * Math.sin((i * 15 * Math.PI) / 180)} 
              stroke="currentColor" strokeWidth="0.5" 
            />
          ))}
        </svg>
        
        <div className="hero-content">
          <div className="tier-label" style={{ color: 'var(--color-saffron)' }}>{t.forEvery}</div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="hero-outline">{t.tagline}</h1>
            <h1 className="hero-accent">Elections</h1>
          </motion.div>
          <p className="hero-subtitle">{t.subtitle}</p>
          <div style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem' }}>
            <button style={{ background: 'var(--color-saffron)', border: 'none', padding: '1.2rem 2.5rem', borderRadius: '4px', fontWeight: '900', color: 'white', display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }}>
              {t.getStarted} <ChevronRight size={20} />
            </button>
            <button style={{ background: 'transparent', border: '1px solid var(--border-subtle)', padding: '1.2rem 2.5rem', borderRadius: '4px', fontWeight: '900', color: 'var(--color-ivory)', cursor: 'pointer' }}>
              {t.manifesto}
            </button>
          </div>
        </div>
      </section>

      <section className="section-grid">
        <div className="tier-card national">
          <div className="ghost-number">01</div>
          <span className="tier-label">{t.tiers.national}</span>
          <Globe size={28} color="var(--color-saffron)" style={{ marginBottom: '1.5rem' }} />
          <h3>LOK SABHA</h3>
          <p>{t.tiers.natDesc}</p>
        </div>
        <div className="tier-card state">
          <div className="ghost-number">02</div>
          <span className="tier-label" style={{ color: 'var(--color-green)' }}>{t.tiers.state}</span>
          <Target size={28} color="var(--color-saffron)" style={{ marginBottom: '1.5rem' }} />
          <h3>VIDHAN SABHA</h3>
          <p>{t.tiers.stateDesc}</p>
        </div>
        <div className="tier-card local">
          <div className="ghost-number">03</div>
          <span className="tier-label" style={{ color: 'var(--color-blue)' }}>{t.tiers.local}</span>
          <Zap size={28} color="var(--color-saffron)" style={{ marginBottom: '1.5rem' }} />
          <h3>PANCHAYAT</h3>
          <p>{t.tiers.localDesc}</p>
        </div>
      </section>

      <section className="timeline-section">
        <div className="timeline-visual">
          <div className="tier-label">PIPELINE</div>
          {t.process.map((step: ProcessStep, i: number) => (
            <div 
              key={i} 
              className={`step-item ${i < activeStep ? 'done' : i === activeStep ? 'active' : ''}`}
              onClick={() => setActiveStep(i)}
              style={{ cursor: 'pointer' }}
            >
              <div className="step-circle">
                {i < activeStep ? <Check size={32} /> : `0${i+1}`}
              </div>
              <div className="step-content">
                <div className="tier-label" style={{ marginBottom: '0.2rem' }}>{step.label}</div>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
                <div className="time-badge">{step.time}</div>
                {activeStep === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    style={{ marginTop: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}
                  >
                    <p style={{ fontSize: '0.9rem' }}>Visit <a href="https://voters.eci.gov.in" style={{ color: 'var(--color-green)' }}>voters.eci.gov.in</a> to complete this step.</p>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="checker-box">
          <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <UserCheck color="var(--color-green)" /> {t.eligibility.title}
          </h3>
          {t.eligibility.items.map((item: string, i: number) => (
            <div key={i} className="check-item" onClick={() => toggleCheck(i)}>
              <div className={`checkbox ${checklist[i] ? 'checked' : ''}`}>
                {checklist[i] && <Check size={16} color="white" />}
              </div>
              <span style={{ color: checklist[i] ? 'white' : 'var(--color-text-muted)' }}>{item}</span>
            </div>
          ))}
          <div style={{ marginTop: '2rem', padding: '1rem', background: isEligible ? 'rgba(46, 204, 113, 0.1)' : 'rgba(255,107,0,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ fontWeight: '800', color: isEligible ? 'var(--color-green)' : 'var(--color-saffron)' }}>
              {isEligible ? t.eligibility.eligible : t.eligibility.notYet}
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem' }}>
        <div className="tier-label" style={{ textAlign: 'center', marginBottom: '1rem' }}>SYSTEMS</div>
        <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '4rem' }}>{t.technical.title}</h2>
        
        <div className="evm-container">
          <div className="signal-pulse"></div>
          <div className="evm-unit">
            <Cpu size={40} color="var(--color-green)" />
            <div className="unit-label">{t.technical.evm}</div>
          </div>
          <div className="evm-unit">
            <Target size={40} color="var(--color-green)" />
            <div className="unit-label">{t.technical.ballot}</div>
          </div>
          <div className="evm-unit">
            <Database size={40} color="var(--color-green)" />
            <div className="unit-label">{t.technical.vvpat}</div>
          </div>
        </div>
        
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '2rem auto' }}>
          {t.technical.desc}
        </p>
      </section>

      <footer className="footer-content" style={{ padding: '6rem 4rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="footer-stripe">
          <div className="stripe-saffron"></div>
          <div className="stripe-white"></div>
          <div className="stripe-green"></div>
        </div>
        <div>
          <p style={{ fontWeight: '800', color: 'white' }}>🇮🇳 ElectionGuide AI</p>
          <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>Powered by Claude | Data: ECI India</p>
        </div>
        <p style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{t.footer}</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Flag size={20} opacity={0.5} />
          <ShieldCheck size={20} opacity={0.5} />
        </div>
      </footer>

      {/* Chat Widget */}
      <AnimatePresence>
        {chatOpen ? (
          <motion.div 
            initial={{ y: 100, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.8 }}
            className="chat-widget"
          >
            <div className="chat-header">
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-saffron)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Landmark size={20} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '800', fontSize: '0.9rem' }}>ElectionGuide Bot</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.6 }}>Online • Ready to help</div>
              </div>
              <X size={20} style={{ cursor: 'pointer' }} onClick={() => setChatOpen(false)} />
            </div>
            <div className="chat-messages">
              {messages.map((m, i) => (
                <div key={i} className={`msg ${m.role === 'bot' ? 'msg-bot' : 'msg-user'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="chat-input">
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a question..." 
                />
                <button 
                  onClick={handleSendMessage}
                  style={{ background: 'var(--color-saffron)', border: 'none', borderRadius: '8px', padding: '0 1rem', cursor: 'pointer' }}
                >
                  <Send size={18} color="white" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setChatOpen(true)}
            style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-saffron)', border: 'none', cursor: 'pointer', boxShadow: '0 10px 30px rgba(255,107,0,0.4)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <MessageSquare size={30} color="white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
