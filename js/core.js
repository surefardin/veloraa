// Anti-Inspect & Global Haptic Click Feedback
(function () {
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['I','J','C','i','j','c'].includes(e.key)) || (e.ctrlKey && ['u','U','s','S'].includes(e.key))) {
      e.preventDefault();
      return false;
    }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('button, .profile-row, .quick-pill, .offer-card-3d, .bal-box-pro, .gw-method-card')) {
      vibrate('tap');
    }
  }, { passive: true });
})();

function applyTranslations() {
  const l = state.lang || 'bn';
  document.querySelectorAll('[data-t]').forEach(el => {
    const k = el.getAttribute('data-t');
    if (I18N[l]?.[k]) el.innerText = I18N[l][k];
  });
  document.querySelectorAll('[data-p]').forEach(el => {
    const k = el.getAttribute('data-p');
    if (I18N[l]?.[k]) el.placeholder = I18N[l][k];
  });
  const lb = document.getElementById('currentLangBadge');
  if (lb) lb.innerText = l.toUpperCase();
}

function chooseInitialLang(l) {
  state.lang = l;
  localStorage.setItem('velora_lang', l);
  document.getElementById('langModal').classList.add('hidden');
  applyTranslations();
  renderAll();
  checkEntryPopups();
}
const openLangModal = () => document.getElementById('langModal').classList.remove('hidden');

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const tb = document.getElementById('themeBadge');
  if (tb) tb.innerText = state.theme === 'dark' ? 'Dark' : 'Light';
}
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('velora_theme', state.theme);
  applyTheme();
}

