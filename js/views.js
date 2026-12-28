function refreshIcons() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function switchTab(tab) {
  ['home', 'history', 'earn', 'tutorial', 'wallet', 'me'].forEach(id => {
    document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== tab);
  });
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === tab));
  if (tab === 'earn') drawSpinWheel();
  if (tab === 'history') renderHistory();
  if (tab === 'wallet') renderWallet();
  if (tab === 'me') renderProfile();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderAuthExtras() {
  const c = state.config;
  document.getElementById('authAppName').innerText = c.appName || "VELORA 3D";
  const vid = document.getElementById('signupBgVideo');
  if (c.signupVideoUrl) { vid.src = c.signupVideoUrl; vid.classList.remove('hidden'); } else vid.classList.add('hidden');
  const logoBox = document.getElementById('authLogoBox');
  if (c.logoUrl) logoBox.innerHTML = `<img src="${c.logoUrl}" onerror="this.remove()" />`;
  document.getElementById('signupBonusText').innerText = `অ্যাকাউন্ট খুললেই পাবেন ৳${c.signupBonus || 0} বোনাস!`;
}

function renderAll() {
  renderAuthExtras();
  const user = getCurrentUser(), c = state.config;
  document.title = c.appName || "VELORA 3D";
  document.getElementById('headerAppName').innerText = c.appName || "VELORA 3D";
  const hLogo = document.getElementById('headerLogoBox');
  hLogo.innerHTML = c.logoUrl ? `<img src="${c.logoUrl}" />` : `<i data-lucide="gem" style="color:#fff;width:20px;height:20px;"></i>`;
  document.getElementById('quickSupportLink').href = c.supportUrl || '#';
  document.getElementById('quickGroupLink').href = c.groupUrl || '#';
  if (!user) return;
  document.getElementById('headerUserId').innerText = user.id;
  document.getElementById('headerBalance').innerText = `৳${Number(user.balance || 0).toFixed(2)}`;
  renderBanner(user);
  renderOffers();
  renderHistory();
  renderEarn();
  renderTutorials();
  renderWallet();
  renderProfile();
  applyTranslations();
  refreshIcons();
}

function renderBanner(user) {
  const box = document.getElementById('bannerContainer');
  const bUrl = (state.config.bannerUrl || '').trim();
  if (bUrl) {
    box.innerHTML = `<div class="banner-box"><img src="${bUrl}" loading="lazy" onerror="this.parentElement.style.display='none'" /></div>`;
  } else {
    box.innerHTML = `
      <div class="orange-fallback">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div style="font-size:13px;opacity:0.9;font-weight:600;">স্বাগতম, ${user.name}</div>
            <div style="font-size:28px;font-weight:800;margin-top:2px;">৳${Number(user.balance || 0).toFixed(2)}</div>
            <div style="font-size:12px;opacity:0.85;">ID: ${user.id}</div>
          </div>
          <span class="badge badge-blue">VIP WALLET</span>
        </div>
        <div class="orange-actions">
          <button class="orange-btn" onclick="openDepositGateway()"><i data-lucide="plus-circle" style="width:16px;height:16px;"></i> ${t('deposit')}</button>
          <button class="orange-btn" onclick="openWithdrawGateway()"><i data-lucide="arrow-up-right" style="width:16px;height:16px;"></i> ${t('withdraw')}</button>
        </div>
      </div>`;
  }
}

function renderOffers() {
  const list = document.getElementById('offersList');
  document.getElementById('offerCountBadge').innerText = `${state.offers.length} Plans`;
  list.innerHTML = state.offers.map(o => `
    <div class="offer-card-3d" onclick="openOfferDetails('${o.id}')">
      <div class="offer-media-full">
        <img src="${o.image || 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=700'}" loading="lazy" alt="${o.title}" />
        <span class="buyer-chip"><i data-lucide="users" style="width:12px;height:12px;"></i> <span id="buyer-cnt-${o.id}">${o.buyers || 0}</span></span>
      </div>
      <div class="offer-title-pro">${o.title}</div>
      <div class="offer-price-row">
        ${Number(o.oldPrice) > 0 ? `<del class="price-old-cut">৳${o.oldPrice}</del>` : ''}
        <span class="price-new-glow">৳${o.newPrice}</span>
      </div>
      <div class="offer-metrics-3d">
        <div class="metric-box"><div class="stat-lbl">${t('dailyIncome')}</div><div class="stat-val" style="color:#34d399;">৳${o.dailyIncome}</div></div>
        <div class="metric-box"><div class="stat-lbl">${t('duration')}</div><div class="stat-val">${o.days} ${t('days')}</div></div>
        <div class="metric-box"><div class="stat-lbl">${t('totalReturn')}</div><div class="stat-val" style="color:#38bdf8;">৳${o.totalReturn}</div></div>
      </div>
      <button class="btn-primary"><i data-lucide="zap" style="width:17px;height:17px;"></i> ${t('buyNow')} — ৳${o.newPrice}</button>
    </div>
  `).join('') || `<div class="card-3d" style="text-align:center;color:var(--muted);">কোনো অফার নেই।</div>`;
  refreshIcons();
}

