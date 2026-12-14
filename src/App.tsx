import React, { useEffect, useRef, useState } from 'react';
import bunoVideo from './media/buno.mp4';
import waVideo2 from './media/whatsapp-ad-2.mp4';
import waPoster2 from './media/whatsapp-ad-2-poster.jpg';
import portrait from './media/habiba-portrait.jpg';
import bunoPoster from './media/buno-poster.jpg';
import bunoPack from './media/buno-pack.jpg';
import hB1 from './media/heist-board1.jpg';
import hB2 from './media/heist-board2.jpg';
import hB3 from './media/heist-board3.jpg';
import hB4 from './media/heist-board4.jpg';
import hB5 from './media/heist-board5.jpg';
import hB6 from './media/heist-board6.jpg';
import sBrand from './media/sheet-brand.jpg';
import sStory from './media/sheet-story.jpg';
import sChar from './media/sheet-character.jpg';
import sEnv from './media/sheet-environment.jpg';
import shamiHero from './media/shami-hero.jpg';
import shamiCats from './media/shami-categories.jpg';
import shamiMenu from './media/shami-menu.jpg';
import shamiAdmin from './media/shami-admin.jpg';
import shamiAdminInfo from './media/shami-admin-info.jpg';
import crimeVideo from './media/crime-heist.mp4';
import crimePoster from './media/crime-poster.jpg';

type Lang = 'ar' | 'en';
type Filter = 'all' | 'film' | 'experiment';
type L = { ar: string; en: string };

const projects: { id: string; cls: string; filter: Filter; video: string; poster: string; badge: L; title: L; desc: L; meta: L; alt: L }[] = [
  {
    id: 'buno', cls: 'c1', filter: 'film', video: bunoVideo, poster: bunoPoster,
    badge: { ar: 'إعلان مفهوم', en: 'Concept ad' },
    title: { ar: 'لحظة BÚNO', en: 'A BÚNO Moment' },
    desc: {
      ar: 'إعلان 24 ثانية لبراند قهوة خيالي. شاب زهقان في الكافيه، الكوباية تنزل وتتفجر قطع ورقية فرحة، وبعدها packshot بألوان البراند النبيتي والوردي. الفكرة والسكربت واللقطات والمونتاج مني.',
      en: 'A 24-second ad for a fictional coffee brand. A flat afternoon in the cafe, the cup lands and bursts into confetti, then a packshot in burgundy and pink. Idea, script, stills and edit are mine.',
    },
    meta: { ar: 'دراسة حالة · إعلان + 4 لوحات', en: 'Case study · ad + 4 sheets' },
    alt: { ar: 'شاب في كافيه BÚNO', en: 'A young man at BÚNO cafe' },
  },
  {
    id: 'shami', cls: 'c2', filter: 'all', video: '', poster: shamiHero,
    badge: { ar: 'موقع منيو', en: 'Menu site' },
    title: { ar: 'الشامي', en: 'AL SHAMI' },
    desc: {
      ar: 'مطعم سوري في المنيا منيوه ورقي. عملتله موقع منيو بالعربي: كل الأقسام والأسعار زي المطبوع، بحث، وزرار طلب بالتليفون، عشان الزبون يشوف الأكل والسعر من موبايله. وجنبه لوحة تحكم صاحب المطعم بيعدّل منها الأصناف والأسعار بنفسه.',
      en: 'A Syrian restaurant in Minya with a printed menu. I built it an Arabic menu site: every section and price as printed, search, and a call-to-order button, so a customer can see the food and the price from their phone. Behind it sits a dashboard where the owner changes items and prices himself.',
    },
    meta: { ar: 'مشروع شخصي · موقع منيو', en: 'Personal project · menu site' },
    alt: { ar: 'الصفحة الرئيسية لموقع الشامي', en: 'Al Shami menu site home page' },
  },
  {
    id: 'wa2', cls: 'c3', filter: 'film', video: waVideo2, poster: waPoster2,
    badge: { ar: 'إعلان سوشيال', en: 'Social ad' },
    title: { ar: 'WhatsApp Ad', en: 'WhatsApp Ad' },
    desc: {
      ar: 'إعلان ٢٠ ثانية جوه واجهة واتساب: رسالة بتوصل، شات وردود، صور بتتبعت، فويس نوت، وخريطة بتحدد المكان.',
      en: 'A 20-second ad inside a WhatsApp interface: a message arrives, a chat and replies, photos sent, a voice note, and a map that pins the place.',
    },
    meta: { ar: 'فيديو ٢٠ ثانية · 16:9', en: '20-sec video · 16:9' },
    alt: { ar: 'واجهة واتساب في الإعلان', en: 'The WhatsApp interface in the ad' },
  },
  {
    id: 'heist', cls: 'c4', filter: 'film', video: crimeVideo, poster: crimePoster,
    badge: { ar: 'براند مفهوم', en: 'Concept brand' },
    title: { ar: 'CRIME · THE HEIST BOX', en: 'CRIME · THE HEIST BOX' },
    desc: {
      ar: 'حملة THE HEIST BOX: فيلم قصير اللص بيفتح فيه الخزنة ويطلع الصندوق، وحواليه هوية كاملة بالاسم واللوجو والباكدج والسارق والمطبوعات. الفيلم إعادة مونتاج لفيديو البراند، واللوحات رسم مفهوم مني.',
      en: 'The HEIST BOX campaign: a short film where the thief cracks the vault and lifts out the box, with a full identity around it: name, logo, packaging, a thief character and prints. The film is a re-edit of the brand video; the boards are concept illustration by me.',
    },
    meta: { ar: 'دراسة حالة · فيلم + 6 لوحات', en: 'Case study · film + 6 boards' },
    alt: { ar: 'صندوق THE HEIST BOX مفتوح بالبرجر', en: 'The open HEIST BOX with burgers' },
  },
];

