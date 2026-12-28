const firebaseConfig = {
  apiKey: "AIzaSyDo8IgPGlU6Na0cbpA4j_6oyr7o82wtCxw",
  authDomain: "velora-1a4a3.firebaseapp.com",
  projectId: "velora-1a4a3",
  storageBucket: "velora-1a4a3.firebasestorage.app",
  messagingSenderId: "820491495759",
  appId: "1:820491495759:web:17cc79f44f101f9249bd3a"
};

let db = null;
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (e) {}

const I18N = {
  bn: {
    authSub: "সুরক্ষিত ডিজিটাল ইনভেস্টমেন্ট প্ল্যাটফর্ম", login: "লগইন", signup: "রেজিস্ট্রেশন",
    phone: "ফোন নম্বর", password: "পাসওয়ার্ড", loginNow: "লগইন করুন", fullName: "আপনার পূর্ণ নাম",
    refOptional: "রেফার আইডি (ঐচ্ছিক)", verifyCode: "ভেরিফিকেশন কোড", sendCode: "Send Code",
    createAccount: "অ্যাকাউন্ট তৈরি করুন", support: "সাপোর্ট", help247: "২৪/৭ হেল্পলাইন",
    group: "অফিশিয়াল গ্রুপ", joinCommunity: "কমিউনিটি জয়েন", vipOffers: "স্পেশাল অফারসমূহ",
    planSummary: "আমার প্ল্যান সামারি", totalPlans: "মোট প্ল্যান", invested: "বিনিয়োগ", earned: "আয় হয়েছে",
    dailyLogin: "ডেইলি লগইন বোনাস", claim: "Claim", giftCodeTitle: "গিফট কোড রিডিম",
    enterGift: "গিফট কোড লিখুন...", redeem: "রিডিম", luckySpin: "লাকি স্পিন হুইল",
    spinNow: "স্পিন করুন", liveWinners: "সাম্প্রতিক বিজয়ী তালিকা", videoTutorials: "ভিডিও টিউটোরিয়াল",
    referEarn: "রেফার ও টিম কমিশন", myTeam: "টিম দেখুন", copy: "Copy", totalRef: "মোট রেফার",
    activeInvest: "ইনভেস্ট করেছে", refProfit: "রেফার আয়", deposit: "Deposit", withdraw: "Withdraw",
    depositHist: "Deposit হিস্ট্রি", withdrawHist: "Withdraw হিস্ট্রি", balance: "ব্যালেন্স",
    language: "ভাষা পরিবর্তন (Language)", themeMode: "লাইট / ডার্ক মোড", myReferrals: "আমার রেফার টিম",
    ourPartners: "আমাদের পার্টনার", myPlans: "আমার প্ল্যান", supportComm: "সাপোর্ট ও কমিউনিটি",
    developer: "ডেভেলপার (Developer)", logout: "লগ আউট", navHome: "হোম", navHistory: "হিস্ট্রি",
    navEarn: "আর্ন", navTutorial: "টিউটোরিয়াল", navWallet: "ওয়ালেট", navMe: "আমি",
    okBtn: "ঠিক আছে", buyNow: "এখনই কিনুন", dailyIncome: "দৈনিক আয়", duration: "মেয়াদ",
    totalReturn: "মোট লাভ", buyers: "কিনেছেন", days: "দিন",
    companyCert: "অফিশিয়াল সার্টিফিকেট (A4)", tapToZoom: "জুম করে দেখুন"
  },
  en: {
    authSub: "Secure Digital Investment Platform", login: "Login", signup: "Sign Up",
    phone: "Phone Number", password: "Password", loginNow: "Login Now", fullName: "Your Full Name",
    refOptional: "Referral ID (Optional)", verifyCode: "Verification Code", sendCode: "Send Code",
    createAccount: "Create Account", support: "Support", help247: "24/7 Helpline",
    group: "Official Group", joinCommunity: "Join Community", vipOffers: "Special Offers",
    planSummary: "My Plan Summary", totalPlans: "Total Plans", invested: "Invested", earned: "Total Earned",
    dailyLogin: "Daily Login Bonus", claim: "Claim", giftCodeTitle: "Redeem Gift Code",
    enterGift: "Enter gift code...", redeem: "Redeem", luckySpin: "Lucky Spin Wheel",
    spinNow: "Spin Now", liveWinners: "Recent Winners", videoTutorials: "Video Tutorials",
    referEarn: "Referral & Team Profit", myTeam: "View Team", copy: "Copy", totalRef: "Total Refers",
    activeInvest: "Invested", refProfit: "Ref Profit", deposit: "Deposit", withdraw: "Withdraw",
    depositHist: "Deposit History", withdrawHist: "Withdraw History", balance: "Balance",
    language: "Language", themeMode: "Light / Dark Mode", myReferrals: "My Referrals",
    ourPartners: "Our Partners", myPlans: "My Plans", supportComm: "Support & Community",
    developer: "Developer", logout: "Log Out", navHome: "Home", navHistory: "History",
    navEarn: "Earn", navTutorial: "Tutorial", navWallet: "Wallet", navMe: "Me",
    okBtn: "Okay", buyNow: "Buy Now", dailyIncome: "Daily", duration: "Duration",
    totalReturn: "Total Profit", buyers: "Buyers", days: "Days",
    companyCert: "Official Certificate (A4)", tapToZoom: "Tap to Zoom"
  },
  hi: {
    authSub: "सुरक्षित डिजिटल निवेश प्लेटफॉर्म", login: "लॉगिन", signup: "रजिस्टर",
    phone: "फ़ोन नंबर", password: "पासवर्ड", loginNow: "लॉगिन करें", fullName: "आपका पूरा नाम",
    refOptional: "रेफर आईडी (वैकल्पिक)", verifyCode: "वेरिफिकेशन कोड", sendCode: "Send Code",
    createAccount: "अकाउंट बनाएं", support: "सपोर्ट", help247: "24/7 हेल्पलाइन",
    group: "ऑफिशियल ग्रुप", joinCommunity: "कम्युनिटी जुड़ें", vipOffers: "स्पेशल ऑफर्स",
    planSummary: "मेरा प्लान सारांश", totalPlans: "कुल प्लान", invested: "निवेश", earned: "कुल कमाई",
    dailyLogin: "डेली लॉगिन बोनस", claim: "Claim", giftCodeTitle: "गिफ्ट कोड रिडीम",
    enterGift: "गिफ्ट कोड लिखें...", redeem: "रिडीम", luckySpin: "लकी स्पिन व्हील",
    spinNow: "स्पिन करें", liveWinners: "हाल के विजेता", videoTutorials: "वीडियो ट्यूटोरियल",
    referEarn: "रेफर और टीम कमीशन", myTeam: "टीम देखें", copy: "Copy", totalRef: "कुल रेफर",
    activeInvest: "निवेश किया", refProfit: "रेफर कमाई", deposit: "Deposit", withdraw: "Withdraw",
    depositHist: "Deposit हिस्ट्री", withdrawHist: "Withdraw हिस्ट्री", balance: "बैलेंस",
    language: "भाषा बदलें (Language)", themeMode: "लाइट / डार्क मोड", myReferrals: "मेरी रेफर टीम",
    ourPartners: "हमारे पार्टनर", myPlans: "मेरे प्लान", supportComm: "सपोर्ट और कम्युनिटी",
    developer: "डेवलपर (Developer)", logout: "लॉग आउट", navHome: "होम", navHistory: "हिस्ट्री",
    navEarn: "अर्न", navTutorial: "ट्यूटोरियल", navWallet: "वॉलेट", navMe: "मैं",
    okBtn: "ठीक है", buyNow: "अभी खरीदें", dailyIncome: "दैनिक आय", duration: "अवधि",
    totalReturn: "कुल लाभ", buyers: "खरीदार", days: "दिन",
    companyCert: "ऑफिशियल सर्टिफिकेट (A4)", tapToZoom: "ज़ूम करें"
  }
};

