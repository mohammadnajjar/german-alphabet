// =====================================================================
// دروس A1-B1: عارض الدروس والملاحق والتمارين التفاعلية
// البيانات من lessons/part*.js (window.LESSONS / window.APPENDIX)
// =====================================================================
(function () {
  const GROUPS = [
    ['Verben 1', 'الأفعال 1: المضارع والأفعال الناقصة'],
    ['Sätze und Fragen', 'الجمل والأسئلة'],
    ['Nomen, Artikel und Pronomen', 'الأسماء والأدوات والضمائر'],
    ['Verben 2: Vergangenheit', 'الأفعال 2: الماضي'],
    ['Präpositionen', 'حروف الجر'],
    ['Adjektive', 'الصفات'],
    ['Sätze verbinden', 'ربط الجمل'],
    ['Wörter und Wortbildung', 'الكلمات وتكوينها']
  ];
  const LV_COLOR = { A1: '#F5C842', A2: '#FF9F43', B1: '#E056A0' };
  // Arabic "و" glued to a Latin word breaks shaping in RTL: add a space
  const fixWa = s => String(s == null ? '' : s).replace(/(^|[\s(،:])و(?=[A-Za-zÄÖÜäöüß\[])/g, '$1و ');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const deSpan = t => `<span class="de" lang="de" dir="ltr" tabindex="0" role="button" data-say="${t.replace(/\{\{|\}\}/g, '')}">${t.replace(/\{\{(.+?)\}\}/g, '<span class="g-end">$1</span>')}</span>`;
  // inline markup: [[de]] **b** {{end}} \n
  const md = s => esc(fixWa(s))
    .replace(/\[\[(.+?)\]\]/g, (_, t) => deSpan(t))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\{\{(.+?)\}\}/g, '<span class="g-end">$1</span>')
    .replace(/\n/g, '<br>');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let done = store.get('lessonsDone', {});
  let filter = store.get('lessonsFilter', 'all');
  let current = null; // {kind:'lesson'|'app', id}

  const L = () => (window.LESSONS || []).slice().sort((a, b) => a.n - b.n);
  const AP = () => window.APPENDIX || [];
  const DI = () => (window.DIAA || []).slice().sort((a, b) => a.n - b.n);
  const SRC = k => k === 'lesson' ? L() : k === 'diaa' ? DI() : AP();
  const fmtDur = s => s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
  const GRAMMAR_NAMES = { intro: 'التعارف', fragen: 'أهم الأسئلة', wortarten: 'أقسام الكلام', pronomen: 'الضمائر', konj: 'التصريف', kasus: 'الحالات والملكية', genus: 'الأجناس', plural: 'جمع -el', wb: 'القاموس', adj: 'الصفات', ws: 'مفردات', basics: 'أساسيات' };
  function relatedHtml(rel) {
    if (!rel || !rel.length) return '';
    const btns = rel.map(r => {
      const [k, id] = r.split(':');
      if (k === 'lesson') { const l = L().find(x => x.id === id); return l ? `<button class="g-btn" type="button" data-open="lesson:${id}">📗 ${l.n}. ${esc(fixWa(l.ar))}</button>` : ''; }
      if (k === 'grammar' && GRAMMAR_NAMES[id]) return `<button class="g-btn" type="button" data-goto="grammar:${id}">📘 القواعد: ${GRAMMAR_NAMES[id]}</button>`;
      if (k === 'app') { const a = AP().find(x => x.id === id); return a ? `<button class="g-btn" type="button" data-open="app:${id}">📎 ${esc(fixWa(a.ar))}</button>` : ''; }
      if (['letters', 'phonetics', 'vocab', 'dictionary'].includes(k)) return `<button class="g-btn" type="button" data-goto="${k}:">${{ letters: '🔤 الحروف', phonetics: '🎵 الأصوات', vocab: '📖 المفردات', dictionary: '📚 القاموس' }[k]}</button>`;
      return '';
    }).join('');
    return btns ? `<div class="section-title" style="margin-top:20px;">🔗 راجع نفس الموضوع في الموقع</div><div class="ls-rel">${btns}</div>` : '';
  }
  function videoHtml(it) {
    return `<div class="ls-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(it.vid)}?rel=0" title="${esc(it.ar)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <p style="text-align:center;margin:8px 0 16px;"><a class="g-btn primary" style="display:inline-flex;align-items:center;text-decoration:none;" href="https://www.youtube.com/watch?v=${encodeURIComponent(it.vid)}&list=PLb4LszRKRuSHBbEHGYi8GJHaBAxwYhSnc" target="_blank" rel="noopener">▶ افتح الدرس على يوتيوب${it.dur ? ' (' + fmtDur(it.dur) + ')' : ''}</a></p>`;
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(b => {
      if (b.h) return `<div class="section-title" style="margin-top:18px;">${md(b.h)}</div>`;
      if (b.p) return `<p class="ls-p">${md(b.p)}</p>`;
      if (b.note) return `<div class="g-note">${md(b.note)}</div>`;
      if (b.warn) return `<div class="g-note g-warn">⚠️ ${md(b.warn)}</div>`;
      if (b.ex) return `<div class="g-card ls-ex">${b.ex.map(([d, a]) => `<div class="ls-ex-row">${deSpan(esc(d))}<span class="g-ar">${md(a)}</span></div>`).join('')}</div>`;
      if (b.table) {
        const t = b.table;
        const search = t.search ? `<input class="g-input ls-tsearch" type="search" placeholder="ابحث في الجدول... (Suche)" aria-label="بحث في الجدول" style="margin-bottom:8px;direction:rtl;text-align:right;">` : '';
        return `${search}<div class="g-wrap"><table class="g-table"><thead><tr>${(t.head || []).map(h => `<th dir="auto">${md(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td dir="auto">${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      return '';
    }).join('');
  }

  function renderEx(list) {
    if (!list || !list.length) return '';
    return `<div class="section-title" style="margin-top:22px;">✍️ تمارين (${list.length})</div>
      <div class="g-score"><span>الصحيح: <b class="ls-score">0</b> / ${list.length}</span><button class="g-btn" type="button" data-ls="reset">↺ إعادة التمارين</button></div>
      ${list.map((x, i) => {
        const num = `<span class="ls-num">${i + 1}</span>`;
        if (x.type === 'choice') {
          return `<div class="g-ex-row ls-q" data-i="${i}">${num}<span class="w" dir="ltr" lang="de">${esc(x.q).replace(/___/g, '<span class="ls-gap">____</span>')}</span><span class="g-btns" style="flex-wrap:wrap;">${x.opts.map(o => `<button class="g-btn" type="button" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}</span><span class="fb"></span></div>`;
        }
        if (x.type === 'order') {
          return `<div class="g-ex-row ls-q" data-i="${i}">${num}<span class="w" style="width:100%;">رتّب الكلمات: <span class="g-ar">${md(x.ar || '')}</span></span>
            <span class="ls-chips" dir="ltr">${x.words.map(w => `<button class="g-btn ls-chip" type="button" data-chip="${esc(w)}">${esc(w)}</button>`).join('')}</span>
            <span class="ls-inrow"><input class="g-input" type="text" autocomplete="off" spellcheck="false" aria-label="الجملة"><button class="g-btn primary" type="button" data-ls="check">تحقق</button><button class="g-btn" type="button" data-ls="clear" aria-label="مسح">⌫</button></span><span class="fb"></span></div>`;
        }
        return `<div class="g-ex-row ls-q" data-i="${i}">${num}<span class="w" dir="ltr" lang="de">${esc(x.q).replace(/___/g, '<span class="ls-gap">____</span>')}</span>
          <span class="ls-inrow"><input class="g-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الإجابة"><button class="g-btn primary" type="button" data-ls="check">تحقق</button></span><span class="fb"></span></div>`;
      }).join('')}`;
  }

  const norm = s => String(s).toLowerCase().replace(/[.,!?;:"„“]/g, ' ').replace(/\s+/g, ' ').trim();

  function grade(row, ok, correct, why) {
    row.classList.remove('ok', 'bad');
    row.classList.add(ok ? 'ok' : 'bad');
    row.dataset.done = '1';
    row.querySelector('.fb').innerHTML = (ok ? '✓ صحيح' : `✗ الصحيح: <b dir="ltr">${esc(correct)}</b>`) + (why ? ` · ${md(why)}` : '');
    row.querySelectorAll('button[data-opt], input, .ls-chip, [data-ls="check"], [data-ls="clear"]').forEach(el => { el.disabled = true; });
    updateScore(row.closest('.ls-view'));
  }

  function updateScore(view) {
    if (!view) return;
    const rows = view.querySelectorAll('.ls-q'), ok = view.querySelectorAll('.ls-q.ok').length;
    const sc = view.querySelector('.ls-score'); if (sc) sc.textContent = ok;
    const answered = view.querySelectorAll('.ls-q[data-done="1"]').length;
    if (current && rows.length && answered === rows.length) {
      done[current.id] = Math.round(ok * 100 / rows.length);
      store.set('lessonsDone', done);
      const msg = view.querySelector('.ls-result');
      if (msg) msg.innerHTML = `🎯 نتيجتك: <b>${ok} / ${rows.length}</b> ${ok === rows.length ? '🎉 ممتاز!' : ok >= rows.length * 0.7 ? '👍 جيد جداً' : '📚 راجع الشرح وأعد المحاولة'}`;
    }
  }

  function exList() {
    if (!current) return [];
    return (SRC(current.kind).find(x => x.id === current.id) || {}).ex || [];
  }

  function openItem(kind, id) {
    const list = SRC(kind);
    const idx = list.findIndex(x => x.id === id);
    const it = list[idx];
    if (!it) return renderList();
    current = { kind, id };
    store.set('lessonsLast', current);
    const prev = list[idx - 1], next = list[idx + 1];
    const lv = kind === 'diaa' ? '<span class="ls-lv" style="--lv:#FF6B6B">🎬</span>' : it.level ? `<span class="ls-lv" style="--lv:${LV_COLOR[it.level] || 'var(--accent)'}">${it.level}</span>` : '<span class="ls-lv">📎</span>';
    const nav = `<div class="ls-nav">
        ${prev ? `<button class="g-btn" type="button" data-open="${kind}:${prev.id}">→ ${esc(fixWa(prev.ar))}</button>` : '<span></span>'}
        ${next ? `<button class="g-btn" type="button" data-open="${kind}:${next.id}">${esc(fixWa(next.ar))} ←</button>` : '<span></span>'}
      </div>`;
    document.getElementById('ls-root').innerHTML = `<div class="ls-view">
      <button class="g-btn" type="button" data-ls="back" style="margin-bottom:12px;">→ كل الدروس</button>
      <div class="ls-head">${lv}<div><div class="ls-de" dir="ltr">${kind === 'diaa' ? 'Deutsch mit Diaa ' + it.n + ': ' : it.n ? it.n + '. ' : ''}${esc(it.de)}</div><div class="ls-ar">${esc(fixWa(it.ar))}</div></div></div>
      ${kind === 'diaa' ? videoHtml(it) : ''}
      ${renderBlocks(it.blocks)}
      ${relatedHtml(it.related)}
      ${renderEx(it.ex)}
      <div class="ls-result g-note" aria-live="polite" style="text-align:center;">${it.ex && it.ex.length ? 'حلّ كل التمارين لتظهر نتيجتك.' : ''}</div>
      ${nav}
    </div>`;
    if (!it.ex || !it.ex.length) document.querySelector('#ls-root .ls-result').remove();
    document.getElementById('sec-lessons').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderList() {
    current = null;
    store.set('lessonsLast', null);
    const ls = L(), ap = AP(), di = DI();
    const q = (document.getElementById('ls-search') || {}).value || '';
    const match = it => !q || norm(it.de + ' ' + it.ar).includes(norm(q)) || String(it.n) === q.trim();
    const doneCount = ls.filter(x => done[x.id] != null).length;
    const chips = [['all', 'الكل'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['app', '📎 ملاحق'], ['diaa', '🎬 ضياء A1']].map(([k, t]) => `<button class="g-btn ls-filter${filter === k ? ' pick-ok' : ''}" type="button" data-filter="${k}">${t}</button>`).join('');
    let body = '';
    if ((filter === 'all' || filter === 'diaa') && di.length) {
      const items = di.filter(match);
      if (items.length) body += `<div class="section-title" style="margin-top:16px;">🎬 دقائق ألمانية مع ضياء عبد الله: مستوى A1 <span class="g-ar" style="font-size:0.8rem;">(${di.length} فيديو مع ملخص)</span></div>` +
        items.map(x => `<button class="ls-item" type="button" data-open="diaa:${x.id}"><span class="ls-n" style="color:#FF6B6B;">${x.n}</span><span class="ls-t"><span class="ls-ar">${esc(fixWa(x.ar))}</span><span class="ls-de" dir="ltr">${esc(x.de)}${x.dur ? ' · ' + fmtDur(x.dur) : ''}</span></span><span class="ls-done">${done[x.id] != null ? '✓ ' + done[x.id] + '%' : ''}</span></button>`).join('');
    }
    if (filter !== 'app' && filter !== 'diaa') {
      GROUPS.forEach(([g, gar]) => {
        const items = ls.filter(x => x.group === g && (filter === 'all' || x.level === filter) && match(x));
        if (!items.length) return;
        body += `<div class="section-title" style="margin-top:16px;">${gar} <span class="g-ar" dir="ltr" style="font-size:0.8rem;">${g}</span></div>` +
          items.map(x => `<button class="ls-item" type="button" data-open="lesson:${x.id}">
            <span class="ls-n">${x.n}</span>
            <span class="ls-t"><span class="ls-ar">${esc(fixWa(x.ar))}</span><span class="ls-de" dir="ltr">${esc(x.de)}</span></span>
            <span class="ls-lv" style="--lv:${LV_COLOR[x.level]}">${x.level}</span>
            <span class="ls-done" aria-label="${done[x.id] != null ? 'مكتمل' : 'غير مكتمل'}">${done[x.id] != null ? '✓ ' + done[x.id] + '%' : ''}</span>
          </button>`).join('');
      });
    }
    if (filter === 'all' || filter === 'app') {
      const items = ap.filter(match);
      if (items.length) body += `<div class="section-title" style="margin-top:16px;">📎 ملاحق ومراجع <span class="g-ar" dir="ltr" style="font-size:0.8rem;">Anhang</span></div>` +
        items.map(x => `<button class="ls-item" type="button" data-open="app:${x.id}"><span class="ls-n">📎</span><span class="ls-t"><span class="ls-ar">${esc(fixWa(x.ar))}</span><span class="ls-de" dir="ltr">${esc(x.de)}</span></span><span class="ls-done">${done[x.id] != null ? '✓ ' + done[x.id] + '%' : ''}</span></button>`).join('');
    }
    if (!body) body = `<div class="g-note">لا توجد نتائج. جرّب كلمة أخرى.</div>`;
    document.getElementById('ls-root').innerHTML = `
      <div class="g-note">📗 <b>دروس القواعد من A1 إلى B1</b>: ${ls.length} درساً مع شرح بالعربي وتمارين تفاعلية، و${ap.length} ملاحق مرجعية. أنجزت <b>${doneCount}</b> من ${ls.length}.
        <div class="ls-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${ls.length}" aria-valuenow="${doneCount}"><span style="width:${ls.length ? doneCount * 100 / ls.length : 0}%"></span></div></div>
      <div class="ls-tools"><div class="g-btns" style="direction:rtl;flex-wrap:wrap;">${chips}</div>
        <input class="g-input" id="ls-search" type="search" placeholder="ابحث عن درس: Perfekt، الجمع، 17 ..." aria-label="بحث عن درس" value="${esc(q)}" style="direction:rtl;text-align:right;"></div>
      <div id="ls-list">${body}</div>`;
  }

  function init() {
    const root = document.getElementById('sec-lessons');
    if (!root || root.dataset.ready) return;
    root.dataset.ready = '1';
    const last = store.get('lessonsLast', null);
    if (last && last.id) openItem(last.kind, last.id); else renderList();

    root.addEventListener('click', e => {
      const t = e.target;
      const gt = t.closest('[data-goto]');
      if (gt) {
        const [k, id] = gt.dataset.goto.split(':');
        const names = ['letters', 'phonetics', 'grammar', 'lessons', 'vocab', 'dictionary', 'quiz', 'saved'];
        if (typeof switchTab === 'function') switchTab(k, document.querySelectorAll('.tab')[names.indexOf(k)]);
        if (k === 'grammar' && id && window.switchGrammarSub) { if (window.initGrammar) initGrammar(); switchGrammarSub(id); }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const op = t.closest('[data-open]');
      if (op) { const [k, id] = op.dataset.open.split(':'); return openItem(k, id); }
      const f = t.closest('[data-filter]');
      if (f) { filter = f.dataset.filter; store.set('lessonsFilter', filter); return renderList(); }
      const act = t.closest('[data-ls]');
      if (act) {
        const a = act.dataset.ls;
        if (a === 'back') return renderList();
        if (a === 'reset') return openItem(current.kind, current.id);
        const row = act.closest('.ls-q'); if (!row) return;
        const x = exList()[+row.dataset.i]; const inp = row.querySelector('input');
        if (a === 'clear') { inp.value = ''; row.querySelectorAll('.ls-chip').forEach(c => c.disabled = false); return; }
        if (a === 'check') {
          if (!inp.value.trim()) { row.querySelector('.fb').textContent = 'اكتب إجابتك أولاً'; inp.focus(); return; }
          const answers = Array.isArray(x.a) ? x.a : [x.a];
          const ok = answers.some(v => norm(v) === norm(inp.value));
          return grade(row, ok, answers[0], x.why);
        }
        return;
      }
      const opt = t.closest('[data-opt]');
      if (opt && !opt.disabled) {
        const row = opt.closest('.ls-q'), x = exList()[+row.dataset.i];
        row.querySelectorAll('[data-opt]').forEach(b => { if (b.dataset.opt === x.a) b.classList.add('pick-ok'); else if (b === opt) b.classList.add('pick-bad'); });
        grade(row, opt.dataset.opt === x.a, x.a, x.why);
        if (typeof speak === 'function' && x.q.includes('___')) { const parts = String(x.a).split(' / '); let k = 0; speak(x.q.replace(/___/g, () => { const v = parts[k++] || ''; return v === '-' ? '' : v; }).replace(/\s+/g, ' ').replace(/\s+([.?!,])/g, '$1')); }
        return;
      }
      const chip = t.closest('.ls-chip');
      if (chip && !chip.disabled) { const inp = chip.closest('.ls-q').querySelector('input'); inp.value = (inp.value ? inp.value + ' ' : '') + chip.dataset.chip; chip.disabled = true; return; }
      const de = t.closest('[data-say]');
      if (de && typeof speak === 'function') speak(de.dataset.say);
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      if (e.target.matches('.ls-q input')) { e.preventDefault(); e.target.closest('.ls-q').querySelector('[data-ls="check"]').click(); return; }
      const de = e.target.closest && e.target.closest('[data-say]');
      if (de && typeof speak === 'function') speak(de.dataset.say);
    });
    root.addEventListener('input', e => {
      if (e.target.id === 'ls-search') { const pos = e.target.selectionStart; renderList(); const s = document.getElementById('ls-search'); s.focus(); try { s.setSelectionRange(pos, pos); } catch (er) {} return; }
      if (e.target.classList.contains('ls-tsearch')) {
        const q = norm(e.target.value), tb = e.target.nextElementSibling.querySelector('tbody');
        tb.querySelectorAll('tr').forEach(r => { r.style.display = !q || norm(r.textContent).includes(q) ? '' : 'none'; });
      }
    });
  }
  window.initLessons = init;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