const sheets: { id: string; img: string; title: L; desc: L; cls: string }[] = [
  { id: 'brand', img: sBrand, cls: 's1', title: { ar: 'الهوية والمنتجات', en: 'Brand & products' }, desc: { ar: 'اللوجو والألوان والخطوط، الكوبايات والشنطة والتغليف والمنيو.', en: 'Logo, palette, type, cups, bag, packaging and menu.' } },
  { id: 'character', img: sChar, cls: 's2', title: { ar: 'شخصية البراند', en: 'The character' }, desc: { ar: 'بطل الإعلان: الشكل من كل زاوية، التعبيرات والأسلوب.', en: 'The ad hero: every angle, expressions and style.' } },
  { id: 'story', img: sStory, cls: 's3', title: { ar: 'قصة البراند والحملة', en: 'Brand story & campaign' }, desc: { ar: 'القصة، البريف، وأجواء الحملة.', en: 'The story, creative brief and campaign mood.' } },
  { id: 'env', img: sEnv, cls: 's4', title: { ar: 'تصميم المكان', en: 'Environment design' }, desc: { ar: 'الكافيه من جوه: الخامات والألوان وأركان المكان.', en: 'The cafe inside: materials, colors and corners.' } },
];

const heistSheets: { id: string; img: string; title: L; desc: L; cls: string }[] = [
  { id: 'h1', img: hB1, cls: 's1', title: { ar: 'الهوية', en: 'Identity' }, desc: { ar: 'الاسم، اللوجو، الألوان.', en: 'Name, logo, palette.' } },
  { id: 'h2', img: hB2, cls: 's2', title: { ar: 'السارق والبرجر والخزنة', en: 'Thief, burger, vault' }, desc: { ar: 'الشخصية الثابتة وبوستر WANTED.', en: 'The fixed character and the WANTED poster.' } },
  { id: 'h3', img: hB3, cls: 's3', title: { ar: 'الباكدج', en: 'Packaging' }, desc: { ar: 'علبة، ورق، بطاطس، كيس أدلة.', en: 'Box, wrap, fries, evidence bag.' } },
  { id: 'h4', img: hB4, cls: 's4', title: { ar: 'المطبوعات', en: 'Prints' }, desc: { ar: 'إيصال القضية، المنيو، الكروت، الخريطة.', en: 'Case-file receipt, menu, cards, map.' } },
  { id: 'h5', img: hB5, cls: 's1', title: { ar: 'المكان والزي', en: 'Place & merch' }, desc: { ar: 'واجهة، فود تراك، تيشيرتات.', en: 'Storefront, food truck, tees.' } },
  { id: 'h6', img: hB6, cls: 's2', title: { ar: 'الإعلانات', en: 'The ads' }, desc: { ar: 'أربع إعلانات ثابتة.', en: 'Four static ads.' } },
];
const shamiSheets: { id: string; img: string; title: L; desc: L; cls: string }[] = [
  { id: 'shc', img: shamiCats, cls: 's1', title: { ar: 'أقسام المنيو', en: 'The sections' }, desc: { ar: 'كل قسم بصورته، زي المنيو المطبوع.', en: 'Every section with its photo, like the printed menu.' } },
  { id: 'shm', img: shamiMenu, cls: 's2', title: { ar: 'الأسعار', en: 'The prices' }, desc: { ar: 'كل صنف بسعره، مقسّم على أقسام.', en: 'Every item with its price, split by section.' } },
  { id: 'sha', img: shamiAdmin, cls: 's3', title: { ar: 'لوحة التحكم', en: 'The dashboard' }, desc: { ar: 'صاحب المطعم بيعدّل الأصناف والأسعار ويعلّم صنف «نفد» بنفسه.', en: 'The owner edits items and prices and marks a dish sold out, himself.' } },
  { id: 'shb', img: shamiAdminInfo, cls: 's4', title: { ar: 'البيانات والنصوص', en: 'Info and copy' }, desc: { ar: 'العنوان والمواعيد والتليفونات ونصوص الصفحة.', en: 'Address, hours, phones and the page copy.' } },
];