const DEFAULT_CONFIG = {
  appName: "VELORA 3D",
  logoUrl: "",
  bannerUrl: "",
  certificateUrl: "",
  defaultAvatarUrl: "",
  signupVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-blue-and-purple-particles-flowing-32744-large.mp4",
  supportUrl: "https://t.me/pro_devlo",
  groupUrl: "https://t.me/pro_devlo",
  popupEnabled: true,
  popupTitle: "স্বাগতম Velora 3D-তে!",
  popupMessage: "নতুন VIP প্ল্যান লাইভ হয়েছে। আজই ইনভেস্ট করে প্রতিদিন নিশ্চিত মুনাফা অর্জন করুন।",
  popupImage: "",
  signupBonus: 50,
  dailyLoginBonus: 15,
  dailyLoginDays: 7,
  referralType: "percent",
  referralValue: 10,
  autoDeposit: false,
  depositNote: "",
  depositMethods: [
    { id: "bkash", name: "bKash", number: "01700000000", logo: "" },
    { id: "nagad", name: "Nagad", number: "01800000000", logo: "" }
  ],
  depositStartTime: "00:00",
  depositEndTime: "23:59",
  depositMin: 200,
  depositMax: 50000,
  depositDailyLimit: 5,
  withdrawNote: "",
  withdrawMethods: [
    { id: "bkash", name: "bKash", logo: "" },
    { id: "nagad", name: "Nagad", logo: "" }
  ],
  withdrawStartTime: "00:00",
  withdrawEndTime: "23:59",
  withdrawMin: 300,
  withdrawMax: 25000,
  withdrawDailyLimit: 2,
  withdrawReqRefs: 0,
  spinDailyLimit: 3,
  spinPrizes: [
    { label: "৳5", amount: 5, weight: 40, color: "#2563eb", image: "" },
    { label: "৳10", amount: 10, weight: 25, color: "#059669", image: "" },
    { label: "৳25", amount: 25, weight: 15, color: "#d97706", image: "" },
    { label: "৳0", amount: 0, weight: 12, color: "#475569", image: "" },
    { label: "৳50", amount: 50, weight: 6, color: "#7c3aed", image: "" },
    { label: "৳100", amount: 100, weight: 2, color: "#db2777", image: "" }
  ],
  adminPass: "999"
};

