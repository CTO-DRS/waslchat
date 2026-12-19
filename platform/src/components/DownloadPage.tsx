
import { APK_DOWNLOAD_URL, APK_SIZE, APP_VERSION, WEB_APP_URL } from "@/lib/site";
import { Footer, Header, Logo, type Locale } from "./SiteChrome";
import { Reveal } from "./Interactive";
const c={
ar:{cat:"Social · مراسلة",title:"تحميل وصل شات",sub:"لأندرويد · مجاني · بلا إعلانات",
desc:"حمّل ملف APK الرسمي مباشرة من إصدارات GitHub، وثبّته في خطوات بسيطة. التشفير الطرفي للمحادثات الخاصة، والقنوات العامة ليست مشفّرة طرفياً. نسخة آيفون قيد التطوير.",
dl:"حمّل APK لأندرويد",web:"أو استخدم نسخة الويب",
rows:[["الملف","wasl_chat.apk"],["الإصدار",APP_VERSION],["الحجم",APK_SIZE],["النظام","Android 8.0+"],["السعر","مجاني"]],
stepsT:"خطوات التثبيت",steps:["اضغط زر التحميل وانتظر اكتمال الملف","افتح الملف من الإشعارات أو مجلد التنزيلات","اسمح بالتثبيت من هذا المصدر عند الطلب","افتح وصل شات وأنشئ حسابك وابدأ"]},
en:{cat:"Social · Messaging",title:"Download Wasl Chat",sub:"For Android · Free · No ads",
desc:"Download the official APK directly from GitHub Releases and install it in a few steps. Private chats are end-to-end encrypted; public channels are not. An iPhone version is in development.",
dl:"Download APK for Android",web:"Or use the web app",
rows:[["File","wasl_chat.apk"],["Version",APP_VERSION],["Size",APK_SIZE],["System","Android 8.0+"],["Price","Free"]],
stepsT:"Install steps",steps:["Tap download and wait for the file","Open it from notifications or Downloads","Allow installs from this source if asked","Open Wasl Chat, create your account, and start"]}};
export default function DownloadPage({locale}:{locale:Locale}){
 const t=c[locale];
 return <div><Header locale={locale}/><main className="wrap pb-16 pt-10 sm:pt-14">
  <Reveal>
   <div className="flex items-center gap-4"><Logo size={72}/><div>
    <p className="meta">{t.cat} · v{APP_VERSION}</p>
    <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.title}</h1>
    <p className="text-[#9aa0ae]">{t.sub}</p></div></div>
   <p className="mt-5 max-w-2xl leading-8 text-[#c5cad5]">{t.desc}</p>
   <div className="mt-6 flex flex-wrap gap-3"><a className="btn" href={APK_DOWNLOAD_URL}>⬇ {t.dl}</a><a className="btn2" href={WEB_APP_URL}>{t.web}</a></div>
  </Reveal>
  <Reveal><div className="card mt-10 overflow-hidden">
   {t.rows.map(([k,v])=><div key={k} className="flex items-center justify-between gap-4 border-b border-[#1d2029] px-5 py-4 last:border-0"><span className="text-[#9aa0ae]">{k}</span><span className="font-bold" dir="ltr">{v}</span></div>)}
  </div></Reveal>
  <section className="pt-10"><Reveal><h2 className="text-2xl font-extrabold">{t.stepsT}</h2></Reveal>
   <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    {t.steps.map((s,i)=><Reveal key={s} delay={i*70}><li className="card h-full p-5"><span className="grad-text text-xl font-extrabold">{i+1}</span><p className="mt-2 leading-7 text-[#c5cad5]">{s}</p></li></Reveal>)}
   </ol></section>
 </main><Footer locale={locale}/></div>;
}