const shamiT = {
  ar: { h: ['الشامي', 'المنيو.'], tag: 'موقع منيو', alt: 'الصفحة الرئيسية لموقع الشامي', p: 'مطعم الشامي في المنيا، مشاوي وشاورما، والمنيو بتاعه ورقي. عملتله موقع منيو بالعربي على الموبايل: نفس أقسام المنيو المطبوع وكل صنف بسعره، بحث سريع، وزرار يطلب بالتليفون. وجنبه لوحة تحكم بكلمة سر، صاحب المطعم بيغيّر منها الأصناف والأسعار ويعلّم صنف «نفد» فيختفي من الموقع، ويعدّل التليفونات والمواعيد والنصوص، ويحفظ فيتحدّث الموقع على طول من غير مبرمج.' },
  en: { h: ['Al Shami', 'menu.'], tag: 'Menu site', alt: 'Al Shami menu site home page', p: 'Al Shami is a grill and shawarma restaurant in Minya with a printed menu. I built it an Arabic menu site made for a phone: the same sections as the printed menu, every item with its price, search, and a button to call and order. Behind it is a dashboard behind a password: the owner changes items and prices, marks a dish sold out so it drops off the site, edits the phones, hours and copy, and saves. The site updates on the spot, with no developer in the loop.' },
};