function renderCertificateCard(certUrl) {
  if (!certUrl) return '';
  return `
    <div class="card-3d" style="margin-top:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-weight:800;font-size:14.5px;display:flex;align-items:center;gap:6px;">
          <i data-lucide="award" style="color:#fbbf24;width:18px;height:18px;"></i>
          ${t('companyCert')}
        </span>
        <span class="badge badge-blue" onclick="openZoomModal('${certUrl}')" style="cursor:pointer;">
          <i data-lucide="zoom-in" style="width:13px;height:13px;"></i> ${t('tapToZoom')}
        </span>
      </div>
      <div class="a4-cert-frame" onclick="openZoomModal('${certUrl}')">
        <img src="${certUrl}" alt="Company Certificate" loading="lazy" />
      </div>
    </div>
  `;
}

function openZoomModal(src) {
  if (!src) return;
  state.zoomScale = 1;
  const img = document.getElementById('zoomImgEl');
  img.src = src;
  img.style.transform = 'scale(1)';
  document.getElementById('zoomPctText').innerText = '100%';
  document.getElementById('zoomModal').classList.remove('hidden');
  refreshIcons();
}
function zoomImgAdjust(delta) {
  state.zoomScale = Math.min(4, Math.max(0.8, Number((state.zoomScale + delta).toFixed(2))));
  document.getElementById('zoomImgEl').style.transform = `scale(${state.zoomScale})`;
  document.getElementById('zoomPctText').innerText = `${Math.round(state.zoomScale * 100)}%`;
}
function zoomImgReset() {
  state.zoomScale = 1;
  document.getElementById('zoomImgEl').style.transform = 'scale(1)';
  document.getElementById('zoomPctText').innerText = '100%';
}
function closeZoomModal() { document.getElementById('zoomModal').classList.add('hidden'); }

function openFullscreen(title, html) {
  document.getElementById('fsTitle').innerText = title;
  document.getElementById('fsBody').innerHTML = html;
  document.getElementById('fullscreenView').classList.remove('hidden');
  refreshIcons();
}
function closeFullscreen() {
  document.getElementById('fullscreenView').classList.add('hidden');
  document.getElementById('fsBody').innerHTML = '';
}

function openOfferDetails(offerId) {
  const o = state.offers.find(x => x.id === offerId);
  if (!o) return;
  openFullscreen(o.title, `
    <div class="offer-media-full" style="margin-bottom:14px;">
      <img src="${o.image}" alt="${o.title}" />
      <span class="buyer-chip"><i data-lucide="users" style="width:12px;height:12px;"></i> ${o.buyers} ${t('buyers')}</span>
    </div>
    <div class="card-3d" style="margin-bottom:14px;">
      <h2 class="offer-title-pro" style="font-size:20px;">${o.title}</h2>
      <div class="offer-price-row">
        ${Number(o.oldPrice) > 0 ? `<del class="price-old-cut" style="font-size:16px;">৳${o.oldPrice}</del>` : ''}
        <span class="price-new-glow" style="font-size:26px;">৳${o.newPrice}</span>
      </div>
      <div class="offer-metrics-3d">
        <div class="metric-box"><div class="stat-lbl">${t('dailyIncome')}</div><div class="stat-val" style="color:#34d399;">৳${o.dailyIncome}</div></div>
        <div class="metric-box"><div class="stat-lbl">${t('duration')}</div><div class="stat-val">${o.days} ${t('days')}</div></div>
        <div class="metric-box"><div class="stat-lbl">${t('totalReturn')}</div><div class="stat-val" style="color:#38bdf8;">৳${o.totalReturn}</div></div>
      </div>
      <p style="font-size:14.5px;color:var(--muted);line-height:1.7;white-space:pre-line;">${o.description || ''}</p>
    </div>
    <button onclick="buyOffer('${o.id}')" class="btn-primary" style="padding:15px;font-size:16px;">
      <i data-lucide="shopping-bag"></i> ${t('buyNow')} (৳${o.newPrice})
    </button>
    ${renderCertificateCard(state.config.certificateUrl)}
  `);
}

