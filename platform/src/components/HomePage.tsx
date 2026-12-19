
import { APK_DOWNLOAD_URL, APK_SIZE, APP_VERSION, WEB_APP_URL } from "@/lib/site";
import { Footer, Header, Logo, type Locale } from "./SiteChrome";
import { Reveal } from "./Interactive";

const c={
ar:{cat:"Social · مراسلة",title:"وصل شات",sub:"تواصل بلا حدود، بخصوصية تامة",
desc:"محادثات خاصة مشفّرة من طرف لطرف، مجموعات ومجتمعات وقنوات، ومساعد ذكي يفهمك — في تطبيق عربي أولاً من عائلة CTO-DRS، مجاني وبلا إعلانات وبلا بيع بيانات.",
dl:"حمّل لأندرويد",web:"استخدم نسخة الويب",tags:["chat","arabic","privacy","ai"],
stats:[["256-بت","تشفير AES-GCM للمحادثات الخاصة"],["60 رقماً","رمز أمان للتحقق من الطرف الآخر"],["48 ساعة","مهلة تعديل رسائلك بعد إرسالها"],["صفر","إعلانات وبيع بيانات"]],
featT:"المميزات",featS:"كل ما تحتاجه، في تطبيق واحد",
features:[["🔐","محادثات خاصة مشفّرة","تشفير طرفي تلقائي، ومفتاحك يبقى على جهازك فقط."],["👥","مجموعات بإدارة كاملة","صلاحيات ومشرفون وروابط دعوة وتحكم دقيق."],["🌐","مجتمعات وقنوات","مجتمعات بغرف متعددة، وقنوات عامة للإعلانات والمتابعين."],["🤖","وصل AI","تلخيص وترجمة وردود مقترحة، بموافقتك قبل أي إرسال."],["🖼️","صور وفيديو وملفات","حتى 24 ميغابايت للملف، ورسائل صوتية واضحة."],["⏳","رسائل مختفية","تختفي بعد يوم أو أسبوع أو 90 يوماً، على طريقتك."],["✏️","تفاعل ورد وتعديل","ردود دقيقة، تفاعلات، تعديل خلال 48 ساعة، وحذف للجميع."],["📌","تنظيم ذكي","تثبيت وكتم وأرشفة وبحث ونجوم وإعادة توجيه."]],
aiT:"وصل AI",aiD:"مساعد ذكي داخل محادثاتك: يلخّص ما فاتك، يترجم، ويقترح الردود — ولا يرسل أي نص إلى السحابة إلا بموافقتك الصريحة.",
cmpT:"لماذا وصل شات؟",cmp:[["وصل شات","تشفير طرفي افتراضياً، عربي أولاً، مساعد ذكي، بلا إعلانات"],["واتساب","تشفير طرفي، لكن إعلانات وبيانات وصفية لدى Meta"],["تيليجرام","التشفير الطرفي للمحادثات السرية فقط"],["سيجنال","خصوصية ممتازة، بلا مجتمعات وقنوات عربية غنية"]],
stepsT:"ابدأ في دقيقة",steps:["حمّل ملف APK من الزر أعلاه","اسمح بالتثبيت من مصدر موثوق عند الطلب","افتح التطبيق وأنشئ حسابك","ابدأ محادثتك الأولى المشفّرة"],
faqT:"أسئلة شائعة",faqs:[["هل وصل شات مجاني؟","نعم، مجاني بالكامل وبلا إعلانات وبلا بيع بيانات."],["هل محادثاتي مشفّرة؟","المحادثات الخاصة والمجموعات الخاصة مشفّرة من طرف لطرف؛ القنوات والمجتمعات العامة ليست كذلك، ونوضح ذلك داخل التطبيق."],["هل توجد نسخة آيفون؟","نسخة آيفون قيد التطوير، ونسخة الويب متاحة الآن."],["من يطوّر وصل شات؟","CTO-DRS، ضمن عائلة تطبيقات cto-drs.com."]],
ctaT:"جاهز تتواصل بخصوصية؟",ctaD:"حمّل وصل شات الآن وابدأ أول محادثة مشفّرة."},
en:{cat:"Social · Messaging",title:"Wasl Chat",sub:"Connect without limits, in complete privacy",
desc:"End-to-end encrypted private chats, groups, communities and channels, and a smart assistant that understands you — Arabic-first, by CTO-DRS, free with no ads and no data selling.",
dl:"Download for Android",web:"Use the web app",tags:["chat","arabic","privacy","ai"],
stats:[["256-bit","AES-GCM encryption for private chats"],["60 digits","Safety number to verify your contact"],["48 hours","Window to edit messages after sending"],["Zero","Ads and data selling"]],
featT:"Features",featS:"Everything you need, in one app",
features:[["🔐","Encrypted private chats","Automatic end-to-end encryption; your key stays on your device."],["👥","Fully managed groups","Roles, admins, invite links and fine control."],["🌐","Communities & channels","Multi-room communities and public channels for followers."],["🤖","Wasl AI","Summaries, translation and suggested replies — only with your consent."],["🖼️","Photos, video & files","Up to 24 MB per file, with clear voice messages."],["⏳","Disappearing messages","Vanish after a day, a week or 90 days — your choice."],["✏️","React, reply & edit","Precise replies, reactions, 48-hour edits, delete for everyone."],["📌","Smart organization","Pin, mute, archive, search, star and forward."]],
aiT:"Wasl AI",aiD:"A smart assistant inside your chats: summarizes what you missed, translates, and suggests replies — never sending text to the cloud without your explicit consent.",
cmpT:"Why Wasl Chat?",cmp:[["Wasl Chat","E2EE by default, Arabic-first, smart assistant, no ads"],["WhatsApp","E2EE, but ads and metadata with Meta"],["Telegram","E2EE only in secret chats"],["Signal","Excellent privacy, without rich Arabic communities"]],
stepsT:"Start in a minute",steps:["Download the APK from the button above","Allow installs from a trusted source if asked","Open the app and create your account","Start your first encrypted chat"],
faqT:"FAQ",faqs:[["Is Wasl Chat free?","Yes, completely free with no ads and no data selling."],["Are my chats encrypted?","Private chats and private groups are end-to-end encrypted; public channels and communities are not, and the app says so clearly."],["Is there an iPhone version?","An iPhone version is in development; the web app is available now."],["Who builds Wasl Chat?","CTO-DRS, part of the cto-drs.com app family."]],
ctaT:"Ready to connect privately?",ctaD:"Download Wasl Chat now and start your first encrypted conversation."}};