const heistT = {
  ar: { h: ['CRIME', '· THE HEIST BOX'], tag: 'دراسة براند مفهوم', alt: 'برجر تحت قبة زجاج وأشعة ليزر', p: 'CRIME براند برجر، وحملة THE HEIST BOX فكرتها إن البرجر هو الكنز المحروس: فيلم قصير اللص بيفتح فيه الخزنة ويطلع الصندوق، والنهاية WORTH THE CRIME. وحواليه هوية كاملة: الاسم واللوجو (قرص خزنة وجواه برجر)، ألوان عنابي وأسود وذهبي، سارق بشكل ثابت، باكدج، مطبوعات، ومشاهد إعلانات. الفيلم إعادة مونتاج لفيديو البراند، واللوحات رسم مفهوم مني.', pal: 'عنابي 50% · أسود 30% · ذهبي 10%', ph: ['الفكرة', 'البرجر هو الكنز'], hook: 'حاول توصله.. يستاهل المخاطرة' },
  en: { h: ['CRIME', '· THE HEIST BOX'], tag: 'Concept brand study', alt: 'A burger under a glass dome with lasers', p: 'CRIME is a burger brand, and THE HEIST BOX is the campaign built on one idea: the burger is the guarded treasure. A short film where the thief cracks the vault and lifts out the box, closing on WORTH THE CRIME, and around it a full identity: name, logo (a vault dial with a burger inside), burgundy, black and gold, a fixed thief character, packaging, prints and ad scenes. The film is a re-edit of the brand video; the boards are concept illustration by me.', pal: 'Burgundy 50% · Black 30% · Gold 10%', ph: ['The idea', 'The burger is the treasure'], hook: 'Try to reach it. Worth the risk.' },
};

