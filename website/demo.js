/* The demo: a pretend n8n that lives inside the page.
   It runs only when there is no config.js. Nothing leaves the browser: no Gmail, no calendar, no microphone, no AI.
   Every name, email and event here is made up. index.html calls LARA_DEMO exactly the way it calls the real n8n. */
if (!window.LARA_CONFIG) {
  const TZ = 'Asia/Amman', DAY = 864e5, isAr = t => /[\u0600-\u06FF]/.test(t || ''), pageAr = () => document.documentElement.lang === 'ar';
  const key = n => new Date(Date.now() + n * DAY).toLocaleDateString('en-CA', { timeZone: TZ }), at = (n, time) => `${key(n)}T${time}:00+03:00`;
  const clock = iso => new Date(iso).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
  const mine = { events: [], tasks: [], reminders: [], done: new Set(), closed: new Set(), lunch: null }, drafts = {};   // what the visitor did in this visit
  let count = 0; const id = () => 'demo-' + ++count;

  /* ---- his made-up day */
  function lunch(ar) { return mine.lunch || { title: ar ? 'غدا مع عمر' : 'Lunch with Omar', start: at(0, '13:00'), end: at(0, '14:00') }; }
  function events(ar) {
    const e = (n, a, b, en, arabic) => ({ title: ar ? arabic : en, start: at(n, a), end: at(n, b) });
    return [e(0, '10:00', '11:00', 'Team call', 'مكالمة الفريق'), lunch(ar), e(0, '17:00', '18:30', 'Study group', 'دراسة مع الشباب'), e(1, '09:00', '10:30', 'Data mining lecture', 'محاضرة تنقيب البيانات'), e(2, '12:00', '13:00', 'Project review', 'مراجعة المشروع'), e(4, '15:00', '16:00', 'Dentist', 'دكتور الأسنان'), ...mine.events]
      .map(x => ({ allDay: false, ...x })).sort((x, y) => new Date(x.start) - new Date(y.start));
  }
  function tasks(ar) {
    const t = (i, n, en, arabic) => ({ id: i, title: ar ? arabic : en, due: at(n, '12:00') });
    return [t('t1', 0, 'Send the slides to Lina', 'أبعث السلايدات للينا'), t('t2', 1, 'Read chapter 4', 'أقرأ الفصل الرابع'), t('t3', 2, 'Book the study room', 'أحجز غرفة الدراسة'), ...mine.tasks].filter(x => !mine.done.has(x.id));
  }
  const reminders = ar => [{ id: 'r1', what: ar ? 'أتصل بدكتور الأسنان' : 'Call the dentist', due: at(1, '16:00') }, ...mine.reminders].filter(r => !mine.closed.has(r.id));
  const MAILS = {
    lina: { who: ['Lina Haddad', 'لينا حداد'], subject: ['Slides needed before the 10:00 call', 'بدنا السلايدات قبل مكالمة الـ 10'], body: ['Hi! Could you send me the slides before the call at 10:00? Slides 4 and 5 are enough.', 'مرحبا! بتقدر تبعثلي السلايدات قبل المكالمة الساعة 10:00؟ بكفي سلايد 4 و5.'] },
    uni: { who: ['University portal', 'بوابة الجامعة'], subject: ['Register for your final exams today', 'آخر يوم لتسجيل الامتحانات النهائية'], body: ['Registration for the final exams closes today at 23:59. You still have two courses to confirm.', 'تسجيل الامتحانات النهائية بسكّر اليوم الساعة 23:59. ضايل عليك تأكد مادتين.'] },
    omar: { who: ['Omar', 'عمر'], subject: ['Lunch today, same place?', 'غدا اليوم، نفس المكان؟'], body: ['Same place at 13:00? I will bring the book you asked for.', 'نفس المكان الساعة 13:00؟ بجيبلك معي الكتاب اللي طلبته.'] },
  };
  function emails(ar) {
    const i = ar ? 1 : 0, wait = ar ? [['سارة', 'ملاحظات المشروع الأسبوعية'], ['رامي', 'شارك معك مجلد'], ['المكتبة', 'موعد إرجاع الكتب قرّب'], ['دانا', 'تعليق جديد على تقريرك'], ['نادي الروبوتات', 'ورشة يوم الخميس']] : [['Sara', 'Weekly project notes'], ['Rami', 'Shared a folder with you'], ['Library', 'Your books are due soon'], ['Dana', 'New comment on your report'], ['Robotics club', 'Workshop on Thursday']];
    return [...Object.values(MAILS).map(m => ({ from: m.who[i], subject: m.subject[i], band: 0 })), ...wait.map(([from, subject]) => ({ from, subject, band: 1 })), ...Array.from({ length: 12 }, (_, n) => ({ from: (ar ? 'نشرة ' : 'Newsletter ') + (n + 1), subject: ar ? 'عروض الأسبوع' : 'Offers of the week', band: 2 }))];
  }
  function home() {
    const ar = pageAr(), next = events(ar).find(e => new Date(e.start) > Date.now());
    return { events: events(ar), emails: emails(ar), tasks: tasks(ar), reminders: reminders(ar), missing: [], waiting: [{ to: ar ? 'رامي' : 'Rami', subject: ar ? 'بيانات المشروع' : 'Dataset for the project' }],
      prep: next && { title: next.title, start: next.start, en: 'Lina asked for slides 4 and 5. Have them open before you join.', ar: 'لينا طلبت سلايد 4 و5. خليهم مفتوحين قبل ما تدخل.' } };
  }
  const jobs = () => (pageAr() ? [['بحر للتقنية', 'مهندس ذكاء اصطناعي متدرب', 'interview', 3], ['نبض الصحية', 'محلل بيانات', 'in_review', 6], ['غيمة الزيتون', 'مطوّر أتمتة', 'applied', 9], ['مختبر سنبلة', 'متدرب تعلم آلي', 'rejected', 15]]
    : [['Blue Harbor Tech', 'AI engineer intern', 'interview', 3], ['Pulse Health', 'Data analyst', 'in_review', 6], ['Olive Cloud', 'Automation developer', 'applied', 9], ['Wheat Lab', 'Machine learning intern', 'rejected', 15]]).map(([company, role, status, ago]) => ({ company, role, status, date: at(-ago, '09:00') }));

  /* ---- finding a time and a day in a sentence */
  const HOURS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, noon: 12, 'واحدة': 1, 'وحدة': 1, 'ثنتين': 2, 'ثلاثة': 3, 'أربعة': 4, 'اربعة': 4, 'خمسة': 5, 'ستة': 6, 'سبعة': 7, 'ثمانية': 8, 'تسعة': 9, 'عشرة': 10 };
  const WEEK = [['sunday', 'الأحد', 'الاحد'], ['monday', 'الاثنين', 'الإثنين'], ['tuesday', 'الثلاثاء', 'الثلاثا'], ['wednesday', 'الأربعاء', 'الاربعاء', 'الأربعا'], ['thursday', 'الخميس'], ['friday', 'الجمعة'], ['saturday', 'السبت']];
  function timeIn(t) {
    const m = t.match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i) || t.match(/(?:\bat|\bto|\bby|الساعة|لل?ساعة|عال?)\s*(\d{1,2})()\s*(am|pm|ص|م)?(?![\d/])/i), word = !m && Object.keys(HOURS).find(w => new RegExp(`(?:^|\\s)(?:ال)?${w}(?:\\s|[.?!؟،,]|$)`, 'i').test(t));
    if (!m && !word) return null; let h = m ? +m[1] : HOURS[word]; const min = m?.[2] || '00', half = (m?.[3] || '').toLowerCase(), exact = m && m[2] && !half; if ((half === 'pm' || half === 'م') && h < 12) h += 12; else if (!half && !exact && h < 8) h += 12;
    return h > 23 ? null : String(h).padStart(2, '0') + ':' + min;
  }
  function dayIn(t, time) {
    const low = t.toLowerCase(); if (/tomorrow|بكرا|بكرة|غدًا/.test(low)) return 1;
    const today = new Date(Date.now()).toLocaleDateString('en-US', { timeZone: TZ, weekday: 'long' }).toLowerCase(), now = WEEK.findIndex(w => w[0] === today), day = WEEK.findIndex(w => w.some(x => low.includes(x))); if (day >= 0) return (day - now + 7) % 7;
    return /today|tonight|اليوم/.test(low) || new Date(at(0, time)) > Date.now() ? 0 : 1;
  }
  const plus = (iso, min) => new Date(+new Date(iso) + min * 6e4).toISOString(), when = (iso, ar) => new Date(iso).toLocaleString(ar ? 'ar-JO-u-nu-latn' : 'en-GB', { timeZone: TZ, weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false });
  const PEOPLE = [['omar', 'عمر', 'Omar'], ['sara', 'سارة', 'Sara'], ['lina', 'لينا', 'Lina'], ['rami', 'رامي', 'Rami'], ['ahmad', 'أحمد', 'Ahmad'], ['dana', 'دانا', 'Dana']];
  const person = t => { const low = t.toLowerCase(), p = PEOPLE.find(([en, ar]) => low.includes(en) || t.includes(ar)); return p && { en: p[2], ar: p[1], email: p[0] + '@example.com' }; };
  const draft = a => { a.id = id(); drafts[a.id] = a; return a; };

  /* ---- what she answers. Each rule: a pattern, and what she says, in the language of the message */
  const RULES = [
    [/who are you|your name|introduce yourself|مين (إ|ا)?نتي|شو (إ|ا)?سمك|عرّ?في(نا|ني)? (عن|على) حالك/i, () => ['intro', 'This is a demo with made-up data.', 'هاي نسخة تجريبية ببيانات من خيالي.']],
    [/^[\s\p{P}]*(hi|hello|hey|good (morning|evening))\b.{0,12}$|^[\s\p{P}]*(مرحبا|(أ|ا)هلا|هاي|هلا|السلام عليكم|صباح الخير|مسا الخير).{0,12}$/iu, () => ['hello_1', 'This is a demo with made-up data. Try "My briefing", or "Book a meeting with Sara tomorrow at five".', 'هاي نسخة تجريبية ببيانات من خيالي. جرّب «ملخص يومي»، أو «احجزيلي اجتماع مع سارة بكرا الساعة خمسة».']],
    [/thank|شكرا|يسلمو|يعطيك/i, () => ['welcome', 'Want to try something else?', 'بدك تجرّب إشي ثاني؟']],
    [/^\W*(bye|good ?night|see you|مع السلامة|باي|يلا سلام)/i, () => ['bye', 'Thanks for visiting.', 'شكرا على الزيارة.']],
    [/what can you do|help me|^\W*help\W*$|شو بتقدري|شو بتعملي|ساعديني/i, () => ['help', 'I sort your inbox, plan your day, write emails, book and move meetings, set reminders, make study plans, read a timetable from a photo, and follow your job applications. Nothing is sent or booked until you press Approve.', 'بفرز بريدك، برتّب يومك، بكتب إيميلات، بحجز وبنقل مواعيد، بحط تذكيرات، بعمل خطط دراسة، بقرأ جدول من صورة، وبتابع طلبات الشغل. وما ببعث ولا بحجز إشي قبل ما توافق.']],
    [/what does the email|read (the|that) email|شو مكتوب بالإيميل/i, (t, ar) => {
      const m = Object.values(MAILS).find(m => m.who.some(w => t.includes(w))); if (!m) return ['cannot', 'In this demo I can open the three emails that need you. The others are only titles.', 'بهاي النسخة بقدر أفتح الثلاث إيميلات اللي بدهم ردّك. الباقي بس عناوين.'];
      return ['email_read', m.body[0], m.body[1]];
    }],
    [/study plan|exam|خطة دراسة|امتحان/i, (t, ar) => {
      const x = (n, en, arabic) => ({ title: ar ? arabic : en, start: at(n, '19:00'), end: at(n, '20:30') });
      return ['found_2', 'I put five evenings on it, and kept your other plans free. Untick what you don\'t want.', 'وزّعتها على خمس أمسيات، وما قرّبت على مواعيدك الثانية. شيل الإشارة عن اللي ما بدك ياه.', { action: draft({ kind: 'plan', items: [x(1, 'Study: chapters 1 and 2', 'دراسة: الفصل 1 و2'), x(2, 'Study: chapters 3 and 4', 'دراسة: الفصل 3 و4'), x(3, 'Practice questions', 'حل أسئلة'), x(5, 'Old exam papers', 'امتحانات سنوات سابقة'), x(6, 'Light review', 'مراجعة خفيفة')] }) }];
    }],
    [/remind|ذكّ?ريني|تذكير/i, (t, ar) => {
      const soon = t.match(/(?:in|بعد)\s*(\d{1,3})?\s*(?:a\s+)?(minute|min|دقيقة|دقايق|دقائق)/i), time = timeIn(t); if (!soon && !time) return ['question', 'What time should I remind you?', 'أي ساعة بدك أذكّرك؟'];
      const due = soon ? new Date(Date.now() + (+soon[1] || 1) * 6e4).toISOString() : at(dayIn(t, time), time);
      let what = t.replace(/^.*?(?:remind me|ذكّ?ريني)/i, '').replace(/(?:in|بعد)\s*\d*\s*(?:a\s+)?(?:minutes?|mins?|دقيقة|دقايق|دقائق)|(?:\bat|\bby|الساعة)\s*\S+|\b(?:tomorrow|today|tonight)\b|بكرا|بكرة|اليوم/gi, ' ').replace(/^\W*(?:to|that|إنه|انه)\s/i, '').replace(/^[\s,،.]+|[\s,،.]+$/g, '').replace(/\s+/g, ' ') || (ar ? 'تذكيرك' : 'Your reminder');
      what = what[0].toUpperCase() + what.slice(1); const r = { id: id(), what, due }; mine.reminders.push(r); return ['note_saved', `${what}, ${when(due)}. I ring while this page is open.`, `${what}، ${when(due, true)}. برنّ طول ما الصفحة مفتوحة.`, { reminders: [r] }];
    }],
    [/reply|رد (لطيف|على)|ردّ?ي على/i, () => ['email_draft', 'It is short and warm, and it explains the delay in one line.', 'قصير ولطيف، وبشرح التأخير بسطر واحد.', a => ({ kind: 'reply', to: 'lina@example.com', subject: a ? 'رد: بدنا السلايدات' : 'Re: Slides needed', body: a ? 'مرحبا لينا،\n\nآسف على التأخير بالرد. ببعثلك سلايد 4 و5 قبل المكالمة. إذا بدك أي تعديل خبريني وبعدله اليوم.\n\nعبدالرحمن' : 'Hi Lina,\n\nSorry for the late reply. I will send you slides 4 and 5 before the call. If you want anything changed, tell me and I will do it today.\n\nAbdalrhman' })]],
    [/follow.?up|متابعة/i, () => ['email_draft', 'A polite nudge, with no pressure.', 'تذكير لطيف، بدون ضغط.', a => ({ kind: 'email', to: 'rami@example.com', subject: a ? 'بيانات المشروع' : 'Dataset for the project', body: a ? 'مرحبا رامي،\n\nبس بحب أتأكد إذا قدرت تشوف بيانات المشروع. إذا في إشي ناقص مني خبرني.\n\nعبدالرحمن' : 'Hi Rami,\n\nI just wanted to check if you had a chance to look at the dataset. If you need anything from me, let me know.\n\nAbdalrhman' })]],
    [/(move|reschedule|shift)\b|انقل|أجّ?ل|اجّل|غيّ?ري موعد/i, (t, ar) => { const time = timeIn(t) || '14:30', n = dayIn(t, time), from = lunch(ar), start = at(n, time); return ['found_2', 'The new time is free. Omar will get the change once you approve.', 'الوقت الجديد فاضي. التغيير بوصل عمر بس توافق.', { action: draft({ kind: 'move', title: from.title, from: from.start, start, end: plus(start, 60) }) }]; }],
    [/^(?=.*(book|schedule|set up|arrange|احجز|رتّ?بي اجتماع))(?=.*(meeting|call|group|appointment|event|lunch|اجتماع|موعد|مكالمة|دراسة|غدا))/i, (t, ar) => {
      const time = timeIn(t) || '16:00', n = dayIn(t, time), p = person(t), start = at(n, time), end = plus(start, 30), busy = events(ar).find(e => new Date(e.start) < new Date(end) && new Date(e.end) > new Date(start));
      if (busy) return ['free_times', `At ${time} you have "${busy.title}". You are free ${when(busy.end)}.`, `الساعة ${time} عندك «${busy.title}». بتفضى ${when(busy.end, true)}.`];
      const title = /study|دراسة/i.test(t) ? ['Study group', 'دراسة'] : /call|مكالمة/i.test(t) ? ['Call', 'مكالمة'] : p ? [`Meeting with ${p.en}`, `اجتماع مع ${p.ar}`] : ['Meeting', 'اجتماع'], name = p && (ar ? p.ar : p.en);
      return ['schedule_free', p ? `${name} gets the invitation once you approve.` : 'I put it on your calendar once you approve.', p ? `الدعوة بتوصل ${name} بس توافق.` : 'بحطه على تقويمك بس توافق.', { action: draft({ kind: p ? 'meeting' : 'event', title: ar ? title[1] : title[0], to: p?.email, start, end }) }];
    }],
    [/free time|when am i free|am i free|فاضي|فضاوة/i, (t, ar) => ['free_times', `Today: 11:00 to 13:00, and 14:00 to 17:00.\nTomorrow: after 10:30.`, 'اليوم: من 11:00 لـ 13:00، ومن 14:00 لـ 17:00.\nبكرا: بعد الـ 10:30.']],
    [/\b(my|the|today'?s?) (day|schedule|calendar|meetings?|plans?)|what do i have|رتّ?بي يومي|مواعيدي|شو عندي|كيف يومي|جدولي/i, (t, ar) => { const n = /tomorrow|بكرا|بكرة/i.test(t) ? 1 : 0, list = events(ar).filter(e => new Date(e.start).toLocaleDateString('en-CA', { timeZone: TZ }) === key(n)).map(e => `${clock(e.start)}  ${e.title}`).join('\n'); return ['schedule', list, list]; }],
    [/add (a )?task|to-?do:|ضيفي? مهمة/i, (t, ar) => { const title = t.replace(/^.*?(?:add (?:a )?task|to-?do|ضيفي? مهمة)[\s\p{P}]*/iu, '').trim(); if (!title) return ['question', 'What is the task?', 'شو المهمة؟']; mine.tasks.push({ id: id(), title, due: null }); return ['task_added', title, title, { tools: 'Add Task' }]; }],
    [/\btasks?\b|to-?do|مهامي|مهام/i, (t, ar) => { const l = tasks(ar).map(x => x.title).join('\n'); return l ? ['tasks_list', l, l] : ['tasks_empty', 'Add one: "Add a task: buy milk".', 'ضيف وحدة: «ضيفي مهمة: أشتري حليب».']; }],
    [/remember that|note that|تذكّ?ري (إنه|انه|إني)|احفظي/i, () => ['note_saved', 'In this demo I forget it when you close the page.', 'بهاي النسخة بنساها لما تسكّر الصفحة.']],
    [/e?-?mails?|inbox|إيميل|ايميل|بريد/i, (t, ar) => {
      if (/write|send|draft|اكتب|ابعث/i.test(t)) { const p = person(t) || { en: 'Sara', ar: 'سارة', email: 'sara@example.com' }; return ['email_draft', 'Change anything you like in the real version. Here I only show how it looks.', 'بالنسخة الحقيقية بتقدر تعدّل عليه. هون بس بورجيك كيف بطلع.', { action: draft({ kind: 'email', to: p.email, subject: ar ? 'سؤال سريع' : 'A quick question', body: ar ? `مرحبا ${p.ar}،\n\nبتمنى تكون أمورك منيحة. حابب أحكي معك 10 دقايق هالأسبوع عن المشروع. أي وقت بناسبك؟\n\nعبدالرحمن` : `Hi ${p.en},\n\nI hope your week is going well. Could we talk for 10 minutes this week about the project? Any time that suits you works for me.\n\nAbdalrhman` }) }]; }
      const l = Object.values(MAILS).map(m => `${m.who[ar ? 1 : 0]}: ${m.subject[ar ? 1 : 0]}`).join('\n'); return ['inbox_new', 'Three of them need you:\n' + l, 'ثلاثة منهم بدهم ردّك:\n' + l];
    }],
    [/search|look up|google|news|weather|دوّ?ري|ابحثي|أخبار|طقس/i, () => ['cannot', 'The real LARA searches the web and shows the pages she used. This demo stays offline.', 'لارا الحقيقية بتدوّر على النت وبتورجيك الصفحات اللي استخدمتها. هاي النسخة ما بتطلع على النت.']],
  ];
  function answer(text) {
    const ar = isAr(text), hit = RULES.find(([re]) => re.test(text)), [clip, en, arabic, more] = hit ? hit[1](text, ar) : ['cannot', 'This is a demo, so I only know a few things. Try "My briefing", "Book a meeting with Sara tomorrow at five", "Make me a study plan for my exams" or "Remind me in 1 minute to drink water".', 'هاي نسخة تجريبية، فبعرف كم إشي بس. جرّب «ملخص يومي»، أو «احجزيلي اجتماع مع سارة بكرا الساعة خمسة»، أو «اعمليلي خطة دراسة لامتحاناتي»، أو «ذكّريني بعد دقيقة أشرب مي».'];
    const line = ar ? arabic : en, extra = typeof more === 'function' ? { action: draft(more(ar)) } : more; return { text: line, clip, audio: null, ...extra };
  }
  function decide({ id, approve, skip = [] }) {
    const a = drafts[id]; delete drafts[id]; if (!a) return { status: 'gone' }; if (!approve) return { status: 'cancelled' };
    if (a.kind === 'move') mine.lunch = { title: a.title, start: a.start, end: a.end }; else if (a.kind === 'plan') mine.events.push(...a.items.filter((_, i) => !skip.includes(i))); else if (a.start) mine.events.push({ title: a.title, start: a.start, end: a.end }); return { status: 'done' };
  }
  function photo() {
    const ar = pageAr(), x = (n, a, b, en, arabic) => ({ title: ar ? arabic : en, start: at(n, a), end: at(n, b) });
    return { unclear: ar ? 'هاي نسخة تجريبية: ما قرأت صورتك، وما طلعت من متصفحك. هاي المواعيد مثال.' : 'This is a demo: I didn\'t read your photo, and it never left your browser. These events are an example.', action: draft({ kind: 'plan', items: [x(2, '08:00', '09:30', 'Statistics', 'إحصاء'), x(2, '14:00', '15:30', 'Machine learning', 'تعلم الآلة'), x(3, '10:00', '11:30', 'Databases', 'قواعد البيانات')] }) };
  }

  window.LARA_DEMO = async (url, options = {}) => {
    const path = String(url).split('/').pop(), body = typeof options.body === 'string' ? JSON.parse(options.body) : {}, say = (data, ms) => new Promise((ok, no) => { const t = setTimeout(() => ok(new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })), ms); options.signal?.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('Stopped', 'AbortError')); }); });
    if (path === 'lara-answer') return say(answer(body.text), 1000); if (path === 'lara-approve') return say(decide(body), 600); if (path === 'lara-photo') return say(photo(), 1700);
    if (path === 'lara-data') { if (body.do === 'home') return say(home(), 0); if (body.do === 'jobs') return say({ jobs: jobs() }, 900); if (body.do === 'task_done') { mine.done[body.undo ? 'delete' : 'add'](body.id); return say({ ok: true }, 200); } if (body.do === 'reminder_done') { mine.closed.add(body.id); return say({ ok: true }, 200); } }
    return say({}, 0);
  };
}