function renderHistory() {
  const user = getCurrentUser(); if (!user) return;
  const myPlans = state.userPlans.filter(p => p.userId === user.id);
  document.getElementById('histTotalPlans').innerText = myPlans.length;
  document.getElementById('histInvested').innerText = `৳${myPlans.reduce((a, b) => a + Number(b.price), 0)}`;
  document.getElementById('histEarned').innerText = `৳${myPlans.reduce((a, b) => a + Number(b.totalClaimed || 0), 0)}`;
  const list = document.getElementById('myPlansList');
  if (!myPlans.length) {
    list.innerHTML = `<div class="card-3d" style="text-align:center;padding:30px;color:var(--muted);">এখনো কোনো প্ল্যান কেনা হয়নি।</div>`;
    return;
  }
  const now = Date.now();
  list.innerHTML = myPlans.map(p => {
    const remDays = Math.max(0, Number(p.days) - Number(p.claimedDays || 0));
    const ready = remDays > 0 && (p.canFirstClaim || now >= Number(p.nextClaimAt || 0));
    const hrsLeft = ready ? 0 : Math.ceil((Number(p.nextClaimAt) - now) / 3600000);
    return `
      <div class="card-3d" onclick="openPurchasedPlanFS('${p.id}')" style="cursor:pointer;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h4 style="font-size:16px;font-weight:800;">${p.offerTitle}</h4>
          <span class="badge ${remDays>0?'badge-blue':'badge-green'}">${remDays > 0 ? remDays + ' দিন বাকি' : 'Completed'}</span>
        </div>
        <div class="offer-metrics-3d">
          <div class="metric-box"><div class="stat-lbl">দাম</div><div class="stat-val">৳${p.price}</div></div>
          <div class="metric-box"><div class="stat-lbl">দৈনিক</div><div class="stat-val" style="color:#34d399;">৳${p.dailyIncome}</div></div>
          <div class="metric-box"><div class="stat-lbl">পেয়েছেন</div><div class="stat-val" style="color:#38bdf8;">৳${p.totalClaimed || 0}</div></div>
        </div>
        ${remDays > 0 ? (ready
          ? `<button onclick="event.stopPropagation();claimPlanProfit('${p.id}')" class="btn-success"><i data-lucide="gift"></i> Claim Profit (৳${p.dailyIncome})</button>`
          : `<button disabled class="btn-soft" style="width:100%;opacity:0.75;">পরবর্তী Claim: ${hrsLeft} ঘণ্টা পর</button>`) : ''}
      </div>`;
  }).join('');
  refreshIcons();
}

function openPurchasedPlanFS(planId) {
  const p = state.userPlans.find(x => x.id === planId); if (!p) return;
  const remDays = Math.max(0, Number(p.days) - Number(p.claimedDays || 0));
  openFullscreen(p.offerTitle, `
    ${p.offerImage ? `<div class="offer-media-full" style="margin-bottom:14px;"><img src="${p.offerImage}" /></div>` : ''}
    <div class="card-3d" style="display:flex;flex-direction:column;gap:12px;font-size:15px;">
      <h2 style="font-size:19px;font-weight:800;">${p.offerTitle}</h2>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">ক্রয় মূল্য:</span><strong>৳${p.price}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">দৈনিক আয়:</span><strong style="color:#34d399;">৳${p.dailyIncome}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">মোট Claim হয়েছে:</span><strong>${p.claimedDays || 0} / ${p.days} দিন</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">মোট প্রাপ্ত আয়:</span><strong style="color:#38bdf8;">৳${p.totalClaimed || 0}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--muted);">বাকি দিন:</span><strong>${remDays} দিন</strong></div>
    </div>`);
}