export default function HomePage({locale}:{locale:Locale}){
 const t=c[locale];
 return <div>
  <Header locale={locale}/>
  <main>
   <section className="wrap pb-10 pt-10 sm:pt-14">
    <Reveal>
     <div className="flex items-center gap-4"><Logo size={72}/>
      <div><p className="meta">{t.cat} · v{APP_VERSION}</p>
      <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.title}</h1>
      <p className="text-[#9aa0ae]">{t.sub}</p></div>
     </div>
     <p className="mt-5 max-w-2xl leading-8 text-[#c5cad5]">{t.desc}</p>
     <div className="mt-6 flex flex-wrap gap-3">
      <a className="btn" href={APK_DOWNLOAD_URL}>⬇ {t.dl}</a>
      <a className="btn2" href={WEB_APP_URL}>{t.web}</a>
     </div>
     <p className="meta mt-3" dir="ltr">wasl_chat.apk · {APP_VERSION} · {APK_SIZE} · Android</p>
     <div className="mt-4 flex flex-wrap gap-2">{t.tags.map(x=><span key={x} className="tag" dir="ltr">{x}</span>)}</div>
    </Reveal>
    <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
     {t.stats.map(([n,l],i)=><Reveal key={l} delay={i*70}><div className="card card-hover h-full p-5"><div className="grad-text text-2xl font-extrabold">{n}</div><p className="mt-1 text-sm leading-6 text-[#c5cad5]">{l}</p></div></Reveal>)}
    </div>
   </section>
   <section id="features" className="wrap scroll-mt-24 py-10">
    <Reveal><h2 className="text-2xl font-extrabold">{t.featT}</h2><p className="mt-1 text-[#9aa0ae]">{t.featS}</p></Reveal>
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {t.features.map(([icon,title,body],i)=><Reveal key={title} delay={(i%4)*70}><article className="card card-hover h-full p-5"><div className="text-2xl" aria-hidden="true">{icon}</div><h3 className="mt-3 font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#c5cad5]">{body}</p></article></Reveal>)}
    </div>
   </section>
   <section className="wrap py-6"><Reveal><div className="card p-6 sm:p-8"><h2 className="text-2xl font-extrabold">🤖 {t.aiT}</h2><p className="mt-2 max-w-2xl leading-8 text-[#c5cad5]">{t.aiD}</p></div></Reveal></section>
   <section className="wrap py-10">
    <Reveal><h2 className="text-2xl font-extrabold">{t.cmpT}</h2></Reveal>
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {t.cmp.map(([name,body],i)=><Reveal key={name} delay={i*70}><article className={`card h-full p-5 ${i===0?"!border-fuchsia-500/50":""}`}><h3 className="font-bold">{name}</h3><p className="mt-1 text-sm leading-6 text-[#c5cad5]">{body}</p></article></Reveal>)}
    </div>
   </section>
   <section className="wrap py-6">
    <Reveal><h2 className="text-2xl font-extrabold">{t.stepsT}</h2></Reveal>
    <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
     {t.steps.map((s,i)=><Reveal key={s} delay={i*70}><li className="card h-full p-5"><span className="grad-text text-xl font-extrabold">{i+1}</span><p className="mt-2 leading-7 text-[#c5cad5]">{s}</p></li></Reveal>)}
    </ol>
   </section>
   <section className="wrap py-10">
    <Reveal><h2 className="text-2xl font-extrabold">{t.faqT}</h2></Reveal>
    <div className="mt-6 grid gap-3">
     {t.faqs.map(([q,a])=><details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}
    </div>
   </section>
   <section className="wrap pb-16 pt-4"><Reveal><div className="card p-8 text-center sm:p-10">
    <div className="flex justify-center"><Logo size={56}/></div>
    <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{t.ctaT}</h2>
    <p className="mx-auto mt-2 max-w-xl leading-8 text-[#c5cad5]">{t.ctaD}</p>
    <a className="btn mt-6" href={APK_DOWNLOAD_URL}>⬇ {t.dl}</a>
    <p className="meta mt-3" dir="ltr">{APP_VERSION} · {APK_SIZE}</p>
   </div></Reveal></section>
  </main>
  <Footer locale={locale}/>
 </div>;
}
