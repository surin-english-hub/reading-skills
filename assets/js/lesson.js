/* Reusable lesson pieces: pronunciation, word bank, flashcards, listen-while-reading, self-check activities.
   Self-practice only: nothing is recorded or sent. Progress stays on the student's own phone. */
(function () {
  const $ = id => document.getElementById(id);
  const canSpeak = !!(window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined');
  const voice = () => (speechSynthesis.getVoices() || []).find(v => /en[-_](US|GB)/i.test(v.lang)) || null;
  const utter = (t, rate) => { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate; const v = voice(); if (v) u.voice = v; return u; };
  let stopReading = () => {};
  const sayWord = w => { if (!canSpeak) return; stopReading(); speechSynthesis.cancel(); speechSynthesis.speak(utter(w, 0.8)); };
  const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';

  // words: [word, part of speech, IPA, Thai-script guide, meaning, example]
  function wordBank(el, words) {
    el.innerHTML = words.map(([e, pos, ipa, rd, t], i) => `<div>
      ${canSpeak ? `<button type="button" class="say-btn" data-say="${i}" aria-label="Listen: ${e}">${SPK}</button>` : '<span></span>'}
      <div><b>${e}</b> <span class="pos">(${pos})</span><div class="ipa">${ipa}</div><span class="th">อ่านว่า ${rd}</span></div>
      <span class="mean">${t}</span></div>`).join('');
    el.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) sayWord(words[+b.dataset.say][0]); });
  }

  function flashcards(box, words, key) {
    const n = words.length;
    box.insertAdjacentHTML('beforeend', `<div class="fcmeta"><span data-pos></span><span data-known></span></div>
      <button type="button" class="fc front" data-card aria-live="polite"></button>
      <div class="fcbar"><button type="button" data-a="prev">◀ Back</button>${canSpeak ? '<button type="button" data-a="say">🔊 Listen</button>' : ''}<button type="button" data-a="next">Next ▶</button></div>
      <div class="fcbar" style="margin-top:8px"><button type="button" class="again" data-a="again">↻ Again</button><button type="button" class="know" data-a="know">✓ I know it</button></div>
      <div class="dots" aria-hidden="true"></div>`);
    const q = s => box.querySelector(s), card = q('[data-card]');
    let known = SiteStore.get(key, []), pos = 0, back = false;
    if (!Array.isArray(known)) known = [];
    const draw = () => {
      const [e, p, ipa, rd, t, ex] = words[pos];
      card.className = 'fc pop ' + (back ? 'back' : 'front');
      card.innerHTML = back
        ? `<div class="m">${t}</div><div style="margin-top:4px;color:var(--muted)">${e} (${p})</div><div class="ex">${ex}</div>`
        : `<div class="w">${e}</div><div class="ipa">${ipa}</div><span class="th">อ่านว่า ${rd}</span><div class="hint">Tap to see the meaning · แตะเพื่อดูความหมาย</div>`;
      q('[data-pos]').textContent = `Card ${pos + 1} / ${n}`;
      q('[data-known]').textContent = `✓ I know: ${known.length} / ${n}`;
      q('.dots').innerHTML = words.map((_, i) => `<span class="${known.includes(i) ? 'k' : ''} ${i === pos ? 'cur' : ''}"></span>`).join('');
    };
    const go = d => { pos = (pos + d + n) % n; back = false; draw(); };
    const mark = ok => { known = known.filter(i => i !== pos); if (ok) known.push(pos); SiteStore.set(key, known); go(1); };
    card.addEventListener('click', () => { back = !back; draw(); });
    box.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      ({ prev: () => go(-1), next: () => go(1), say: () => sayWord(words[pos][0]), again: () => mark(false), know: () => mark(true) })[a.dataset.a]();
    });
    draw();
  }

  // Narrated MP3 player. data-times = start second of each h3, h4 and p, in order, so the text lights up with the voice.
  function player(el, art, parts) {
    const times = (el.dataset.times || '').split(',').filter(Boolean).map(Number), sync = times.length === parts.length;
    el.innerHTML = `<audio preload="metadata"></audio><button class="main" type="button" data-p>▶ Listen</button>
      <input type="range" data-k min="0" max="100" step="0.1" value="0" aria-label="Audio position"><span class="tnum" data-t>0:00</span>
      <button type="button" data-b aria-label="Back 10 seconds">↺ 10 s</button>
      <span class="speeds" role="group" aria-label="Speed"><button type="button" data-rate="0.75" aria-pressed="false">0.75×</button><button type="button" data-rate="1" aria-pressed="true">1×</button></span>
      <span class="th" style="width:100%">ฟังและอ่านตามไปพร้อมกัน · กด 0.75× ถ้าอยากให้ช้าลง</span>`;
    const q = s => el.querySelector(s), a = q('audio'), p = q('[data-p]'), k = q('[data-k]');
    const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : '0:00';
    const show = () => {
      k.value = a.currentTime; q('[data-t]').textContent = `${fmt(a.currentTime)} / ${fmt(a.duration)}`;
      if (!sync) return;
      const idx = times.filter(t => t <= a.currentTime).length - 1, lit = !a.paused || a.currentTime > 0;
      parts.forEach((x, i) => x.classList.toggle('on', lit && i === idx)); art.classList.toggle('speaking', lit);
    };
    const btn = () => { p.textContent = !a.paused ? '❚❚ Pause' : a.currentTime > 0 && !a.ended ? '▶ Resume' : '▶ Listen'; };
    a.addEventListener('loadedmetadata', () => { k.max = a.duration; show(); });
    a.addEventListener('timeupdate', show); a.addEventListener('play', btn); a.addEventListener('pause', btn);
    a.addEventListener('ended', () => { a.currentTime = 0; btn(); show(); });
    a.addEventListener('error', () => { delete el.dataset.audio; parts.forEach(x => x.classList.remove('on')); listen(el); }); // file missing: use the phone's voice
    p.addEventListener('click', () => {
      if (!a.paused) return a.pause();
      stopReading(); stopReading = () => a.pause(); if (canSpeak) speechSynthesis.cancel(); a.play().catch(() => {});
    });
    k.addEventListener('input', () => { a.currentTime = +k.value; show(); });
    q('[data-b]').addEventListener('click', () => { a.currentTime = Math.max(0, a.currentTime - 10); show(); });
    el.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => { a.playbackRate = +b.dataset.rate; el.querySelectorAll('[data-rate]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    window.addEventListener('pagehide', () => a.pause());
    a.src = el.dataset.audio;
  }

  // <div class="listen" data-listen="textId" data-audio="../assets/audio/x.mp3" data-times="0,3.5,…"></div>
  // With data-audio: narrated file. Without it, or if the file fails: the phone's own English voice.
  function listen(el) {
    const art = $(el.dataset.listen), parts = [...art.querySelectorAll('h3,h4,p')];
    const note = t => `<span class="th" style="width:100%">${t}</span>`;
    if (el.dataset.audio) return player(el, art, parts);
    if (!canSpeak) { el.innerHTML = note('เบราว์เซอร์นี้ฟังเสียงไม่ได้ ลองเปิดด้วย Chrome หรือ Safari'); return; }
    el.innerHTML = `<button class="main" type="button" data-p>▶ Listen</button><button type="button" data-s>■ Stop</button><button type="button" data-r aria-pressed="false">Slow</button>${note('เสียงจากโทรศัพท์ของคุณ · กด Slow ถ้าอยากให้ช้าลง')}`;
    const p = el.querySelector('[data-p]'), r = el.querySelector('[data-r]');
    let i = 0, on = false, run = 0, rate = .9;
    const clear = () => parts.forEach(x => x.classList.remove('on'));
    const text = x => { const c = x.cloneNode(true); c.querySelectorAll('[data-nosay]').forEach(t => t.remove()); c.querySelectorAll('[lang="th"]').forEach(t => t.replaceWith(t.dataset.say || '')); return c.textContent.replace(/\(\s*\)/g, ''); };
    const pause = () => { on = false; run++; speechSynthesis.cancel(); p.textContent = i ? '▶ Resume' : '▶ Listen'; };
    const stop = () => { i = 0; pause(); clear(); art.classList.remove('speaking'); };
    const speak = () => {
      if (i >= parts.length) return stop();
      const me = run; clear(); parts[i].classList.add('on');
      const u = utter(text(parts[i]), rate); u.onend = () => { if (on && me === run) { i++; speak(); } };
      speechSynthesis.speak(u);
    };
    p.addEventListener('click', () => {
      if (on) return pause();
      stopReading(); stopReading = () => { if (on) pause(); };
      on = true; run++; speechSynthesis.cancel(); art.classList.add('speaking'); p.textContent = '❚❚ Pause'; speak();
    });
    el.querySelector('[data-s]').addEventListener('click', stop);
    r.addEventListener('click', () => { const slow = rate === .9; rate = slow ? .7 : .9; r.setAttribute('aria-pressed', String(slow)); r.classList.toggle('main', slow); if (on) { run++; speechSynthesis.cancel(); speak(); } });
    window.addEventListener('pagehide', () => speechSynthesis.cancel());
  }

  /* act: { id, title, th, who, opts?, items: [{ q, opts?, a, why, th, hint, hth, ev? }] }
     why = explanation after a right answer; hint = help after a wrong one; ev = id of the evidence sentence on this page */
  function activity(box, act, key) {
    let st = SiteStore.get(key, {}); if (!st || typeof st !== 'object') st = {};
    const N = act.items.length;
    box.innerHTML = `<div class="say"><span class="av" style="width:52px;height:52px">${Chars.avatar(act.who, 'talk')}</span><div><h3>${act.title}</h3><span class="th">${act.th}</span></div></div>
      <div class="prog"><span>⭐ <span data-stars>0</span> / ${N}</span><div class="track" aria-hidden="true"><div class="fill"></div></div></div>
      ${act.items.map((it, i) => `<div class="item" data-i="${i}"><div class="q"><span class="num">${i + 1}</span><span>${it.q}</span></div>
        <div class="opts ${it.opts ? 'col' : ''}" role="group" aria-label="Question ${i + 1}">${(it.opts || act.opts).map((o, k) => `<button type="button" data-k="${k}" aria-pressed="false">${o}</button>`).join('')}</div>
        <div class="fb" aria-live="polite"></div></div>`).join('')}
      <div class="done"><button class="btn ghost" type="button" data-reset>↻ Try again</button></div>`;
    // readings with class "numbered" show paragraph numbers, so feedback can name the paragraph
    const para = id => { const p = $(id) && $(id).closest('.numbered p'); return p ? [...p.closest('.numbered').querySelectorAll('p')].indexOf(p) + 1 : 0; };
    const light = id => { document.querySelectorAll('.ev.lit').forEach(x => x.classList.remove('lit')); const e = $(id); if (e) e.classList.add('lit'); };
    const show = (i, k) => {
      const it = act.items[i], row = box.querySelector(`.item[data-i="${i}"]`), ok = k === it.a;
      row.querySelectorAll('.opts button').forEach(b => { const me = +b.dataset.k === k; b.setAttribute('aria-pressed', String(me)); b.className = me ? (ok ? 'ok pop' : 'no pop') : ''; });
      const fb = row.querySelector('.fb'); fb.className = 'fb show ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? `<span class="v">✓ Yes!</span> ${it.why}<span class="th">${it.th}</span>` : `<span class="v">✗ Not this one.</span> ${it.hint}<span class="th">${it.hth}</span>`)
        + (it.ev ? `<a class="see" href="#${it.ev}" data-ev="${it.ev}">${para(it.ev) ? (ok ? 'See paragraph ' : 'Read paragraph ') + para(it.ev) + (ok ? '' : ' again') : ok ? 'See the sentence' : 'Read it again'} ↑</a>` : '');
      return ok;
    };
    const update = () => {
      const v = Object.values(st);
      box.querySelector('[data-stars]').textContent = v.filter(x => x.first).length;
      box.querySelector('.fill').style.width = v.length / N * 100 + '%';
      box.querySelector('.done').classList.toggle('show', v.length === N);
    };
    Object.entries(st).forEach(([i, v]) => { if (act.items[i] && v) show(+i, v.k); });
    box.onclick = e => {
      const s = e.target.closest('[data-ev]'); if (s) { light(s.dataset.ev); return; }
      const b = e.target.closest('.opts button');
      if (b) { const i = +b.closest('.item').dataset.i, k = +b.dataset.k, ok = show(i, k); st[i] = { first: st[i] ? st[i].first : ok, k }; SiteStore.set(key, st); update(); }
      if (e.target.closest('[data-reset]')) { SiteStore.set(key, {}); activity(box, act, key); box.scrollIntoView({ block: 'start' }); }
    };
    update();
  }

  // shared cartoon: Captain Boon, the buffalo pilot in Tew's book (original character)
  const buffalo = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-22 -18 C-58 -20 -66 -46 -50 -58 C-50 -42 -38 -34 -16 -34Z M22 -18 C58 -20 66 -46 50 -58 C50 -42 38 -34 16 -34Z" fill="#C9B79A"/>
    <path d="M-28 -8 C-48 -14 -52 0 -44 6 C-38 8 -30 4 -26 0Z M28 -8 C48 -14 52 0 44 6 C38 8 30 4 26 0Z" fill="#5B5F6E"/>
    <path d="M-28 -20 C-28 -40 28 -40 28 -20 C30 8 22 40 0 42 C-22 40 -30 8 -28 -20Z" fill="#6E7484"/>
    <ellipse cy="28" rx="20" ry="14" fill="#A9AEBB"/><circle cx="-7" cy="26" r="2.6" fill="#1F2A44"/><circle cx="7" cy="26" r="2.6" fill="#1F2A44"/><path d="M-8 34 Q0 39 8 34" stroke="#1F2A44" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M-25 -8 H-2 V0 Q-4 10 -13 10 Q-24 10 -25 -8Z M25 -8 H2 V0 Q4 10 13 10 Q24 10 25 -8Z" fill="#1F2A44"/><path d="M-20 -4 l6 0 M7 -4 l6 0" stroke="#fff" stroke-width="2" opacity=".7"/>
    <path d="M-27 -26 Q0 -52 27 -26 Q0 -34 -27 -26Z" fill="#1F2A44"/><path d="M-27 -26 Q0 -34 27 -26" stroke="#D99A3D" stroke-width="4" fill="none"/></g>`;

  window.Lesson = { $, wordBank, flashcards, listen, activity, sayWord, buffalo };
})();