function renderEarn() {
  const user = getCurrentUser(); if (!user) return;
  const c = state.config;
  document.getElementById('dailyBonusDesc').innerText = `৳${c.dailyLoginBonus || 0} / দিন (সর্বোচ্চ ${c.dailyLoginDays || 0} দিন)`;
  const today = new Date().toISOString().slice(0, 10);
  const spinsUsed = user.spinDate === today ? Number(user.spinsToday || 0) : 0;
  document.getElementById('spinLeftBadge').innerText = `${Math.max(0, Number(c.spinDailyLimit || 3) - spinsUsed)} Left`;
  drawSpinWheel();
  renderSpinWinners();
}

function drawSpinWheel() {
  const canvas = document.getElementById('spinCanvas');
  const imgLayer = document.getElementById('wheelImgLayer');
  if (!canvas || !imgLayer) return;
  const ctx = canvas.getContext('2d');
  const prizes = state.config.spinPrizes || DEFAULT_CONFIG.spinPrizes;
  const arc = (2 * Math.PI) / prizes.length, r = canvas.width / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let imgsHtml = '';
  prizes.forEach((p, i) => {
    const start = i * arc - Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(r, r); ctx.arc(r, r, r, start, start + arc);
    ctx.fillStyle = p.color || '#2563eb'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();

    ctx.save(); ctx.translate(r, r); ctx.rotate(start + arc / 2); ctx.textAlign = 'right';
    ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(p.label, p.image ? r - 54 : r - 16, 5);
    ctx.restore();

    if (p.image) {
      const theta = i * arc + arc / 2;
      const x = 50 + 34 * Math.sin(theta);
      const y = 50 - 34 * Math.cos(theta);
      imgsHtml += `<img src="${p.image}" class="wheel-slice-img" style="left:${x}%;top:${y}%;" />`;
    }
  });
  imgLayer.innerHTML = imgsHtml;
}

function renderSpinWinners() {
  const sample = [
    { num: "01*********15", prize: "৳50", time: "2 min ago" },
    { num: "01*********89", prize: "৳25", time: "5 min ago" },
    { num: "01*********42", prize: "৳100", time: "9 min ago" },
    { num: "01*********07", prize: "৳10", time: "14 min ago" }
  ];
  document.getElementById('spinWinnersList').innerHTML = sample.map(s => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--card-soft);border-radius:12px;font-size:14px;">
      <span style="font-weight:700;">${s.num}</span>
      <span class="badge badge-green">Won ${s.prize}</span>
      <span style="font-size:12px;color:var(--muted);">${s.time}</span>
    </div>`).join('');
}

function renderTutorials() {
  document.getElementById('tutorialsList').innerHTML = state.tutorials.map(v => `
    <div class="card-3d" onclick="openTutorialFS('${v.id}')" style="cursor:pointer;display:flex;align-items:center;gap:14px;">
      <div style="width:72px;height:56px;border-radius:14px;background:linear-gradient(135deg,#2563eb,#0f172a);display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;"><i data-lucide="play" style="width:24px;height:24px;"></i></div>
      <div style="flex:1;"><h4 style="font-size:15px;font-weight:800;">${v.title}</h4><div style="font-size:12.5px;color:var(--muted);margin-top:3px;">ফুলস্ক্রিনে ভিডিও দেখুন • ${v.duration || 'HD'}</div></div>
    </div>`).join('') || `<div class="card-3d" style="color:var(--muted);text-align:center;">কোনো টিউটোরিয়াল ভিডিও নেই।</div>`;
  refreshIcons();
}

function openTutorialFS(id) {
  const v = state.tutorials.find(x => x.id === id); if (!v) return;
  openFullscreen(v.title, `<div style="background:#000;border-radius:18px;overflow:hidden;margin-bottom:14px;"><video src="${v.videoUrl}" controls autoplay playsinline style="width:100%;max-height:72vh;display:block;"></video></div><h3 style="font-size:17px;font-weight:800;">${v.title}</h3>`);
}

function renderWallet() {
  const user = getCurrentUser(); if (!user) return;
  const c = state.config;
  document.getElementById('referRateText').innerText = c.referralType === 'fixed' ? `প্রতি ইনভেস্টে ৳${c.referralValue} বোনাস` : `প্রতি ইনভেস্টে ${c.referralValue}% কমিশন`;
  document.getElementById('myRefLink').value = `${location.origin}${location.pathname}?ref=${user.id}`;
  const refs = state.users.filter(u => u.referredBy === user.id);
  document.getElementById('wTotalRef').innerText = refs.length;
  document.getElementById('wActiveRef').innerText = refs.filter(u => Number(u.plansBoughtCount || 0) > 0).length;
  document.getElementById('wRefEarned').innerText = `৳${user.totalRefEarned || 0}`;
  document.getElementById('meRefCount').innerText = refs.length;
  const myDeps = state.deposits.filter(d => d.userId === user.id).slice(0, 10);
  const myWiths = state.withdrawals.filter(w => w.userId === user.id).slice(0, 10);
  document.getElementById('walletDepHist').innerHTML = myDeps.length ? myDeps.map(renderTxItem).join('') : `<div style="font-size:13.5px;color:var(--muted);">কোনো হিস্ট্রি নেই।</div>`;
  document.getElementById('walletWithHist').innerHTML = myWiths.length ? myWiths.map(renderTxItem).join('') : `<div style="font-size:13.5px;color:var(--muted);">কোনো হিস্ট্রি নেই।</div>`;
}

function renderTxItem(item) {
  const stColor = item.status === 'approved' ? 'badge-green' : item.status === 'rejected' ? 'badge-red' : 'badge-orange';
  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-radius:12px;background:var(--card-soft);font-size:13.5px;"><div><div style="font-weight:700;">${item.method} — ৳${item.amount}</div><div style="font-size:11.5px;color:var(--muted);">${new Date(item.createdAt).toLocaleString()}</div></div><span class="badge ${stColor}">${item.status.toUpperCase()}</span></div>`;
}
function copyRefLink() { navigator.clipboard?.writeText(document.getElementById('myRefLink').value); toast("রেফার লিংক কপি হয়েছে!", "success"); }