function getProfileAvatarUrl(user) {
  if (user?.avatarUrl) return user.avatarUrl;
  if (state.config.defaultAvatarUrl) return state.config.defaultAvatarUrl;
  const n = (user?.name || '').trim().toLowerCase();
  const fHints = ['fatima','ayesha','nusrat','sumaiya','sadia','tasnim','mim','jannat','riya','priya','puja','ananya','tania','farhana','mariam','khadija','humaira','sharmeen','sabina','akter','begum','khatun','rani','sultana'];
  const isF = fHints.some(h => n.includes(h)) || /(a|i|ia|ya|na|ta)$/.test(n.split(' ')[0]);
  const seed = encodeURIComponent(user?.name || 'User');
  return isF
    ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&top=longHair,straight01,bob&clothing=collarAndSweater`
    : `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&top=shortHair,shortFlat,shortCurly&clothing=blazerAndShirt`;
}

async function fbSet(col, id, data) {
  saveLocal();
  if (db) {
    try { await db.collection(col).doc(String(id)).set(data, { merge: true }); } catch (e) {}
  }
}

function syncFirebase() {
  if (!db) return;
  try {
    db.collection('config').doc('main').onSnapshot(doc => {
      if (doc.exists) { state.config = { ...DEFAULT_CONFIG, ...doc.data() }; saveLocal(); renderAll(); }
      else db.collection('config').doc('main').set(state.config).catch(() => {});
    });
    db.collection('offers').onSnapshot(snap => {
      if (!snap.empty) { state.offers = snap.docs.map(d => d.data()); saveLocal(); renderOffers(); startBuyerAutoTickers(); }
      else DEFAULT_OFFERS.forEach(o => db.collection('offers').doc(o.id).set(o).catch(() => {}));
    });
    db.collection('tutorials').onSnapshot(snap => { if (!snap.empty) { state.tutorials = snap.docs.map(d => d.data()); saveLocal(); renderTutorials(); } });
    db.collection('partners').onSnapshot(snap => { if (!snap.empty) { state.partners = snap.docs.map(d => d.data()); saveLocal(); } });
    db.collection('users').onSnapshot(snap => {
      if (!snap.empty) {
        state.users = snap.docs.map(d => d.data());
        saveLocal();
        const me = getCurrentUser();
        if (me && me.banned) { toast("আপনার অ্যাকাউন্ট ব্যান করা হয়েছে!", "error"); handleLogout(); }
        renderAll();
      }
    });
    db.collection('user_plans').onSnapshot(snap => { state.userPlans = snap.docs.map(d => d.data()); saveLocal(); renderHistory(); });
    db.collection('deposits').onSnapshot(snap => { state.deposits = snap.docs.map(d => d.data()); saveLocal(); renderWallet(); });
    db.collection('withdrawals').onSnapshot(snap => { state.withdrawals = snap.docs.map(d => d.data()); saveLocal(); renderWallet(); });
    db.collection('gift_codes').onSnapshot(snap => { state.giftCodes = snap.docs.map(d => d.data()); saveLocal(); });
  } catch (e) {}
}

function switchAuthTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', tab !== 'signup');
  document.getElementById('tabLoginBtn').classList.toggle('active', tab === 'login');
  document.getElementById('tabSignupBtn').classList.toggle('active', tab === 'signup');
}

function sendSignupCode() {
  const phone = document.getElementById('regPhone').value.trim();
  if (phone.length < 10) return toast("সঠিক ফোন নম্বর দিন!", "error");
  const code = String(Math.floor(100000 + Math.random() * 900000));
  state.generatedCode = code;
  document.getElementById('regCode').value = code;
  document.getElementById('sendCodeBtn').innerText = "Verified ✓";
  toast("ভেরিফিকেশন কোড বসে গেছে!", "success");
}

async function handleSignup() {
  const name = document.getElementById('regName').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const pass = document.getElementById('regPass').value.trim();
  const ref = document.getElementById('regRef').value.trim();
  const code = document.getElementById('regCode').value.trim();
  if (!name || phone.length < 10 || pass.length < 4) return toast("সব তথ্য সঠিকভাবে পূরণ করুন!", "error");
  if (!state.generatedCode || code !== state.generatedCode) return toast("আগে Send Code বাটনে ক্লিক করে কোড নিন!", "error");
  if (state.users.some(u => u.phone === phone)) return toast("এই নম্বর দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে!", "error");

  let uid;
  do { uid = String(Math.floor(10000 + Math.random() * 90000)); } while (state.users.some(u => u.id === uid));
  const bonus = Number(state.config.signupBonus || 0);
  const newUser = {
    id: uid, name, phone, password: pass, balance: bonus, avatarUrl: "",
    referredBy: (ref && state.users.some(u => u.id === ref)) ? ref : "",
    banned: false, createdAt: Date.now(), dailyLoginClaims: 0, lastDailyClaim: 0,
    totalAdded: 0, totalLoginEarned: bonus, totalRefEarned: 0, totalPlanEarned: 0,
    plansBoughtCount: 0, spinDate: "", spinsToday: 0
  };
  state.users.push(newUser);
  state.currentUserId = uid;
  localStorage.setItem('velora_uid', uid);
  fbSet('users', uid, newUser);
  toast(`স্বাগতম! আপনার আইডি: ${uid}`, "success");
  enterApp();
}

async function handleLogin() {
  const phone = document.getElementById('loginPhone').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  if (!phone || !pass) return toast("নম্বর ও পাসওয়ার্ড দিন!", "error");

  let user = state.users.find(u => u.phone === phone && u.password === pass);
  if (!user && db) {
    showLoader("যাচাই হচ্ছে...");
    try {
      const snap = await db.collection('users').where('phone', '==', phone).get();
      snap.forEach(d => {
        const u = d.data();
        const i = state.users.findIndex(x => x.id === u.id);
        if (i >= 0) state.users[i] = u; else state.users.push(u);
      });
      user = state.users.find(u => u.phone === phone && u.password === pass);
    } catch (e) {}
    hideLoader();
  }
  if (!user) return toast("নম্বর বা পাসওয়ার্ড ভুল!", "error");
  if (user.banned) return toast("আপনার অ্যাকাউন্ট ব্যান করা হয়েছে!", "error");
  state.currentUserId = user.id;
  localStorage.setItem('velora_uid', user.id);
  toast("লগইন সফল হয়েছে!", "success");
  enterApp();
}

function handleLogout() {
  state.currentUserId = null;
  localStorage.removeItem('velora_uid');
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  renderAuthExtras();
}

function enterApp() {
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  renderAll();
  checkEntryPopups();
  startBuyerAutoTickers();
}

function checkEntryPopups() {
  if (!state.lang) return;
  if (state.config.popupEnabled && !sessionStorage.getItem('velora_notice_seen')) {
    sessionStorage.setItem('velora_notice_seen', '1');
    document.getElementById('noticeTitle').innerText = state.config.popupTitle || "নোটিশ";
    document.getElementById('noticeMsg').innerText = state.config.popupMessage || "";
    const img = document.getElementById('noticeImg');
    if (state.config.popupImage) { img.src = state.config.popupImage; img.classList.remove('hidden'); }
    else img.classList.add('hidden');
    document.getElementById('noticeModal').classList.remove('hidden');
  }
}
function closeNoticeModal() { document.getElementById('noticeModal').classList.add('hidden'); }

function startBuyerAutoTickers() {
  state.buyerTimers.forEach(clearInterval);
  state.buyerTimers = [];
  state.offers.forEach(o => {
    let sec = Number(o.buyerIntervalSec || 15);
    if (o.buyerIntervalValue) {
      sec = o.buyerIntervalUnit === 'min' ? Number(o.buyerIntervalValue) * 60 : Number(o.buyerIntervalValue);
    }
    sec = Math.max(3, sec);
    state.buyerTimers.push(setInterval(() => {
      o.buyers = Number(o.buyers || 0) + 1;
      const el = document.getElementById(`buyer-cnt-${o.id}`);
      if (el) el.innerText = o.buyers;
      saveLocal();
    }, sec * 1000));
  });
}

async function buyOffer(offerId) {
  const user = getCurrentUser();
  const o = state.offers.find(x => x.id === offerId);
  if (!user || !o) return;
  const price = Number(o.newPrice);
  if (Number(user.balance) < price) {
    state.pendingOfferToBuy = o;
    toast("ব্যালেন্স কম! Deposit গেটওয়েতে নেওয়া হচ্ছে...", "error");
    openDepositGateway(price);
    return;
  }
  await executePlanPurchase(user, o);
  closeFullscreen();
  switchTab('history');
}

async function executePlanPurchase(user, o) {
  const price = Number(o.newPrice);
  user.balance = Number(user.balance) - price;
  user.plansBoughtCount = Number(user.plansBoughtCount || 0) + 1;
  const planId = 'pln_' + Date.now() + '_' + Math.floor(Math.random() * 999);
  const newPlan = {
    id: planId, userId: user.id, offerId: o.id, offerTitle: o.title, offerImage: o.image,
    price, dailyIncome: Number(o.dailyIncome), days: Number(o.days), totalReturn: Number(o.totalReturn),
    claimedDays: 0, totalClaimed: 0, canFirstClaim: true, nextClaimAt: Date.now(), createdAt: Date.now()
  };
  state.userPlans.unshift(newPlan);
  o.buyers = Number(o.buyers || 0) + 1;
  if (user.referredBy) {
    const refU = state.users.find(u => u.id === user.referredBy);
    if (refU) {
      const rVal = Number(state.config.referralValue || 0);
      const bonus = state.config.referralType === 'fixed' ? rVal : Math.round((price * rVal) / 100);
      refU.balance = Number(refU.balance) + bonus;
      refU.totalRefEarned = Number(refU.totalRefEarned || 0) + bonus;
      fbSet('users', refU.id, refU);
    }
  }
  fbSet('users', user.id, user);
  fbSet('user_plans', planId, newPlan);
  fbSet('offers', o.id, o);
  toast(`${o.title} সফলভাবে চালু হয়েছে!`, "success");
  renderAll();
}

async function claimPlanProfit(planId) {
  const user = getCurrentUser(), p = state.userPlans.find(x => x.id === planId);
  if (!user || !p) return;
  const now = Date.now();
  if (!(p.canFirstClaim || now >= Number(p.nextClaimAt))) return toast("এখনো ২৪ ঘণ্টা পূর্ণ হয়নি!", "error");
  if (Number(p.claimedDays) >= Number(p.days)) return toast("প্ল্যানের মেয়াদ শেষ!", "info");
  const amt = Number(p.dailyIncome);
  p.claimedDays = Number(p.claimedDays || 0) + 1;
  p.totalClaimed = Number(p.totalClaimed || 0) + amt;
  p.canFirstClaim = false;
  p.nextClaimAt = now + 86400000;
  user.balance = Number(user.balance) + amt;
  user.totalPlanEarned = Number(user.totalPlanEarned || 0) + amt;
  fbSet('user_plans', p.id, p);
  fbSet('users', user.id, user);
  toast(`৳${amt} আপনার ব্যালেন্সে যোগ হয়েছে!`, "success");
  renderAll();
}

async function claimDailyLogin() {
  const user = getCurrentUser(), c = state.config;
  if (Number(user.dailyLoginClaims || 0) >= Number(c.dailyLoginDays || 7)) return toast("ডেইলি বোনাসের দিন শেষ!", "info");
  const today = new Date().toISOString().slice(0, 10);
  const lastDay = user.lastDailyClaim ? new Date(user.lastDailyClaim).toISOString().slice(0, 10) : '';
  if (lastDay === today) return toast("আজকের ডেইলি বোনাস আগেই নিয়েছেন!", "error");
  const amt = Number(c.dailyLoginBonus || 10);
  user.balance = Number(user.balance) + amt;
  user.totalLoginEarned = Number(user.totalLoginEarned || 0) + amt;
  user.dailyLoginClaims = Number(user.dailyLoginClaims || 0) + 1;
  user.lastDailyClaim = Date.now();
  fbSet('users', user.id, user);
  toast(`ডেইলি বোনাস ৳${amt} যোগ হয়েছে!`, "success");
  renderAll();
}

async function redeemGiftCode() {
  const user = getCurrentUser();
  const codeStr = document.getElementById('giftCodeInput').value.trim();
  if (!codeStr) return toast("গিফট কোড লিখুন!", "error");
  const g = state.giftCodes.find(x => x.code.toLowerCase() === codeStr.toLowerCase());
  if (!g) return toast("সঠিক গিফট কোড নয়!", "error");
  if (g.expiresAt && Date.now() > g.expiresAt) return toast("এই কোডের মেয়াদ শেষ!", "error");
  const used = g.usedBy || [];
  if (used.includes(user.id)) return toast("আপনি আগেই এই কোড ব্যবহার করেছেন!", "error");
  if (used.length >= Number(g.maxUsers || 1)) return toast("এই কোডের লিমিট শেষ!", "error");
  used.push(user.id);
  g.usedBy = used;
  user.balance = Number(user.balance) + Number(g.amount);
  fbSet('gift_codes', g.code, g);
  fbSet('users', user.id, user);
  document.getElementById('giftCodeInput').value = '';
  toast(`গিফট কোড থেকে ৳${g.amount} পেয়েছেন!`, "success");
  renderAll();
}

function startSpin() {
  if (state.isSpinning) return;
  const user = getCurrentUser(), today = new Date().toISOString().slice(0, 10);
  const used = user.spinDate === today ? Number(user.spinsToday || 0) : 0;
  if (used >= Number(state.config.spinDailyLimit || 3)) return toast("আজকের স্পিন লিমিট শেষ!", "error");
  const prizes = state.config.spinPrizes || DEFAULT_CONFIG.spinPrizes;
  const totalW = prizes.reduce((a, b) => a + Number(b.weight || 1), 0);
  let rnd = Math.random() * totalW, winIdx = 0;
  for (let i = 0; i < prizes.length; i++) {
    rnd -= Number(prizes[i].weight || 1);
    if (rnd <= 0) { winIdx = i; break; }
  }
  state.isSpinning = true;
  const sliceDeg = 360 / prizes.length;
  const targetAngle = 360 - (winIdx * sliceDeg + sliceDeg / 2);
  state.wheelRotation += 1800 + targetAngle - (state.wheelRotation % 360);
  document.getElementById('wheelWrap').style.transform = `rotate(${state.wheelRotation}deg)`;
  setTimeout(() => {
    state.isSpinning = false;
    const amt = Number(prizes[winIdx].amount || 0);
    user.spinDate = today;
    user.spinsToday = used + 1;
    user.balance = Number(user.balance) + amt;
    fbSet('users', user.id, user);
    toast(amt > 0 ? `অভিনন্দন! স্পিনে জিতেছেন ৳${amt}!` : `এবার ৳0 পেলেন।`, amt > 0 ? "success" : "info");
    renderAll();
  }, 4250);
}

function isWithinTimeWindow(s, e) {
  const now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
  const [sh, sm] = (s || "00:00").split(':').map(Number);
  const [eh, em] = (e || "23:59").split(':').map(Number);
  return cur >= (sh * 60 + sm) && cur <= (eh * 60 + em);
}

async function submitDeposit() {
  const user = getCurrentUser(), c = state.config;
  const methods = c.depositMethods || [];
  const method = methods[state.selectedDepMethodIdx] || methods[0];
  if (!method) return toast("পেমেন্ট মেথড পাওয়া যায়নি!", "error");
  if (!isWithinTimeWindow(c.depositStartTime, c.depositEndTime)) return toast(`সময়সীমা: ${c.depositStartTime} - ${c.depositEndTime}`, "error");
  const amount = Number(document.getElementById('depAmt').value);
  const txId = document.getElementById('depTxId').value.trim();
  if (!amount || amount < Number(c.depositMin) || amount > Number(c.depositMax)) return toast(`পরিমাণ ৳${c.depositMin} - ৳${c.depositMax} এর মধ্যে হতে হবে!`, "error");
  if (!txId || txId.length < 4) return toast("সঠিক Transaction ID দিন!", "error");
  const today = new Date().toISOString().slice(0, 10);
  if (state.deposits.filter(d => d.userId === user.id && new Date(d.createdAt).toISOString().slice(0, 10) === today).length >= Number(c.depositDailyLimit || 5)) {
    return toast("আজকের Deposit লিমিট শেষ!", "error");
  }
  const depId = 'dep_' + Date.now();
  const depObj = {
    id: depId, userId: user.id, userName: user.name, userPhone: user.phone,
    method: method.name, number: method.number || '', amount, txId,
    status: c.autoDeposit ? 'approved' : 'pending',
    pendingOfferId: state.pendingOfferToBuy ? state.pendingOfferToBuy.id : null,
    createdAt: Date.now()
  };
  if (c.autoDeposit) {
    showLoader("গেটওয়ে ভেরিফাই হচ্ছে...");
    setTimeout(async () => {
      user.balance = Number(user.balance) + amount;
      user.totalAdded = Number(user.totalAdded || 0) + amount;
      state.deposits.unshift(depObj);
      fbSet('deposits', depId, depObj);
      fbSet('users', user.id, user);
      hideLoader();
      if (state.pendingOfferToBuy && Number(user.balance) >= Number(state.pendingOfferToBuy.newPrice)) {
        const o = state.pendingOfferToBuy;
        state.pendingOfferToBuy = null;
        await executePlanPurchase(user, o);
        closeFullscreen();
        switchTab('history');
      } else {
        toast(`৳${amount} Deposit সফল হয়েছে!`, "success");
        closeFullscreen();
        renderAll();
      }
    }, 1200);
  } else {
    state.deposits.unshift(depObj);
    fbSet('deposits', depId, depObj);
    state.pendingOfferToBuy = null;
    toast("Deposit রিকুয়েস্ট জমা হয়েছে!", "success");
    closeFullscreen();
    renderAll();
  }
}

async function submitWithdraw() {
  const user = getCurrentUser(), c = state.config;
  const methods = c.withdrawMethods || [];
  const method = methods[state.selectedWdMethodIdx] || methods[0];
  if (!method) return toast("মেথড নির্বাচন করুন!", "error");
  if (Number(user.plansBoughtCount || 0) < 1) return toast("Withdraw করতে অন্তত ১টি প্ল্যান কেনা থাকতে হবে!", "error");
  if (state.users.filter(u => u.referredBy === user.id).length < Number(c.withdrawReqRefs || 0)) return toast(`কমপক্ষে ${c.withdrawReqRefs}টি রেফার প্রয়োজন!`, "error");
  if (!isWithinTimeWindow(c.withdrawStartTime, c.withdrawEndTime)) return toast(`সময়সীমা: ${c.withdrawStartTime} - ${c.withdrawEndTime}`, "error");

  const amount = Number(document.getElementById('withAmt').value);
  const accountNumber = document.getElementById('withNum').value.trim();
  if (!amount || amount < Number(c.withdrawMin) || amount > Number(c.withdrawMax)) return toast(`পরিমাণ ৳${c.withdrawMin} - ৳${c.withdrawMax} এর মধ্যে হতে হবে!`, "error");
  if (Number(user.balance) < amount) return toast("অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই!", "error");
  if (accountNumber.length < 10) return toast("সঠিক অ্যাকাউন্ট নম্বর দিন!", "error");
  const today = new Date().toISOString().slice(0, 10);
  if (state.withdrawals.filter(w => w.userId === user.id && new Date(w.createdAt).toISOString().slice(0, 10) === today).length >= Number(c.withdrawDailyLimit || 2)) {
    return toast("আজকের Withdraw লিমিট শেষ!", "error");
  }
  user.balance = Number(user.balance) - amount;
  const wId = 'wd_' + Date.now();
  const wObj = {
    id: wId, userId: user.id, userName: user.name, userPhone: user.phone,
    method: method.name, accountNumber, amount, status: 'pending', createdAt: Date.now()
  };
  state.withdrawals.unshift(wObj);
  fbSet('users', user.id, user);
  fbSet('withdrawals', wId, wObj);
  toast("Withdraw রিকুয়েস্ট সফলভাবে জমা হয়েছে!", "success");
  closeFullscreen();
  renderAll();
}