const t = {
  ar: {
    dir: 'rtl' as const, langBtn: 'EN',
    nav: [{ id: 'work', l: 'الشغل' }, { id: 'services', l: 'الخدمات' }, { id: 'about', l: 'عني' }, { id: 'contact', l: 'تواصل' }],
    talk: 'كلّميني', tag: 'متاحة لمشاريع جديدة',
    h1a: 'أحوّل', h1b: 'الأفكار', h1c: 'لمشاهد.',
    lead: 'بعمل إعلانات سينمائية بالذكاء الاصطناعي، وصور منتجات لافتة، وحكايات بصرية تخلي البراند صعب يتنسي.',
    cta1: 'شوفي الشغل', cta2: 'ابدأ مشروعك',
    idLeft: 'بطاقة المبدع', idRight: 'رقم 001', idName: 'حبيبة', idRole: 'صانعة محتوى AI · المنيا', sticker: 'كونتنت\nكريشن',
    ticker: ['مونتاج', 'جرافيك ديزاين', 'إعلانات'],
    wh: ['شغل', 'مختار.'], filters: { all: 'الكل', film: 'أفلام AI', experiment: 'تجارب' },
    next: 'المشروع الجاي', note: 'كل الشغل هنا أفكار ومشاريع مفهوم لبراندات خيالية، مش حملات لعملاء حقيقيين. الشامي استثناء: موقع منيو لمطعم حقيقي في المنيا، عملته كمبادرة مني. وCRIME: إعادة مونتاج لفيديو البراند، وحواليه لوحات مفهوم.',
    bh: ['هوية', 'BÚNO.'], bt: 'دراسة براند مفهوم', bp: 'براند قهوة خيالي صنعته من الصفر: اللوجو والألوان والتغليف والشخصية والمكان، وبعدين إعلان من 24 ثانية فوقهم. مشروع مفهوم مش لعميل حقيقي.', bz: 'اضغطي للتكبير',
    sh: ['خدمات', 'بصرية.'],
    services: [
      { n: '01', h: 'إعلانات فيديو AI', p: 'فكرة وسكربت ولقطات ومونتاج لإعلان قصير يشد العين.' },
      { n: '02', h: 'تصوير منتجات AI', p: 'صور وحركة للمنتج بإضاءة وجو يناسب البراند، من غير استوديو.' },
      { n: '03', h: 'أفكار وحملات', p: 'اتجاه إبداعي وبناء عالم بصري كامل للحملة قبل التنفيذ.' },
    ],
    ah: ['حس إبداعي.', 'قدرات AI.'],
    ap: 'بحب أحوّل فكرة صغيرة لمشهد بتفتكره. بشتغل من الفكرة للسكربت للتوليد للمونتاج، وبحط التفاصيل الصغيرة اللي بتفرق.',
    apol: 'BÚNO · الـ packshot',
    ch: ['خلّينا نعمل', 'حاجة تتفتكر.'], cbtn: 'كلميني على واتساب', cn: 'هتفتح محادثة واتساب مباشرة.',
    foot: ['© 2026 HABIBA', 'صُنع بخيال وAI', 'فوق ↑'], close: 'إغلاق', menu: 'القائمة',
  },
  en: {
    dir: 'ltr' as const, langBtn: 'عربي',
    nav: [{ id: 'work', l: 'Work' }, { id: 'services', l: 'Services' }, { id: 'about', l: 'About' }, { id: 'contact', l: 'Contact' }],
    talk: "Let's talk", tag: 'Open for new projects',
    h1a: 'Turning', h1b: 'ideas', h1c: 'into scenes.',
    lead: 'I make cinematic AI commercials, striking product visuals and visual stories that make brands hard to forget.',
    cta1: 'See the work', cta2: 'Start a project',
    idLeft: 'Creator ID', idRight: 'No. 001', idName: 'Habiba', idRole: 'AI creative · Minya, Egypt', sticker: 'Content\nCreation',
    ticker: ['Editing', 'Graphic design', 'Ads'],
    wh: ['Selected', 'work.'], filters: { all: 'All', film: 'AI films', experiment: 'Experiments' },
    next: 'Next project', note: 'All work here is concept work for fictional brands, not paid client campaigns. Al Shami is the exception: a menu site for a real Minya restaurant, made on my own initiative. CRIME is a re-edit of the brand video, with concept boards around it.',
    bh: ['BÚNO', 'branding.'], bt: 'Concept brand study', bp: 'A fictional coffee brand built from scratch: logo, palette, packaging, character and space, then a 24-second ad on top. A concept project, not a real client.', bz: 'Click to enlarge',
    sh: ['Visual', 'services.'],
    services: [
      { n: '01', h: 'AI video ads', p: 'Idea, script, shots and edit for a short ad that stops the scroll.' },
      { n: '02', h: 'AI product visuals', p: 'Stills and motion with light and mood that fit the brand, no studio needed.' },
      { n: '03', h: 'Ideas and campaigns', p: 'Creative direction and a full visual world before anything is made.' },
    ],
    ah: ['Creative eye.', 'AI power.'],
    ap: 'I turn a small idea into a scene you remember. I work from idea to script to generation to edit, and sweat the small details.',
    apol: 'BÚNO · the packshot',
    ch: ["Let's make", 'something loud.'], cbtn: 'Message me on WhatsApp', cn: 'Opens a WhatsApp chat directly.',
    foot: ['© 2026 HABIBA', 'Made with imagination & AI', 'Back to top ↑'], close: 'Close', menu: 'Menu',
  },
};

