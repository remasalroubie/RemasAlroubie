/* يبني الصفحات من data.js ويتحكم باللغة والتفاعل */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page, pid = document.body.dataset.id;
  let lang = document.documentElement.lang, stop = [];
  const _ = o => o[lang], has = o => o && o[lang];
  const proj = id => PROJECTS.find(p => p.id === id);
  const E = {
    mail: 'remasalroubiei@icloud.com', gh: 'https://github.com/remasalroubie', li: 'https://www.linkedin.com/in/remas-al-roubie', x: 'https://x.com/RemasAlroubie', form: 'https://formspree.io/f/mojrldzg'
  };
  const ext = h => /^http/.test(h) ? ' target="_blank" rel="noopener"' : /\.pdf$/.test(h) ? ' target="_blank"' : /^docs/.test(h) ? ' download' : '';
  const certImg = id => `images/certs/${id}.webp`;

  /* ---------- أجزاء مشتركة ---------- */
  const nav = () => {
    const L = [['index', 'index.html', t('القصة', 'Story')], ['work', 'mywork.html', t('أعمالي', 'Work')], ['skills', 'skills.html', t('المهارات', 'Skills')], ['certs', 'certificates.html', t('الشهادات', 'Certificates')], ['cv', 'cv.html', t('السيرة', 'CV')]];
    const on = page === 'project' ? 'work' : page;
    return `<a class="me" href="index.html"><span></span>${_(t('ريماس الربيعي', 'Remas Alroubie'))}</a>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="links">${_(t('القائمة', 'Menu'))}</button>
    <nav id="links">${L.map(l => `<a href="${l[1]}"${l[0] === on ? ' aria-current="page"' : ''}>${_(l[2])}</a>`).join('')}<a href="${page === 'index' ? '' : 'index.html'}#contact">${_(t('تواصل', 'Contact'))}</a><button id="lang" lang="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'English' : 'العربية'}</button></nav>`;
  };
  const card = (p, cls = '') => `<a class="work ${cls}" data-id="${p.id}" data-kind="${p.kind}" href="${p.id}.html"><figure style="background:${p.bg}"><img src="${p.img}" alt="" loading="lazy"></figure><small>${_(p.type)} · ${_(t(p.kind === 'solo' ? 'فردي' : 'جماعي', p.kind === 'solo' ? 'Individual' : 'Team'))} · ${p.year}</small><h3>${_(p.title)}</h3><p>${_(p.short)}</p></a>`;
  /* مسرح القصة: النقاط ثابتة والنص يتحرك فوقها */
  const stage = (label, steps, to, skip, first = '') => `<section class="story" id="story" aria-label="${label}"><div class="stage"><canvas aria-hidden="true"></canvas><div class="dots" role="navigation" aria-label="${_(t('محطات القصة', 'Story stops'))}">${[...(first ? [t('البداية', 'Start')] : []), ...steps.map(s => s.title)].map((x, i) => `<a href="#s${first ? i : i + 1}" aria-label="${_(x)}"></a>`).join('')}</div></div><div class="steps">${first}${steps.map((s, i) => `<div class="step" id="s${i + 1}"><div>${s.when ? `<p class="when">${_(s.when)}</p>` : ''}<h2>${_(s.title)}</h2><p>${_(s.d)}</p>${s.src ? `<p class="src">${_(s.src)}</p>` : ''}${s.href ? `<a class="go" href="${s.href.replace('index.html', '')}">${_(s.go)}</a>` : ''}</div></div>`).join('')}</div><a class="jump btn main" id="jump" href="#${to}">${skip}</a></section>`;
  const files = l => `<div class="files">${l.map(f => `<a href="${f[0]}"${ext(f[0])}><span>${_(f[1])}</span><small>${f[2]}</small></a>`).join('')}</div>`;

  /* ---------- الصفحات ---------- */
  const PAGES = {
    index: () => `
    ${stage(_(t('رحلتي', 'My journey')), STORY, 'works', _(t('تخطَّ إلى أعمالي', 'Skip to my work')), `<div class="step" id="s0"><div><h1>${_(t('ريماس الربيعي', 'Remas Alroubie'))}</h1><p>${_(t('أحوّل البيانات الخام إلى رؤى واضحة.', 'I turn raw data into clear insights.'))}</p><p>${_(t('طالبة علم بيانات في جامعة أم القرى، شغوفة بتعلم الآلة وتحليل البيانات وبناء أدوات تحل مشكلات حقيقية.', 'Data Science student at Umm Al-Qura University, passionate about machine learning, analytics, and building tools that solve real problems.'))}</p><div class="row"><a class="btn main" href="#s1">${_(t('ابدأ الرحلة', 'Start the journey'))}</a><a class="btn" href="mywork.html">${_(t('أعمالي', 'My work'))}</a></div></div></div>`)}
    <section class="band cream"><div class="in game" id="game"></div></section>
    <section class="band" id="works"><div class="in"><div class="top"><h2>${_(t('أعمال مختارة', 'Selected work'))}</h2><a class="go" href="mywork.html">${_(t('كل المشاريع', 'All projects'))} (${PROJECTS.length})</a></div><div class="works">${['waste', 'consulting', 'tourism', 'laqeetah'].map(i => card(proj(i))).join('')}</div></div></section>
    <section class="band contact" id="contact"><div class="in"><div><h2>${_(t('لديك بيانات تنتظر من يفهمها؟', 'Have data waiting to be understood?'))}</h2><p class="lead">${_(t('سواء كان لديك فكرة مشروع أو سؤال أو تريد فقط التحدث، يسعدني سماعك.', 'Whether you have a project idea, a question, or just want to say hi, I’d love to hear from you.'))}</p>
      <div class="ways"><a href="mailto:${E.mail}">${_(t('البريد الإلكتروني', 'Email'))}<bdi>${E.mail}</bdi></a><a href="${E.li}"${ext(E.li)}>LinkedIn<bdi>remas-al-roubie</bdi></a><a href="${E.gh}"${ext(E.gh)}>GitHub<bdi>remasalroubie</bdi></a><a href="${E.x}"${ext(E.x)}>X<bdi>@RemasAlroubie</bdi></a></div></div>
      <form id="form"><label>${_(t('الاسم', 'Name'))}<input id="fname" name="name" autocomplete="name" required></label><label>${_(t('البريد الإلكتروني', 'Email'))}<input id="femail" name="email" type="email" autocomplete="email" dir="ltr" required></label><label>${_(t('الرسالة', 'Message'))}<textarea id="fmsg" name="message" required></textarea></label><div><button class="btn" id="send">${_(t('إرسال الرسالة', 'Send message'))}</button></div><p id="formsay" role="status"></p></form></div></section>`,

    work: () => `
    <section class="band"><div class="in"><div class="top"><div><h1>${_(t('أعمالي', 'My work'))}</h1><p class="lead">${_(t('خلف كل مشروع سؤال. ادخل أي واحد وستجد قصته.', 'Behind every project is a question. Step into any one and you’ll find its story.'))}</p></div><div class="row" role="group" aria-label="${_(t('تصفية المشاريع', 'Filter projects'))}">${[['all', t('الكل', 'All')], ['solo', t('فردي', 'Individual')], ['group', t('جماعي', 'Team')]].map((k, i) => `<button class="chip kind" id="k-${k[0]}" data-k="${k[0]}" aria-pressed="${!i}">${_(k[1])}</button>`).join('')}</div></div><div class="works" id="works">${PROJECTS.map(p => card(p)).join('')}</div></div></section>`,

    skills: () => `
    <section class="band"><div class="in"><h1>${_(t('المهارات', 'Skills'))}</h1><p class="lead">${_(t('اضغط على مهارة لترى المشاريع التي استخدمتها فيها.', 'Press a skill to see the projects where I used it.'))}</p>
      <div class="skills"><div><h2>${_(t('تقنية', 'Technical'))}</h2><div class="chips">${SKILLS.map((s, i) => s.soft ? '' : `<button class="chip sk" id="sk${i}" data-i="${i}">${_(s.name)}</button>`).join('')}</div><h2>${_(t('شخصية', 'Personal'))}</h2><div class="chips">${SKILLS.map((s, i) => s.soft ? `<button class="chip sk" id="sk${i}" data-i="${i}">${_(s.name)}</button>` : '').join('')}</div></div><div class="skillbox" id="skillbox" aria-live="polite"></div></div></div></section>`,

    project: () => {
      const p = proj(pid), n = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
      return `<article style="--bg:${p.bg};--fg:${p.ink};--hi:${p.hi}"><div class="case"><div class="hero"><div><a class="go back" href="mywork.html">${_(t('كل المشاريع', 'All projects'))}</a><p class="meta">${_(p.type)} · ${p.year}</p><h1>${_(p.title)}</h1><p class="lead">${_(p.about)}</p><div class="row"><a class="btn main" href="#s1">${_(t('ادخل القصة', 'Enter the story'))}</a><a class="btn leap" href="#result">${_(t('إلى النتيجة مباشرة', 'Straight to the result'))}</a></div></div><figure><img src="${p.img}" alt="${_(p.title)}"></figure></div></div>
      ${stage(_(p.title), CHAPTERS[pid], 'result', _(t('تخطَّ إلى النتيجة', 'Skip to the result')))}
      <section class="band finale" id="result"><div class="in"><p>${_(t('وكانت النتيجة', 'And the result'))}</p><h2>${_(p.result)}</h2>${p.shots ? `<div class="shots">${p.shots.map(x => `<figure><img src="${x[0]}" alt="${_(x[1])}" loading="lazy"><figcaption>${_(x[1])}</figcaption></figure>`).join('')}</div>` : ''}${has(p.note) ? `<p class="note">${_(p.note)}</p>` : ''}</div></section>
      <section class="band cream"><div class="in detail"><div><h2>${_(t('دوري', 'My part'))}</h2><p class="mine">${_(p.mine)}</p></div><div><h2>${_(p.team.length > 1 ? t('الفريق', 'The team') : t('التنفيذ', 'Made by'))}</h2><ul>${p.team.map(x => `<li>${_(x)}</li>`).join('')}</ul></div><div><h2>${_(t('الأدوات', 'Tools'))}</h2><ul>${p.tools.map(x => `<li><bdi>${x}</bdi></li>`).join('')}</ul></div>${p.links.length ? `<div class="all"><h2>${_(t('شاهد العمل نفسه', 'See the work itself'))}</h2>${files(p.links)}</div>` : ''}</div></section></article>
      <a class="next band" href="${n.id}.html" style="--bg:${n.bg};--fg:${n.ink}"><div class="in"><span>${_(t('القصة التالية', 'Next story'))}</span><h2>${_(n.title)}</h2><p>${_(n.short)}</p></div></a>`;
    },

    certs: () => `
    <section class="band"><div class="in"><h1>${_(t('الشهادات', 'Certificates'))}</h1><p class="lead">${_(t('دورات وبرامج ومسابقات في البيانات والتقنية والتطوير المهني.', 'Courses, programs and competitions across data, technology and professional development.'))}</p><div class="cstats"><div><b>${CERTS.length}</b>${_(t('شهادة', 'certificates'))}</div><div><b>${CERTS.reduce((a, c) => a + (c.h || 0), 0)}</b>${_(t('ساعة تدريبية', 'training hours'))}</div><div><b>${new Set(CERTS.map(c => c.org)).size}</b>${_(t('جهات', 'organisations'))}</div></div></div></section>
    <section class="band cream"><div class="in"><div class="row" role="group" aria-label="${_(t('تصفية الشهادات', 'Filter certificates'))}">${[['all', t('الكل', 'All')], ['award', t('مسابقات', 'Competitions')], ['data', t('بيانات وتقنية', 'Data & tech')], ['career', t('تطوير مهني', 'Professional')]].map((k, i) => `<button class="chip ccat" id="c-${k[0]}" data-k="${k[0]}" aria-pressed="${!i}">${_(k[1])}</button>`).join('')}</div><div class="certs" id="certs"></div></div></section>`,

    cv: () => `<section class="band"><div class="tools"><p>${_(t('سيرتي باختصار، جاهزة للطباعة.', 'My CV at a glance, ready to print.'))}</p><button class="btn main" id="print">${_(t('حفظ PDF أو طباعة', 'Save as PDF or print'))}</button></div>
    <article class="cv"><h1>${_(t('ريماس عبدالهادي الربيعي', 'Remas Abdulhadi Alroubie'))}</h1><p>${_(t('طالبة علم بيانات · جدة ومكة المكرمة', 'Data Science student · Jeddah and Makkah, Saudi Arabia'))}</p><div class="links"><a href="mailto:${E.mail}">${E.mail}</a><a href="${E.li}"><bdi>linkedin.com/in/remas-al-roubie</bdi></a><a href="${E.gh}"><bdi>github.com/remasalroubie</bdi></a></div>
    <h2>${_(t('نبذة', 'Profile'))}</h2><p>${_(t('طالبة علم بيانات في جامعة أم القرى، شغوفة بتعلم الآلة وتحليل البيانات وبناء أدوات رقمية تحل مشكلات حقيقية.', 'Data Science student at Umm Al-Qura University, passionate about machine learning, data analytics and building digital tools that solve real problems.'))}</p>
    <h2>${_(t('التعليم', 'Education'))}</h2><div class="it"><h3>${_(t('بكالوريوس علم البيانات، جامعة أم القرى', 'B.Sc. Data Science, Umm Al-Qura University'))}</h3><time>${_(t('التخرج المتوقع 2028', 'Expected 2028'))}</time><p>${_(t('كلية الحاسبات، السنة الثالثة.', 'College of Computing, third year.'))}</p></div>
    <h2>${_(t('الإنجازات', 'Achievements'))}</h2><div class="it"><h3>${_(t('المركز الأول، هاكاثون علم لضيوف الرحمن', 'First place, Elm Hackathon for the Guests of Allah'))}</h3><time>${_(t('ديسمبر 2026', 'December 2026'))}</time><p>${_(t('حللت مع فريقي مشكلة ضياع مقتنيات الحجاج والمعتمرين بخدمة «لقيته»: بلاغ بلغة الضيف، ومطابقة بالذكاء الاصطناعي، وتسليم بعد تحقق موظف. بنيت النموذج الأولي ولوحة المؤشرات.', 'With my team, tackled the problem of pilgrims’ lost belongings through Laqeetah: reports in the pilgrim’s own language, AI matching, and handover after staff verification. I built the prototype and the indicators dashboard.'))}</p></div><div class="it"><h3>${_(t('أفضل 10٪، مسابقة أرامكو للاستشارات', 'Top 10%, Aramco Consulting Championship'))}</h3><time>${_(t('ديسمبر 2026', 'December 2026'))}</time><p>${_(t('قيّمت مع فريقي فرصة استثمار في تأجير الشاحنات الكهربائية، وقدمنا توصية بشروط تحمي المستثمر.', 'With my team, evaluated an investment in electric truck leasing and recommended terms that protect the investor.'))}</p></div>
    <h2>${_(t('مشاريع مختارة', 'Selected projects'))}</h2>${['waste', 'tourism', 'mental', 'churn', 'life', 'fit'].map(proj).map(p => `<div class="it"><h3><a href="${p.id}.html">${_(p.title)}</a></h3><time>${p.year}</time><p>${_(p.mine)} <bdi>${p.tools.join(', ')}</bdi></p></div>`).join('')}
    <h2>${_(t('المهارات', 'Skills'))}</h2><p>${SKILLS.filter(s => !s.soft).map(s => `<bdi>${_(s.name)}</bdi>`).join(' · ')}</p><p>${SKILLS.filter(s => s.soft).map(s => _(s.name)).join(' · ')}</p>
    <h2>${_(t('شهادات مختارة', 'Selected certificates'))}</h2><ul>${['microsoft-fabric', 'data-structures', 'java', 'ey-interview-skills'].map(i => CERTS.find(c => c.id === i)).map(c => `<li>${_(c.title)}, ${_(c.by)}, ${_(c.date)}</li>`).join('')}</ul></article></section>`
  };

  /* ---------- التفاعل ---------- */
  function zoom(list, i) {
    const d = $('#zoom'), show = () => { const c = list[i]; $('img', d).src = certImg(c.id); $('img', d).alt = _(c.title); $('p', d).textContent = `${_(c.title)} · ${_(c.date)}`; };
    d.innerHTML = `<img src="" alt=""><p></p><div class="row">${list.length > 1 ? `<button class="btn" id="zp">${_(t('السابقة', 'Previous'))}</button><button class="btn" id="zn">${_(t('التالية', 'Next'))}</button>` : ''}<button class="btn main" id="zc">${_(t('إغلاق', 'Close'))}</button></div>`;
    const go = s => { i = (i + s + list.length) % list.length; show(); };
    if (list.length > 1) { $('#zp').onclick = () => go(-1); $('#zn').onclick = () => go(1); }
    $('#zc').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };
    d.onkeydown = e => { if (list.length < 2) return; const f = lang === 'ar' ? -1 : 1; if (e.key === 'ArrowRight') go(f); if (e.key === 'ArrowLeft') go(-f); };
    show(); d.showModal();
  }

  /* خمّن الرقم: ثلاثة أسئلة من مشاريع حقيقية */
  function game() {
    const box = $('#game'); let k = 0, off = [];
    const intro = `<h2>${_(t('خمّن الرقم', 'Guess the number'))}</h2>`;
    function ask() {
      const q = GUESS[k]; let v = q.n / 2, done = false;
      box.innerHTML = `<div>${intro}<p class="count">${_(t('السؤال', 'Question'))} ${k + 1} ${_(t('من', 'of'))} ${GUESS.length}</p><p class="ask">${_(q.q)}</p><div id="gout"><label class="sl">${_(t('اضغط على الدوائر أو حرّك المؤشر', 'Tap the circles or move the slider'))}<input type="range" id="grange" min="0" max="${q.n}" value="${v}"></label><div class="row"><button class="btn main" id="gok">${_(t('هذا تخميني', 'That’s my guess'))}</button></div></div></div>
      <div class="board"><p class="num"><b id="gnum">${v}</b><span>${_(t('من', 'of'))} ${q.n}</span></p><div class="pegs n${q.n}" id="pegs">${'<i></i>'.repeat(q.n)}</div></div>`;
      const pegs = $$('#pegs i'), r = $('#grange'), num = $('#gnum');
      const paint = () => { pegs.forEach((p, i) => p.classList.toggle('on', i < v)); num.textContent = v; r.value = v; };
      r.oninput = () => { v = +r.value; paint(); }; let drag = false;
      const pick = e => { const i = pegs.indexOf(e.target); if (i >= 0 && !done) { v = i + 1; paint(); } };
      $('#pegs').onpointerdown = e => { drag = e.pointerType === 'mouse'; pick(e); }; $('#pegs').onpointerover = e => { if (drag && e.buttons) pick(e); };
      $('#gok').onclick = () => {
        done = true; const gap = Math.round(Math.abs(v - q.a) / q.n * 100); off.push(gap); let i = 0;
        pegs.forEach(p => p.classList.add('end')); num.textContent = 0;
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, tick = () => { if (!box.contains(num)) return; if (calm) while (i < q.a) pegs[i++].classList.add('yes'); else if (i < q.a) pegs[i++].classList.add('yes'); num.textContent = i; if (i < q.a) setTimeout(tick, 700 / q.a); }; tick();
        const say = gap <= 3 ? t('إصابة! عينك عين محلل بيانات.', 'Spot on! You have an analyst’s eye.') : gap <= 12 ? t('قريب جدًا.', 'Very close.') : t('مفاجأة، أليس كذلك؟', 'Surprising, isn’t it?'), last = k === GUESS.length - 1;
        $('#gout').innerHTML = `<p class="say"><strong>${_(say)}</strong> ${_(t('خمّنت', 'You guessed'))} ${v}، ${_(t('والجواب', 'the answer is'))} <bdi>${_(q.show)}</bdi>. ${_(q.d)}</p><div class="row"><button class="btn main" id="gnext">${_(last ? t('النتيجة', 'My score') : t('السؤال التالي', 'Next question'))}</button><a class="go" href="${q.id}.html">${_(t('القصة كاملة', 'The full story'))}</a></div>`.replace('، the', ', the');
        $('#gnext').onclick = () => { k++; k < GUESS.length ? ask() : end(); }; $('#gnext').focus({ preventScroll: true });
      };
      paint();
    }
    function end() {
      const s = 100 - Math.round(off.reduce((a, b) => a + b, 0) / off.length);
      box.innerHTML = `<div>${intro}<p class="ask">${_(s >= 90 ? t('حدسك ممتاز، والبيانات تؤكد ذلك.', 'Great intuition, and the data agrees.') : t('الحدس جيد، لكن البيانات أصدق. ولهذا أحب تخصصي.', 'Intuition is good, data is better. That’s why I love this field.'))}</p><div class="row"><button class="btn main" id="gagain">${_(t('العب مرة أخرى', 'Play again'))}</button><a class="btn" href="mywork.html">${_(t('اكتشف المشاريع', 'Explore the projects'))}</a></div></div><div class="board"><p class="num"><b>${s}%</b><span>${_(t('دقة تخمينك', 'your accuracy'))}</span></p><div class="pegs n100">${Array.from({ length: 100 }, (x, i) => `<i class="${i < s ? 'yes' : 'end'}"></i>`).join('')}</div></div>`;
      $('#gagain').onclick = () => { k = 0; off = []; ask(); }; $('#gagain').focus({ preventScroll: true });
    }
    ask();
  }
  const play = (specs, pal) => { const r = $('.story'), dots = $$('.dots a'); r.addEventListener('step', e => dots.forEach((d, i) => d.classList.toggle('on', i === e.detail))); stop.push(startStory(r, lang, specs, pal));
    /* زر التخطي: يظهر أثناء القصة فقط، وينقل فورًا دون المرور بالفصول */
    const b = $('#jump'), see = () => { const q = r.getBoundingClientRect(); b.classList.toggle('show', q.top < innerHeight * (pal ? .5 : -.35) && q.bottom > innerHeight * 1.15); };
    addEventListener('scroll', see, { passive: true }); see(); stop.push(() => removeEventListener('scroll', see));
    [b, ...$$('.leap')].forEach(a => a.onclick = e => { e.preventDefault(); const el = $(a.hash); el.scrollIntoView({ behavior: 'instant' }); el.tabIndex = -1; el.focus({ preventScroll: true }); history.replaceState(null, '', a.hash); });
  };

  const WIRE = {
    index() {
      play(['logo', ...STORY.map(s => s.shape)]); game();
      $('#form').onsubmit = async e => {
        e.preventDefault(); const f = e.target, b = $('#send'), m = $('#formsay'); b.disabled = true; m.textContent = _(t('جارٍ الإرسال…', 'Sending…'));
        try { const q = await fetch(E.form, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }); if (!q.ok) throw 0; f.reset(); m.textContent = _(t('وصلت رسالتك، شكرًا لك. سأرد عليك في أقرب وقت.', 'Your message arrived, thank you. I’ll reply as soon as I can.')); }
        catch { m.textContent = _(t('لم تُرسل الرسالة. حاول مرة أخرى أو راسلني بالبريد.', 'The message wasn’t sent. Try again or email me directly.')); }
        b.disabled = false;
      };
    },
    work() { const all = $$('.work'); $$('.kind').forEach(b => b.onclick = () => { $$('.kind').forEach(k => k.setAttribute('aria-pressed', k === b)); all.forEach(a => a.classList.toggle('hide', b.dataset.k !== 'all' && a.dataset.kind !== b.dataset.k)); }); },
    skills() {
      const show = i => {
        const s = SKILLS[i]; $$('.sk').forEach(c => c.setAttribute('aria-pressed', +c.dataset.i === i));
        const c = s.cert && CERTS.find(x => x.id === s.cert);
        $('#skillbox').innerHTML = `<h2>${_(s.name)}</h2><p>${_(s.d)}</p>${s.in.length ? `<div class="uses">${s.in.map(proj).map(p => `<a href="${p.id}.html"><img src="${p.img}" alt="" style="background:${p.bg}"><span><strong>${_(p.title)}</strong>${_(p.short)}</span></a>`).join('')}</div>` : c ? `<div class="uses"><a href="certificates.html"><img src="${certImg(c.id)}" alt=""><span><strong>${_(c.title)}</strong>${_(c.by)}</span></a></div>` : ''}`;
      };
      $$('.sk').forEach(c => c.onclick = () => { show(+c.dataset.i); if (innerWidth < 860) $('#skillbox').scrollIntoView({ block: 'start' }); }); show(0);
    },
    project() { const p = proj(pid); play(CHAPTERS[pid].map(c => c.shape), p); },
    certs() {
      const show = k => { const l = CERTS.filter(c => k === 'all' || c.cat === k); $('#certs').innerHTML = l.map(c => `<button class="cert"><figure><img src="${certImg(c.id)}" alt="" loading="lazy"></figure><span style="display:block"><small>${_(c.by)} · ${_(c.date)}</small><h3>${_(c.title)}</h3><p>${_(c.d)}</p></span></button>`).join(''); $$('.cert').forEach((b, i) => b.onclick = () => zoom(l, i)); };
      $$('.ccat').forEach(b => b.onclick = () => { $$('.ccat').forEach(k => k.setAttribute('aria-pressed', k === b)); show(b.dataset.k); }); show('all');
    },
    cv() { $('#print').onclick = () => print(); }
  };
  const TITLES = { index: t('ريماس الربيعي | علم البيانات', 'Remas Alroubie | Data Science'), work: t('أعمالي | ريماس الربيعي', 'Work | Remas Alroubie'), skills: t('المهارات | ريماس الربيعي', 'Skills | Remas Alroubie'), certs: t('الشهادات | ريماس الربيعي', 'Certificates | Remas Alroubie'), cv: t('السيرة الذاتية | ريماس الربيعي', 'CV | Remas Alroubie') };

  function render() {
    stop.forEach(f => f && f()); stop = []; const H = document.documentElement; H.lang = lang; H.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = page === 'project' ? `${_(proj(pid).title)} | ${_(t('ريماس الربيعي', 'Remas Alroubie'))}` : _(TITLES[page]);
    $('header.nav').innerHTML = nav(); $('header.nav').classList.remove('open'); $('main').innerHTML = PAGES[page]();
    $('footer').innerHTML = `<span>© 2027 ${_(t('ريماس الربيعي. جميع الحقوق محفوظة.', 'Remas Alroubie. All rights reserved.'))}</span><a href="mailto:${E.mail}">${E.mail}</a>`;
    $('.skip').textContent = _(t('تخطَّ إلى المحتوى', 'Skip to content'));
    const m = $('#menu'), open = v => { $('header.nav').classList.toggle('open', v); m.setAttribute('aria-expanded', v); };
    m.onclick = () => open(!$('header.nav').classList.contains('open')); $$('#links a').forEach(a => a.onclick = () => open(false));
    $('#lang').onclick = () => { const y = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight); lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lang', lang); } catch { } render(); scrollTo({ top: y * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }); };
    WIRE[page]();
  }
  render();
  if (location.hash) { const jump = () => { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ behavior: 'instant' }); }; jump(); addEventListener('load', jump, { once: true }); }
  const bar = $('#bar'), prog = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; }; addEventListener('scroll', prog, { passive: true }); prog();
}
