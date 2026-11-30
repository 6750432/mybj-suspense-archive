(() => {
  'use strict';

  const SWITCH = Date.parse('2026-12-01T10:00:00+08:00');
  const END = Date.parse('2026-12-03T09:00:00+08:00');
  const STAGE2 = Date.parse('2026-11-30T10:00:00+08:00');
  const STAGE4 = Date.parse('2026-12-02T10:00:00+08:00');
  const START = Date.parse('2026-11-29T10:00:00+08:00');
  const DEFAULT_START = '2026-12-01T09:59:56+08:00';
  const params = new URLSearchParams(location.search);
  const parsed = Date.parse(params.get('t') || DEFAULT_START);
  const fixedStart = Number.isFinite(parsed) ? parsed : Date.parse(DEFAULT_START);
  const perfStart = performance.now();

  const app = document.getElementById('app');
  const els = {
    clock: document.getElementById('clock'),
    name: document.getElementById('name'),
    hh: document.getElementById('hh'),
    mm: document.getElementById('mm'),
    ss: document.getElementById('ss'),
    fill: document.getElementById('fill'),
    pct: document.getElementById('pct'),
    popups: document.getElementById('popups'),
    replay: document.getElementById('replay')
  };

  const messages = [
    ['WARN', '演算进程重复，演算进程重复……'],
    ['SYS', '正在封锁所有数据接口'],
    ['ERR', '检测到未授权变量接入'],
    ['SYS', '正在建立「维度坐标」'],
    ['WARN', '路径收束即将完成'],
    ['ERR', '不确定性正在清除中']
  ];
  let popupCount = 0;
  let intervalId = null;

  const pad = n => String(n).padStart(2, '0');
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const now = () => fixedStart + (performance.now() - perfStart);

  function stageAt(t) {
    if (t < STAGE2) return 1;
    if (t < SWITCH) return 2;
    if (t < STAGE4) return 3;
    return 4;
  }

  function render() {
    const t = now();
    const stage = stageAt(t);
    const target = t < SWITCH ? SWITCH : END;
    const remaining = Math.max(0, Math.ceil((target - t) / 1000));
    const hh = Math.floor(remaining / 3600);
    const mm = Math.floor((remaining % 3600) / 60);
    const ss = remaining % 60;

    app.dataset.stage = String(stage);
    els.name.textContent = stage <= 2 ? 'ID' : 'EGO';
    els.hh.textContent = pad(hh);
    els.mm.textContent = pad(mm);
    els.ss.textContent = pad(ss);

    const started = t >= START;
    const progress = !started ? 0 : t < SWITCH
      ? clamp((t - START) / (SWITCH - START), 0, 1)
      : clamp((t - SWITCH) / (END - SWITCH), 0, 1);
    els.fill.style.width = (progress * 100).toFixed(1) + '%';
    els.pct.textContent = Math.floor(progress * 100) + '%';

    const bj = new Date(t + 8 * 3600 * 1000);
    els.clock.textContent = `${bj.getUTCFullYear()}-${pad(bj.getUTCMonth() + 1)}-${pad(bj.getUTCDate())} ${pad(bj.getUTCHours())}:${pad(bj.getUTCMinutes())}:${pad(bj.getUTCSeconds())}`;

    if (t >= END) {
      els.hh.textContent = '00';
      els.mm.textContent = '00';
      els.ss.textContent = '00';
      if (intervalId) clearInterval(intervalId);
      return;
    }
  }

  function spawnPopup(event) {
    if (event.target.closest('#replay')) return;
    if (popupCount >= 9) {
      const first = els.popups.querySelector('.popup');
      if (first) first.remove();
      popupCount = Math.max(0, popupCount - 1);
    }
    const [tag, text] = messages[Math.floor(Math.random() * messages.length)];
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.innerHTML = `<button class="close" type="button" aria-label="close">×</button><span class="tag">${tag} // ERROR</span><span class="msg">${text}</span>`;
    const x = Math.floor(Math.random() * Math.max(1, window.innerWidth - 340));
    const y = Math.floor(Math.random() * Math.max(1, window.innerHeight - 130));
    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    popup.style.setProperty('--accent', stageAt(now()) <= 2 ? '#ff4f6a' : '#7ff0f2');
    els.popups.appendChild(popup);
    popupCount += 1;
    // No close handler: clicks on the X bubble to #app and spawn another popup.
    setTimeout(() => {
      if (popup.isConnected) { popup.remove(); popupCount = Math.max(0, popupCount - 1); }
    }, 6000);
  }

  els.replay.addEventListener('click', event => {
    event.stopPropagation();
    location.href = '?t=' + encodeURIComponent(DEFAULT_START);
  });
  app.addEventListener('click', spawnPopup);
  intervalId = setInterval(render, 250);
  render();
})();