function openDepositGateway(prefill = '') {
  const user = getCurrentUser(), c = state.config, methods = c.depositMethods || [];
  state.selectedDepMethodIdx = 0;
  const sel = methods[0] || { name: 'Gateway', number: '', logo: '' };
  openFullscreen("Deposit Gateway", `
    <div class="card-3d" style="background:linear-gradient(135deg,#1d4ed8,#0284c7);color:#fff;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:12.5px;opacity:0.9;">বর্তমান ব্যালেন্স</div>
        <div style="font-size:24px;font-weight:800;">৳${Number(user.balance).toFixed(2)}</div>
      </div>
      <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">SSL PAY</span>
    </div>
    ${c.depositNote ? `<div class="gw-note-box">${c.depositNote}</div>` : ''}
    <div class="card-3d">
      <div class="gw-method-grid" id="depMethodGrid">
        ${methods.map((m, i) => `
          <div class="gw-method-card ${i===0?'active':''}" onclick="selectDepositMethod(${i})">
            ${m.logo ? `<img src="${m.logo}" class="gw-method-logo" />` : `<div class="gw-method-logo" style="display:flex;align-items:center;justify-content:center;color:#0f172a;font-weight:800;">${m.name[0]||'$'}</div>`}
            <div style="font-weight:800;font-size:14px;">${m.name}</div>
          </div>`).join('')}
      </div>
      <div id="depNumberBox" style="display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:12px;background:rgba(56,189,248,0.08);border:1px dashed #38bdf8;margin-bottom:12px;">
        <div>
          <div style="font-size:11.5px;color:var(--muted);" id="depMethodLabel">${sel.name} Number</div>
          <div id="depMethodNum" style="font-size:17px;font-weight:800;color:#38bdf8;">${sel.number || ''}</div>
        </div>
        <button onclick="copyDepNum()" class="btn-soft">Copy</button>
      </div>
      <input id="depAmt" type="number" value="${prefill}" placeholder="টাকার পরিমাণ (৳)" style="margin-bottom:10px;" />
      <input id="depTxId" type="text" placeholder="Transaction ID" style="margin-bottom:14px;" />
      <button onclick="submitDeposit()" class="btn-success"><i data-lucide="shield-check"></i> Confirm Deposit</button>
    </div>
  `);
}

function selectDepositMethod(idx) {
  state.selectedDepMethodIdx = idx;
  const methods = state.config.depositMethods || [];
  const m = methods[idx];
  document.querySelectorAll('#depMethodGrid .gw-method-card').forEach((el, i) => el.classList.toggle('active', i === idx));
  if (m) {
    document.getElementById('depMethodLabel').innerText = `${m.name} Number`;
    document.getElementById('depMethodNum').innerText = m.number || '';
  }
}
function copyDepNum() { navigator.clipboard?.writeText(document.getElementById('depMethodNum').innerText); toast("নম্বর কপি হয়েছে!", "success"); }

