import { APK_DOWNLOAD_URL, WEB_APP_URL } from "@/lib/site";
export type Locale="ar"|"en";
export function Logo({size=40}:{size?:number}){
  return <span aria-hidden="true" style={{width:size,height:size,borderRadius:size*0.28}} className="grid shrink-0 place-items-center bg-gradient-to-br from-fuchsia-500 to-rose-500 text-white shadow-lg shadow-fuchsia-500/20">
    <svg width={size*0.58} height={size*0.58} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 5v14M4 12h7M11 5v14M15 5c3 0 5 2 5 5s-2 5-5 5h-2"/></svg>
  </span>;
}
export function Header({locale}:{locale:Locale}){
  const ar=locale==="ar";
  const links=ar?[["المميزات","/#features"],["الخصوصية","/privacy"],["التحميل","/download"]]:[["Features","/en#features"],["Privacy","/en/privacy"],["Download","/en/download"]];
  return <header className="sticky top-0 z-40 border-b border-[#1d2029] bg-[#0a0b0f]/85 backdrop-blur-md">
    <div className="wrap flex min-h-[64px] items-center justify-between gap-3 py-2">
      <a href={ar?"/":"/en"} className="flex items-center gap-3 no-underline">
        <Logo/>
        <span className="leading-tight"><span className="block font-extrabold">{ar?"وصل شات":"Wasl Chat"}</span>
        <span className="meta block" dir="ltr">CTO-<b className="text-fuchsia-400">DRS</b></span></span>
      </a>
      <nav className="hidden items-center gap-6 text-sm text-[#c5cad5] sm:flex" aria-label={ar?"التنقل":"Navigation"}>
        {links.map(([t,h])=><a key={h} href={h} className="flex min-h-[48px] items-center hover:text-white">{t}</a>)}
      </nav>
      <div className="flex items-center gap-2">
        <a className="pill" href={ar?"/en":"/"}>{ar?"English":"العربية"}</a>
        <a className="btn !min-h-[44px] !px-4 !py-2 text-sm" href={APK_DOWNLOAD_URL}>{ar?"حمّل":"Download"}</a>
      </div>
    </div>
  </header>;
}
export function Footer({locale}:{locale:Locale}){
  const ar=locale==="ar";
  return <footer className="border-t border-[#1d2029] py-10">
    <div className="wrap flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3"><Logo size={34}/><div><div className="font-bold">{ar?"وصل شات":"Wasl Chat"}</div><div className="meta">{ar?"من عائلة":"By"} <span dir="ltr">CTO-DRS</span> · cto-drs.com</div></div></div>
      <nav className="flex flex-wrap gap-2" aria-label={ar?"روابط":"Links"}>
        <a className="pill" href={ar?"/download":"/en/download"}>{ar?"التحميل":"Download"}</a>
        <a className="pill" href={ar?"/privacy":"/en/privacy"}>{ar?"الخصوصية":"Privacy"}</a>
        <a className="pill" href={WEB_APP_URL}>{ar?"نسخة الويب":"Web app"}</a>
        <a className="pill" href="https://cto-drs.com" dir="ltr">cto-drs.com</a>
      </nav>
    </div>
  </footer>;
}
export function Backdrop(){return null}