const DEFAULT_OFFERS = [
  { id: "off_1", title: "Velora Starter 3D Node", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=700&q=80", oldPrice: 600, newPrice: 500, dailyIncome: 45, days: 20, totalReturn: 900, buyers: 428, buyerIntervalValue: 12, buyerIntervalUnit: "sec", description: "নতুনদের জন্য সেরা ডেইলি ইনকাম প্যাকেজ। প্রতিদিন ২৪ ঘণ্টা পরপর প্রফিট ক্লেইম করতে পারবেন।" },
  { id: "off_2", title: "Quantum Sapphire VIP", image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=700&q=80", oldPrice: 1800, newPrice: 1500, dailyIncome: 130, days: 25, totalReturn: 3250, buyers: 312, buyerIntervalValue: 18, buyerIntervalUnit: "sec", description: "উচ্চ রিটার্ন সমৃদ্ধ প্রিমিয়াম ৩ডি প্যাকেজ। তাৎক্ষণিক অ্যাক্টিভেশন ও ২৪/৭ সাপোর্ট।" },
  { id: "off_3", title: "Apex Emerald Core", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&q=80", oldPrice: 3500, newPrice: 3000, dailyIncome: 280, days: 30, totalReturn: 8400, buyers: 189, buyerIntervalValue: 1, buyerIntervalUnit: "min", description: "দীর্ঘমেয়াদী সর্বোচ্চ প্রফিটের জন্য তৈরি অফিশিয়াল প্রো প্যাকেজ।" }
];

const DEFAULT_TUTORIALS = [
  { id: "tut_1", title: "কিভাবে ডিপোজিট করবেন ও প্ল্যান কিনবেন", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-using-her-smartphone-at-home-42874-large.mp4", duration: "01:45" },
  { id: "tut_2", title: "রেফার ও স্পিন হুইল থেকে ইনকামের সম্পূর্ণ গাইড", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-world-map-12445-large.mp4", duration: "02:10" }
];

const DEFAULT_PARTNERS = [
  { id: "p_1", name: "Velora Cloud Labs", category: "Infrastructure Partner", description: "Global 3D Server & Automated Yield Engine" },
  { id: "p_2", name: "PayBridge Asia", category: "Payment Gateway", description: "Instant Local Wallet Settlement Partner" }
];

let state = {
  lang: localStorage.getItem('velora_lang') || '',
  theme: localStorage.getItem('velora_theme') || 'dark',
  config: JSON.parse(localStorage.getItem('velora_config') || 'null') || { ...DEFAULT_CONFIG },
  offers: JSON.parse(localStorage.getItem('velora_offers') || 'null') || [...DEFAULT_OFFERS],
  tutorials: JSON.parse(localStorage.getItem('velora_tutorials') || 'null') || [...DEFAULT_TUTORIALS],
  partners: JSON.parse(localStorage.getItem('velora_partners') || 'null') || [...DEFAULT_PARTNERS],
  users: JSON.parse(localStorage.getItem('velora_users') || '[]'),
  userPlans: JSON.parse(localStorage.getItem('velora_user_plans') || '[]'),
  deposits: JSON.parse(localStorage.getItem('velora_deposits') || '[]'),
  withdrawals: JSON.parse(localStorage.getItem('velora_withdrawals') || '[]'),
  giftCodes: JSON.parse(localStorage.getItem('velora_gifts') || '[]'),
  currentUserId: localStorage.getItem('velora_uid') || null,
  pendingOfferToBuy: null,
  generatedCode: null,
  isSpinning: false,
  wheelRotation: 0,
  buyerTimers: [],
  selectedDepMethodIdx: 0,
  selectedWdMethodIdx: 0,
  zoomScale: 1
};

const getCurrentUser = () => state.users.find(u => u.id === state.currentUserId) || null;
const t = k => (I18N[state.lang || 'bn']?.[k]) || I18N.bn[k] || k;

function vibrate(mode = 'tap') {
  if (!navigator.vibrate) return;
  if (mode === 'success') navigator.vibrate([25, 40, 35]);
  else if (mode === 'error') navigator.vibrate([55, 35, 55, 35, 75]);
  else navigator.vibrate(15);
}

const showLoader = (msg = "লোড হচ্ছে...") => {
  document.getElementById('loaderText').innerText = msg;
  document.getElementById('loader').classList.remove('hidden');
};
const hideLoader = () => document.getElementById('loader').classList.add('hidden');

function toast(msg, type = 'info') {
  if (type === 'error') vibrate('error');
  else if (type === 'success') vibrate('success');
  const box = document.getElementById('toastBox');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerText = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function saveLocal() {
  try {
    localStorage.setItem('velora_config', JSON.stringify(state.config));
    localStorage.setItem('velora_offers', JSON.stringify(state.offers));
    localStorage.setItem('velora_tutorials', JSON.stringify(state.tutorials));
    localStorage.setItem('velora_partners', JSON.stringify(state.partners));
    localStorage.setItem('velora_users', JSON.stringify(state.users));
    localStorage.setItem('velora_user_plans', JSON.stringify(state.userPlans));
    localStorage.setItem('velora_deposits', JSON.stringify(state.deposits));
    localStorage.setItem('velora_withdrawals', JSON.stringify(state.withdrawals));
    localStorage.setItem('velora_gifts', JSON.stringify(state.giftCodes));
  } catch (e) {}
}