function openWithdrawGateway() {
  const user = getCurrentUser(), c = state.config, methods = c.withdrawMethods || [];
  state.selectedWdMethodIdx = 0;
  openFullscreen("Withdraw Gateway", `
    <div class="card-3d" style="background:linear-gradient(135deg,#0f172a,#334155);color:#fff;margin-bottom:14px;">
      <div style="font-size:12.5px;color:#cbd5e1;">উত্তোলনযোগ্য ব্যালেন্স</div>
      <div style="font-size:26px;font-weight:800;">৳${Number(user.balance).toFixed(2)}</div>
    </div>
    ${c.withdrawNote ? `<div class="gw-note-box">${c.withdrawNote}</div>` : ''}
    <div class="card-3d">
      <div class="gw-method-grid" id="wdMethodGrid">
        ${methods.map((m, i) => `
          <div class="gw-method-card ${i===0?'active':''}" onclick="selectWithdrawMethod(${i})">
            ${m.logo ? `<img src="${m.logo}" class="gw-method-logo" />` : `<div class="gw-method-logo" style="display:flex;align-items:center;justify-content:center;color:#0f172a;font-weight:800;">${m.name[0]||'$'}</div>`}
            <div style="font-weight:800;font-size:14px;">${m.name}</div>
          </div>`).join('')}
      </div>
      <input id="withAmt" type="number" placeholder="টাকার পরিমাণ (৳)" style="margin-bottom:10px;" />
      <input id="withNum" type="tel" placeholder="আপনার অ্যাকাউন্ট নম্বর" style="margin-bottom:14px;" />
      <button onclick="submitWithdraw()" class="btn-primary"><i data-lucide="send"></i> Confirm Withdraw</button>
    </div>
  `);
}
function selectWithdrawMethod(idx) {
  state.selectedWdMethodIdx = idx;
  document.querySelectorAll('#wdMethodGrid .gw-method-card').forEach((el, i) => el.classList.toggle('active', i === idx));
}

function renderProfile() {
  const user = getCurrentUser(); if (!user) return;
  document.getElementById('profileAvatar').src = getProfileAvatarUrl(user);
  document.getElementById('profileName').innerText = user.name;
  document.getElementById('profileId').innerText = user.id;
  document.getElementById('profilePhone').innerText = user.phone;
  document.getElementById('profileBalance').innerText = `৳${Number(user.balance).toFixed(2)}`;
  document.getElementById('profileCertContainer').innerHTML = renderCertificateCard(state.config.certificateUrl);
}