function jump(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [sheetId, setSheetId] = useState<string | null>(null);
  const menuRef = useRef<HTMLElement | null>(null);

  // In the hosted viewer the page is an iframe as tall as its content, so fixed overlays
  // anchor to the top of the whole document instead of the screen. Bring the opened
  // panel or lightbox into view; scrollIntoView bubbles to the parent frame.
  useEffect(() => {
    if (!menu && !openId && !sheetId) return;
    const el = (menu ? menuRef.current : null) || document.querySelector('.modal') as HTMLElement | null;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [menu, openId, sheetId]);
  const [mtop, setMtop] = useState(0);
  const [view, setView] = useState<'home' | 'buno' | 'heist' | 'shami'>('home');
  const goView = (v: 'home' | 'buno' | 'heist' | 'shami') => { setView(v); setSheetId(null); setOpenId(null); window.scrollTo(0, 0); };
  const place = (e: React.MouseEvent) => { const y = e.clientY || (e.currentTarget as HTMLElement).getBoundingClientRect().top; setMtop(Math.max(0, Math.round(y + window.scrollY - 330))); };
  const sheet = [...sheets, ...heistSheets, ...shamiSheets].find((x) => x.id === sheetId) || null;
  const c = t[lang];
  const open = projects.find((p) => p.id === openId) || null;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
  }, [lang, c.dir]);
  useEffect(() => {
    const vids = Array.from(document.querySelectorAll<HTMLVideoElement>('.card video'));
    if (typeof IntersectionObserver === 'undefined') { vids.forEach((v) => v.play().catch(() => {})); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.2 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [filter]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenId(null); setMenu(false); setSheetId(null); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const shown = projects.filter((p) => filter === 'all' || p.filter === filter);
  const ticker = Array.from({length:8}).flatMap(() => c.ticker);

  return (
    <div className={`page ${lang === 'ar' ? 'ar' : ''}`} dir={c.dir} lang={lang}>
      <header className="nav">
        <a className="logo" href="#top" onClick={jump('top')}>HABIBA<b>®</b></a>
        <nav className="links">
          {c.nav.map((n) => <a key={n.id} href={`#${n.id}`} onClick={jump(n.id)}>{n.l}</a>)}
        </nav>
        <div className="navr">
          <button className="pill" type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{c.langBtn}</button>
          <a className="pill or talk" href="#contact" onClick={jump('contact')}>{c.talk}</a>
          <button className="pill menu" type="button" aria-label={c.menu} onClick={() => setMenu(true)}>☰</button>
        </div>
      </header>

      {menu && (
        <nav className="drawer" aria-label={c.menu} ref={menuRef}>
          <button className="x" type="button" aria-label={c.close} onClick={() => setMenu(false)}>✕</button>
          {c.nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => {
              e.preventDefault();
              setMenu(false);
              requestAnimationFrame(() => document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
            }}>{n.l}</a>
          ))}
          <div className="df">
            <button className="pill" type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{c.langBtn}</button>
          </div>
        </nav>
      )}

      <main id="top" style={{ display: view !== 'home' ? 'none' : undefined }}>
        <section className="hero">
          <div className="hero-grid">
            <div>
              <span className="tag">{c.tag}</span>
              <h1 className="disp">{c.h1a}<br /><span className="o">{c.h1b}</span><br />{c.h1c}</h1>
              <p className="lead">{c.lead}</p>
              <div className="cta">
                <a className="btn" href="#work" onClick={jump('work')}>{c.cta1}</a>
                <a className="btn or" href="#contact" onClick={jump('contact')}>{c.cta2}</a>
              </div>
            </div>
            <div className="idwrap">
              <div className="idcard" style={{ position: 'relative' }}>
                <div className="idtop"><span>{c.idLeft}</span><span>{c.idRight}</span></div>
                <div className="idvid">
                  <img src={portrait} alt={c.idName} />
                </div>
                <div className="idname">{c.idName}</div>
                <div className="idrole">{c.idRole}</div>
                <div className="barcode" aria-hidden="true" />
                <div className="sticker">{c.sticker.split('\n').map((s, i) => <span key={i}>{s}<br /></span>)}</div>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-in">{ticker.map((w, i) => <span key={i}>{w} ✳</span>)}</div>
        </div>

        <section className="section" id="work">
          <div className="sh">
            <h2 className="disp">{c.wh[0]} <span className="o">{c.wh[1]}</span></h2>
            <div className="filters">
              {(['all', 'film'] as Filter[]).map((f) => (
                <button key={f} type="button" className={`f ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{c.filters[f]}</button>
              ))}
            </div>
          </div>
          <div className={`grid ${filter === 'film' ? 'film-only' : ''}`}>
            {shown.map((p) => (
              <button key={p.id} type="button" className={`card ${p.cls}`} onClick={(e) => { if (p.id === 'buno' || p.id === 'heist' || p.id === 'shami') { goView(p.id as 'buno' | 'heist' | 'shami'); } else { place(e); setOpenId(p.id); } }} aria-label={p.title[lang]}>
                <div className="cv">
                  <span className="badge">{p.badge[lang]}</span>
                  {p.video ? <video src={p.video} poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-label={p.alt[lang]} /> : <img src={p.poster} alt={p.alt[lang]} loading="lazy" />}
                </div>
                <div className="cb">
                  <h3>{p.title[lang]}</h3>
                  <p>{p.desc[lang]}</p>
                  <div className="meta"><span>{p.meta[lang]}</span><span>▶</span></div>
                </div>
              </button>
            ))}
            {filter === 'all' && <div className="empty">{c.next}</div>}
          </div>
          <p className="note">{c.note}</p>
        </section>

        <section className="section services" id="services">
          <div className="sh"><h2 className="disp">{c.sh[0]} <span className="o">{c.sh[1]}</span></h2></div>
          <div className="sg">
            {c.services.map((s) => (
              <div className="sv" key={s.n}><div className="sn">{s.n}</div><h3>{s.h}</h3><p>{s.p}</p></div>
            ))}
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-g">
            <div>
              <h2 className="disp">{c.ah[0]}<br />{c.ah[1]}</h2>
              <p>{c.ap}</p>
            </div>
            <div className="polaroid">
              <img src={bunoPack} alt={c.apol} />
              <span>{c.apol}</span>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <h2 className="disp">{c.ch[0]}<br /><span className="o">{c.ch[1]}</span></h2>
          <a className="btn or" href="https://wa.me/qr/LA5Q43DMJZRII1?s=v" target="_blank" rel="noopener noreferrer">{c.cbtn}</a>
          <p className="cnote">{c.cn}</p>
        </section>
      </main>


      {view === 'buno' && (
        <main className="case">
          <button type="button" className="back" onClick={() => goView('home')}>{lang === 'ar' ? '→ رجوع للشغل' : '← Back to work'}</button>
          <div className="sh"><h2 className="disp">{c.bh[0]} <span className="o">{c.bh[1]}</span></h2><span className="tag2">{c.bt}</span></div>
          <p className="bp">{c.bp}</p>
          <div className="case-g">
            <div className="case-v">
              <video src={bunoVideo} poster={bunoPoster} controls playsInline preload="metadata" aria-label="BÚNO ad" />
              <div className="meta"><span>{lang === 'ar' ? 'إعلان 24 ثانية · عمودي' : '24-sec ad · vertical'}</span></div>
            </div>
            <div className="sheets">
              {sheets.map((x) => (
                <button key={x.id} type="button" className={`sheet ${x.cls}`} onClick={(e) => { place(e); setSheetId(x.id); }} aria-label={x.title[lang]}>
                  <img src={x.img} alt={x.title[lang]} loading="lazy" />
                  <div className="sb"><b>{x.title[lang]}</b><span>{x.desc[lang]}</span><i>{c.bz} ⤢</i></div>
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {view === 'heist' && (
        <main className="case heist">
          <button type="button" className="back" onClick={() => goView('home')}>{lang === 'ar' ? '→ رجوع للشغل' : '← Back to work'}</button>
          <div className="sh"><h2 className="disp">{heistT[lang].h[0]} <span className="o">{heistT[lang].h[1]}</span></h2><span className="tag2">{heistT[lang].tag}</span></div>
          <div className="film">
            <video src={crimeVideo} poster={crimePoster} controls playsInline preload="metadata" aria-label={lang === 'ar' ? 'فيلم CRIME' : 'CRIME film'} />
            <div className="meta"><span>{lang === 'ar' ? 'فيلم الإعلان · ١٠ ثواني · 16:9' : 'The film · 10 sec · 16:9'}</span><span>▶</span></div>
          </div>
          <p className="bp">{heistT[lang].p}</p>
          <div className="hfacts">
            <div><b>{heistT[lang].ph[0]}</b><span>{heistT[lang].ph[1]}</span></div>
            <div><b>{lang === 'ar' ? 'الألوان' : 'Palette'}</b><span>{heistT[lang].pal}</span></div>
            <div><b>{lang === 'ar' ? 'الشعار' : 'Hook'}</b><span>{heistT[lang].hook}</span></div>
          </div>
          <div className="hpal"><i style={{ flex: 5, background: '#6B0F1A' }} /><i style={{ flex: 3, background: '#0D0D0D' }} /><i style={{ flex: 1.4, background: '#C9A227' }} /><i style={{ flex: 1.2, background: '#EDE6D6' }} /><i style={{ flex: .7, background: '#ff2a2a' }} /></div>
          <div className="sheets hsheets">
            {heistSheets.map((x) => (
              <button key={x.id} type="button" className={`sheet ${x.cls}`} onClick={(e) => { place(e); setSheetId(x.id); }} aria-label={x.title[lang]}>
                <img src={x.img} alt={x.title[lang]} loading="lazy" />
                <div className="sb"><b>{x.title[lang]}</b><span>{x.desc[lang]}</span><i>{c.bz} ⤢</i></div>
              </button>
            ))}
          </div>
        </main>
      )}

      {view === 'shami' && (
        <main className="case shami">
          <button type="button" className="back" onClick={() => goView('home')}>{lang === 'ar' ? '→ رجوع للشغل' : '← Back to work'}</button>
          <div className="sh"><h2 className="disp">{shamiT[lang].h[0]} <span className="o">{shamiT[lang].h[1]}</span></h2><span className="tag2">{shamiT[lang].tag}</span></div>
          <div className="hhero"><img src={shamiHero} alt={shamiT[lang].alt} /></div>
          <p className="bp">{shamiT[lang].p}</p>
          <div className="cta">
            <a className="btn or" href="https://files.instinct.com/qikbpzen3o7u" target="_blank" rel="noopener noreferrer">
              {lang === 'ar' ? 'زيارة الموقع' : 'Visit the site'} ↗
            </a>
            <a className="btn" href="https://github.com/HabibaEmad83/shami-menu" target="_blank" rel="noopener noreferrer">
              {lang === 'ar' ? 'الكود على جيت هب' : 'Code on GitHub'} ↗
            </a>
          </div>
          <div className="sheets hsheets">
            {shamiSheets.map((x) => (
              <button key={x.id} type="button" className={`sheet ${x.cls}`} onClick={(e) => { place(e); setSheetId(x.id); }} aria-label={x.title[lang]}>
                <img src={x.img} alt={x.title[lang]} loading="lazy" />
                <div className="sb"><b>{x.title[lang]}</b><span>{x.desc[lang]}</span><i>{c.bz} ⤢</i></div>
              </button>
            ))}
          </div>
        </main>
      )}

      <footer>
        <span>{c.foot[0]}</span><span>{c.foot[1]}</span>
        <a href="#top" onClick={jump('top')}>{c.foot[2]}</a>
      </footer>

      {sheet && (
        <div className="modal lb" style={{ top: mtop }} role="dialog" aria-modal="true" onClick={() => setSheetId(null)}>
          <div className="lbox" onClick={(e) => e.stopPropagation()}>
            <button className="x" type="button" aria-label={c.close} onClick={() => setSheetId(null)}>✕</button>
            <div className="lscroll"><img src={sheet.img} alt={sheet.title[lang]} /></div>
            <h3>{sheet.title[lang]}</h3>
          </div>
        </div>
      )}
      {open && (
        <div className="modal" style={{ top: mtop }} role="dialog" aria-modal="true" onClick={() => setOpenId(null)}>
          <div className="mbox" onClick={(e) => e.stopPropagation()}>
            <button className="x" type="button" aria-label={c.close} onClick={() => setOpenId(null)}>✕</button>
            <video src={open.video} poster={open.poster} controls autoPlay playsInline />
            <h3>{open.title[lang]}</h3>
            <p>{open.desc[lang]}</p>
          </div>
        </div>
      )}
    </div>
  );
}