function openDepositHistoryFS() {
  const list = state.deposits.filter(d => d.userId === getCurrentUser().id);
  openFullscreen(t('depositHist'), list.length ? list.map(d => `<div class="card-3d" style="margin-bottom:10px;">${renderTxItem(d)}<div style="font-size:12px;color:var(--muted);margin-top:6px;">TxID: ${d.txId}</div></div>`).join('') : `<div class="card-3d">কোনো হিস্ট্রি নেই।</div>`);
}
function openWithdrawHistoryFS() {
  const list = state.withdrawals.filter(w => w.userId === getCurrentUser().id);
  openFullscreen(t('withdrawHist'), list.length ? list.map(w => `<div class="card-3d" style="margin-bottom:10px;">${renderTxItem(w)}<div style="font-size:12px;color:var(--muted);margin-top:6px;">Number: ${w.accountNumber}</div></div>`).join('') : `<div class="card-3d">কোনো হিস্ট্রি নেই।</div>`);
}
function openReferralsFullscreen() {
  const refs = state.users.filter(u => u.referredBy === getCurrentUser().id);
  openFullscreen(t('myReferrals'), refs.length ? refs.map(r => `<div class="card-3d" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div><div style="font-weight:800;font-size:15px;">${r.name} <span class="badge badge-blue">ID: ${r.id}</span></div><div style="font-size:13px;color:var(--muted);margin-top:2px;">Plans: ${r.plansBoughtCount || 0}</div></div><div style="text-align:right;"><div style="font-size:12px;color:var(--muted);">Balance</div><div style="font-weight:800;color:#34d399;">৳${Number(r.balance || 0).toFixed(2)}</div></div></div>`).join('') : `<div class="card-3d" style="text-align:center;color:var(--muted);">আপনি এখনো কাউকে রেফার করেননি।</div>`);
}
function openPartnersFullscreen() {
  openFullscreen(t('ourPartners'), state.partners.length ? state.partners.map(p => `<div class="card-3d" style="margin-bottom:12px;display:flex;align-items:center;gap:14px;"><div class="quick-icon" style="background:linear-gradient(135deg,#4f46e5,#0ea5e9);width:48px;height:48px;"><i data-lucide="building-2"></i></div><div><h3 style="font-size:16px;font-weight:800;">${p.name}</h3><span class="badge badge-blue" style="margin:4px 0;">${p.category || 'Official Partner'}</span><p style="font-size:13.5px;color:var(--muted);">${p.description || ''}</p></div></div>`).join('') : `<div class="card-3d">কোনো পার্টনার যুক্ত করা হয়নি।</div>`);
}
function openDeveloperFullscreen() {
  openFullscreen("Developer", `<div class="card-3d" style="text-align:center;padding:28px 18px;"><div class="logo-3d" style="width:68px;height:68px;margin:0 auto 14px;border-radius:20px;"><i data-lucide="code-2" style="color:#fff;width:34px;height:34px;"></i></div><h2 style="font-size:20px;font-weight:800;margin-bottom:8px;">Pro Developer</h2><p style="font-size:15px;color:var(--muted);line-height:1.6;margin-bottom:20px;">যে কোন ধরনের app / website বানাতে চাইলে যোগাযোগ করুন</p><a href="https://t.me/pro_devlo" target="_blank" class="btn-primary" style="text-decoration:none;"><i data-lucide="send"></i> Telegram: @pro_devlo</a></div>`);
}
function openHamburgerMenu() {
  openFullscreen("মেনু (Menu)", `
    <div class="profile-row" onclick="window.open(state.config.supportUrl||'#','_blank')"><div class="profile-row-left"><div class="p-icon" style="background:rgba(37,99,235,0.14);color:#60a5fa;"><i data-lucide="headphones"></i></div><span>${t('support')}</span></div><i data-lucide="external-link" style="width:16px;"></i></div>
    <div class="profile-row" onclick="window.open(state.config.groupUrl||'#','_blank')"><div class="profile-row-left"><div class="p-icon" style="background:rgba(16,185,129,0.14);color:#34d399;"><i data-lucide="users"></i></div><span>${t('group')}</span></div><i data-lucide="external-link" style="width:16px;"></i></div>
    <div class="profile-row" onclick="openPartnersFullscreen()"><div class="profile-row-left"><div class="p-icon" style="background:rgba(139,92,246,0.14);color:#a78bfa;"><i data-lucide="building-2"></i></div><span>${t('ourPartners')}</span></div><i data-lucide="chevron-right" style="width:18px;"></i></div>
    <div class="profile-row" onclick="openDeveloperFullscreen()"><div class="profile-row-left"><div class="p-icon" style="background:rgba(255,255,255,0.08);color:var(--text);"><i data-lucide="code-2"></i></div><span>${t('developer')}</span></div><i data-lucide="chevron-right" style="width:18px;"></i></div>
    <div class="profile-row" onclick="toggleTheme();closeFullscreen();"><div class="profile-row-left"><div class="p-icon" style="background:rgba(245,158,11,0.14);color:#fbbf24;"><i data-lucide="moon"></i></div><span>${t('themeMode')}</span></div><span class="badge badge-orange">${state.theme}</span></div>
    <div class="profile-row" onclick="closeFullscreen();openLangModal();"><div class="profile-row-left"><div class="p-icon" style="background:rgba(14,165,233,0.14);color:#38bdf8;"><i data-lucide="languages"></i></div><span>${t('language')}</span></div><span class="badge badge-blue">${(state.lang||'bn').toUpperCase()}</span></div>
  `);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  const urlRef = new URLSearchParams(window.location.search).get('ref');
  if (urlRef) { document.getElementById('regRef').value = urlRef; switchAuthTab('signup'); }
  if (!state.lang) document.getElementById('langModal').classList.remove('hidden');
  else applyTranslations();

  if (getCurrentUser()) enterApp();
  else { document.getElementById('authScreen').classList.remove('hidden'); renderAuthExtras(); }

  syncFirebase();
  refreshIcons();
});
