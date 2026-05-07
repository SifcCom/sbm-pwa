import { useState, useRef, useEffect } from "react";

// ═══════════════════════════════════════════
//  GLOBAL STYLES
// ═══════════════════════════════════════════
const S = `
@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;900&family=Amiri:wght@400;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --gold:#C4956A;--gold-l:#E8C99A;--gold-d:#8B6344;
  --cream:#FDF8F3;--cream-d:#F2EAE0;
  --brown:#2D1B0E;--brown-m:#6B4226;--white:#FFFFFF;
  --ok:#4CAF7D;--err:#E07070;--info:#7BA7C4;--purple:#9B7EC8;--pink:#D4869A;
  --sh:rgba(45,27,14,.12);--sh2:rgba(45,27,14,.25);
}
body{font-family:'Tajawal',sans-serif;background:var(--cream);color:var(--brown);direction:rtl;min-height:100vh;}
.shell{max-width:420px;margin:0 auto;min-height:100vh;background:var(--cream);position:relative;overflow-x:hidden;box-shadow:0 0 60px var(--sh2);}

/* NAV */
.bnav{position:fixed;bottom:0;right:50%;transform:translateX(50%);width:420px;background:var(--white);border-top:1px solid var(--cream-d);display:flex;justify-content:space-around;padding:8px 0 16px;z-index:200;box-shadow:0 -4px 20px var(--sh);}
.ni{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:4px 8px;border-radius:12px;transition:all .2s;border:none;background:none;color:var(--brown-m);font-family:'Tajawal',sans-serif;font-size:10px;min-width:52px;}
.ni.on{color:var(--gold-d);}
.ni.on .ico{background:linear-gradient(135deg,var(--gold),var(--gold-d));color:white;border-radius:10px;padding:5px;}
.ico{font-size:20px;padding:5px;transition:all .2s;}

/* HEADER */
.hdr{background:linear-gradient(135deg,var(--gold-d) 0%,var(--gold) 60%,var(--gold-l) 100%);padding:48px 22px 26px;position:relative;overflow:hidden;}
.hdr::before{content:'';position:absolute;top:-30px;right:-30px;width:180px;height:180px;background:rgba(255,255,255,.08);border-radius:50%;}
.hdr::after{content:'';position:absolute;bottom:-50px;left:-20px;width:140px;height:140px;background:rgba(255,255,255,.05);border-radius:50%;}
.hdr-sub{font-size:12px;color:rgba(255,255,255,.8);}
.hdr-title{font-size:25px;font-weight:700;color:white;margin:2px 0 4px;font-family:'Amiri',serif;}
.hdr-date{font-size:11px;color:rgba(255,255,255,.75);}
.hdr-av{position:absolute;left:20px;top:50%;transform:translateY(-50%);width:50px;height:50px;background:rgba(255,255,255,.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;border:2px solid rgba(255,255,255,.4);cursor:pointer;}

/* PAGE */
.pc{padding:18px 15px 100px;animation:fup .3s ease;}
@keyframes fup{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}

/* CARDS */
.card{background:var(--white);border-radius:20px;padding:16px;margin-bottom:13px;box-shadow:0 2px 16px var(--sh);border:1px solid rgba(196,149,106,.1);}
.ctitle{font-size:13px;font-weight:700;color:var(--brown);margin-bottom:12px;display:flex;align-items:center;gap:8px;}
.ctico{width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;}

/* BUTTONS */
.btn{background:linear-gradient(135deg,var(--gold-d),var(--gold));color:white;border:none;border-radius:13px;padding:13px 22px;font-family:'Tajawal',sans-serif;font-size:14px;font-weight:700;cursor:pointer;width:100%;transition:all .2s;box-shadow:0 4px 14px rgba(139,99,68,.3);}
.btn:hover{transform:translateY(-1px);}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none;}
.btn2{background:var(--cream-d);color:var(--brown);border:none;border-radius:13px;padding:12px 18px;font-family:'Tajawal',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s;width:100%;}
.bico{background:linear-gradient(135deg,var(--gold),var(--gold-d));color:white;border:none;border-radius:11px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:17px;cursor:pointer;flex-shrink:0;box-shadow:0 2px 10px var(--sh);transition:all .2s;}

/* INPUTS */
.inp{width:100%;background:var(--cream);border:1.5px solid var(--cream-d);border-radius:11px;padding:11px 14px;font-family:'Tajawal',sans-serif;font-size:13px;color:var(--brown);outline:none;transition:border .2s;direction:rtl;}
.inp:focus{border-color:var(--gold);}
.ilbl{font-size:11px;font-weight:600;color:var(--brown-m);margin-bottom:5px;display:block;}
.ig{margin-bottom:11px;}
select.inp{appearance:none;cursor:pointer;}
textarea.inp{resize:none;min-height:90px;}

/* STATS */
.srow{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-bottom:13px;}
.sc{background:var(--white);border-radius:17px;padding:15px;box-shadow:0 2px 14px var(--sh);border:1px solid rgba(196,149,106,.1);}
.sv{font-size:21px;font-weight:900;color:var(--brown);line-height:1;}
.sl{font-size:10px;color:var(--brown-m);margin-top:3px;font-weight:500;}
.pbar{background:var(--cream-d);border-radius:8px;height:9px;overflow:hidden;margin:7px 0;}
.pfill{height:100%;border-radius:8px;transition:width .8s ease;}

/* APPOINTMENTS */
.ai{display:flex;align-items:center;gap:11px;padding:11px;background:var(--cream);border-radius:13px;margin-bottom:7px;border-right:3px solid var(--gold);}
.at{font-size:12px;font-weight:700;color:var(--gold-d);min-width:48px;text-align:center;}
.an{font-size:13px;font-weight:600;color:var(--brown);}
.ac{font-size:11px;color:var(--brown-m);}

/* EXPENSES */
.ei{display:flex;align-items:center;padding:10px 0;border-bottom:1px solid var(--cream-d);}
.ei:last-child{border-bottom:none;}
.eico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;margin-left:9px;flex-shrink:0;}
.en{font-size:12px;font-weight:600;color:var(--brown);}
.ed{font-size:10px;color:var(--brown-m);}
.ea{font-size:13px;font-weight:700;color:var(--err);margin-right:auto;}

/* CHAT */
.cmsg{flex:1;overflow-y:auto;padding:12px 14px 8px;display:flex;flex-direction:column;gap:10px;scrollbar-width:none;}
.cmsg::-webkit-scrollbar{display:none;}
.bbl{max-width:82%;padding:11px 14px;border-radius:17px;font-size:13px;line-height:1.6;animation:bbin .22s ease;position:relative;}
@keyframes bbin{from{opacity:0;transform:scale(.92);}to{opacity:1;transform:scale(1);}}
.bu{background:linear-gradient(135deg,var(--gold-d),var(--gold));color:white;align-self:flex-start;border-bottom-right-radius:4px;}
.ba{background:var(--white);color:var(--brown);align-self:flex-end;border-bottom-left-radius:4px;box-shadow:0 2px 12px var(--sh);border:1px solid rgba(196,149,106,.15);}
.btime{font-size:9px;opacity:.6;margin-top:3px;}
.typing{display:flex;gap:4px;padding:9px 13px;background:var(--white);border-radius:17px;border-bottom-left-radius:4px;align-self:flex-end;box-shadow:0 2px 12px var(--sh);}
.td{width:6px;height:6px;background:var(--gold);border-radius:50%;animation:tb 1.2s infinite;}
.td:nth-child(2){animation-delay:.2s;}.td:nth-child(3){animation-delay:.4s;}
@keyframes tb{0%,60%,100%{transform:translateY(0);opacity:.5;}30%{transform:translateY(-5px);opacity:1;}}
.cbar{padding:11px 14px;background:var(--white);border-top:1px solid var(--cream-d);display:flex;gap:9px;align-items:center;}
.cinp{flex:1;background:var(--cream);border:1.5px solid var(--cream-d);border-radius:20px;padding:9px 14px;font-family:'Tajawal',sans-serif;font-size:13px;outline:none;direction:rtl;transition:border .2s;}
.cinp:focus{border-color:var(--gold);}

/* MODAL */
.mover{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:300;display:flex;align-items:flex-end;justify-content:center;animation:fi .2s ease;}
@keyframes fi{from{opacity:0;}to{opacity:1;}}
.msheet{background:var(--white);border-radius:22px 22px 0 0;padding:22px 18px 34px;width:100%;max-width:420px;animation:su .28s ease;max-height:88vh;overflow-y:auto;}
@keyframes su{from{transform:translateY(100%);}to{transform:translateY(0);}}
.mh{width:38px;height:4px;background:var(--cream-d);border-radius:2px;margin:0 auto 18px;}
.mt{font-size:17px;font-weight:700;margin-bottom:18px;text-align:center;color:var(--brown);font-family:'Amiri',serif;}

/* MISC */
.tag{display:inline-block;padding:3px 9px;border-radius:18px;font-size:10px;font-weight:600;}
.tw{background:#EEF4FF;color:#5B7FD4;}.tf{background:#FFF0EE;color:#E07070;}
.th{background:#EEFAF4;color:#4CAF7D;}.ts{background:#FFF8EE;color:#C4956A;}
.stitle{font-size:15px;font-weight:700;color:var(--brown);margin-bottom:11px;display:flex;justify-content:space-between;align-items:center;}
.sall{font-size:11px;color:var(--gold-d);cursor:pointer;font-weight:600;}
.empty{text-align:center;padding:22px;color:var(--brown-m);font-size:12px;}
.mood-row{display:flex;gap:7px;justify-content:center;margin:7px 0;}
.mbtn{font-size:22px;border:2px solid transparent;background:var(--cream);border-radius:11px;padding:7px 9px;cursor:pointer;transition:all .2s;}
.mbtn:hover,.mbtn.sel{background:var(--cream-d);border-color:var(--gold);transform:scale(1.15);}
.qa-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-bottom:13px;}
.qa{background:var(--white);border-radius:15px;padding:13px 7px 9px;text-align:center;cursor:pointer;box-shadow:0 2px 12px var(--sh);transition:all .2s;border:none;font-family:'Tajawal',sans-serif;}
.qa:hover{transform:translateY(-2px);}
.qai{font-size:22px;margin-bottom:5px;}
.qal{font-size:9px;font-weight:600;color:var(--brown-m);}
.ob{min-height:100vh;background:linear-gradient(160deg,var(--gold-d) 0%,var(--gold) 50%,var(--gold-l) 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 22px;text-align:center;}
.ob-t{font-family:'Amiri',serif;font-size:30px;color:white;margin-bottom:6px;font-weight:700;}
.pg{display:grid;grid-template-columns:1fr 1fr;gap:11px;width:100%;margin-bottom:22px;}
.pc2{background:rgba(255,255,255,.15);border:2px solid rgba(255,255,255,.25);border-radius:15px;padding:16px 10px;cursor:pointer;transition:all .2s;text-align:center;color:white;}
.pc2:hover,.pc2.sel{background:rgba(255,255,255,.3);border-color:rgba(255,255,255,.7);transform:translateY(-2px);}
.pe{font-size:30px;margin-bottom:7px;}.pn{font-size:13px;font-weight:700;}.pd{font-size:10px;opacity:.85;margin-top:3px;}
.rs{display:flex;gap:11px;align-items:flex-start;padding:11px 0;border-bottom:1px solid var(--cream-d);}
.rn{width:26px;height:26px;background:linear-gradient(135deg,var(--gold-d),var(--gold));color:white;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;}
.pf{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--cream-d);}
.je{padding:12px;background:var(--cream);border-radius:13px;margin-bottom:8px;border-right:3px solid var(--purple);}
.je-d{font-size:10px;color:var(--brown-m);margin-bottom:4px;}
.je-t{font-size:13px;color:var(--brown);line-height:1.6;}
.ti{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--cream-d);}
.ti:last-child{border-bottom:none;}
.tchk{width:24px;height:24px;border-radius:7px;border:2px solid var(--cream-d);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;transition:all .2s;flex-shrink:0;color:white;}
.tchk.done{background:var(--ok);border-color:var(--ok);}

/* SUBSCRIPTIONS */
.plan-card{border-radius:20px;padding:20px;margin-bottom:14px;position:relative;overflow:hidden;cursor:pointer;transition:all .25s;border:2px solid transparent;}
.plan-card.free{background:var(--white);border-color:var(--cream-d);}
.plan-card.basic{background:linear-gradient(135deg,#F0F8FF,#E8F4FD);border-color:#7BA7C4;}
.plan-card.premium{background:linear-gradient(135deg,#FFF8EE,#FDF0E0);border-color:var(--gold);}
.plan-card.family{background:linear-gradient(135deg,#F5F0FF,#EEF8FF);border-color:#9B7EC8;}
.plan-card.selected{transform:translateY(-3px);box-shadow:0 8px 28px var(--sh2);}
.plan-badge{position:absolute;top:14px;left:14px;font-size:10px;font-weight:700;padding:3px 9px;border-radius:12px;}
.plan-name{font-size:17px;font-weight:900;margin-bottom:3px;font-family:'Amiri',serif;}
.plan-price{font-size:28px;font-weight:900;line-height:1;}
.plan-period{font-size:11px;color:var(--brown-m);font-weight:500;}
.plan-feat{display:flex;align-items:center;gap:7px;font-size:12px;padding:4px 0;color:var(--brown);}
.plan-feat.off{opacity:.45;text-decoration:line-through;}
.feat-ico{width:18px;height:18px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;}
.feat-ok{background:#EEFAF4;color:var(--ok);}
.feat-no{background:var(--cream-d);color:var(--brown-m);}
.sub-status{border-radius:16px;padding:16px;margin-bottom:14px;display:flex;align-items:center;gap:13px;}
.compare-row{display:flex;align-items:center;padding:9px 0;border-bottom:1px solid var(--cream-d);font-size:12px;gap:8px;}
.compare-row:last-child{border-bottom:none;}
.compare-lbl{flex:1;font-weight:500;}
.compare-cell{width:52px;text-align:center;font-size:14px;}
.faq-item{padding:13px 0;border-bottom:1px solid var(--cream-d);cursor:pointer;}
.faq-item:last-child{border-bottom:none;}
.faq-q{font-size:13px;font-weight:600;display:flex;justify-content:space-between;align-items:center;}
.faq-a{font-size:12px;color:var(--brown-m);margin-top:7px;line-height:1.6;}
.lock-overlay{position:fixed;top:170px;bottom:80px;right:50%;transform:translateX(50%);width:420px;background:rgba(253,248,243,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;backdrop-filter:blur(3px);z-index:150;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.55;}}
@keyframes bbin{from{opacity:0;transform:scale(.92);}to{opacity:1;transform:scale(1);}}
`;

// ═══════════════════════════════════════════
//  CONSTANTS
// ═══════════════════════════════════════════
const CAT_C = {work:"#5B7FD4",family:"#E07070",health:"#4CAF7D",social:"#C4956A"};
const CAT_N = {work:"عمل",family:"عائلة",health:"صحة",social:"اجتماعي"};
const CAT_T = {work:"tw",family:"tf",health:"th",social:"ts"};

const SYS = `أنتِ "مديرة الأعمال الذكية"، مساعدة شخصية ذكية ودودة للمرأة السعودية والعربية.
تتحدثين باللهجة السعودية الخليجية، أسلوبكِ دافئ ومحفّز وموجز.
تراعين السياق الثقافي والعائلي تماماً وتحترمينه.
ردودكِ مختصرة وعملية (3-5 جمل) مع لمسة إنسانية دافئة.
مجالات مساعدتكِ: إدارة الوقت، الميزانية، الصحة، الجمال، المنزل، العلاقات، الدعم النفسي.`;

const INIT_A = [
  {id:1,title:"اجتماع الفريق",time:"09:00",cat:"work",date:"اليوم"},
  {id:2,title:"طبيب الأسنان",time:"14:30",cat:"health",date:"اليوم"},
  {id:3,title:"مدرسة سارة",time:"16:00",cat:"family",date:"اليوم"},
  {id:4,title:"عشاء العائلة",time:"20:00",cat:"social",date:"غداً"},
];
const INIT_E = [
  {id:1,name:"بقالة الدانوب",amount:342,cat:"طعام",ico:"🛒",bg:"#EEFAF4",date:"اليوم"},
  {id:2,name:"صيدلية النهدي",amount:185,cat:"صحة",ico:"💊",bg:"#EEF4FF",date:"أمس"},
  {id:3,name:"ملابس أطفال",amount:620,cat:"تسوق",ico:"👗",bg:"#FFF0EE",date:"أمس"},
  {id:4,name:"مطعم كبسة الريف",amount:230,cat:"طعام",ico:"🍽️",bg:"#FFF8EE",date:"الثلاثاء"},
];

const PLANS = [
  {id:"free",name:"المجانية",price:0,period:"",color:"#6B7280",badge:null,
   features:[{t:"جدولة المواعيد (10/شهر)",ok:true},{t:"تتبع الميزانية (10 مصروفات)",ok:true},{t:"المساعد الذكي (5 رسائل/يوم)",ok:true},{t:"تتبع الصحة الأساسي",ok:true},{t:"ملف الشريك",ok:false},{t:"الدعم النفسي واليوميات",ok:false},{t:"روتين الجمال",ok:false},{t:"إدارة المنزل والوجبات",ok:false}]},
  {id:"basic",name:"الأساسية",price:29,period:"/شهر",color:"#7BA7C4",badge:"الأكثر طلباً",badgeBg:"#7BA7C4",
   features:[{t:"مواعيد وميزانية بلا حدود",ok:true},{t:"المساعد الذكي (50 رسالة/يوم)",ok:true},{t:"الصحة واللياقة الكاملة",ok:true},{t:"إدارة المنزل والوجبات",ok:true},{t:"روتين الجمال والعناية",ok:true},{t:"ملف الشريك",ok:false},{t:"الدعم النفسي واليوميات",ok:false},{t:"تنبيهات صوتية بالاسم",ok:false}]},
  {id:"premium",name:"المميزة",price:59,period:"/شهر",color:"#C4956A",badge:"الأفضل قيمة ✨",badgeBg:"#8B6344",
   features:[{t:"كل مزايا الأساسية",ok:true},{t:"المساعد الذكي بلا حدود",ok:true},{t:"ملف الشريك + اقتراحات هدايا AI",ok:true},{t:"الدعم النفسي + يوميات مشفرة",ok:true},{t:"تنبيهات صوتية بالاسم",ok:true},{t:"تقارير شهرية تفصيلية",ok:true},{t:"أولوية في الدعم الفني",ok:true},{t:"الخطة العائلية",ok:false}]},
  {id:"family",name:"العائلية",price:89,period:"/شهر",color:"#9B7EC8",badge:"قريباً 🚀",badgeBg:"#9B7EC8",
   features:[{t:"كل مزايا المميزة",ok:true},{t:"حتى 5 أفراد من العائلة",ok:true},{t:"جدول مشترك مع الزوج والأطفال",ok:true},{t:"إدارة ميزانية العائلة",ok:true},{t:"تتبع صحة جميع الأفراد",ok:true},{t:"مهام المنزل الموزعة",ok:true}]},
];

const PLAN_LIMITS = {
  free:   {beauty:false,partner:false,journal:false,home:false},
  basic:  {beauty:true, partner:false,journal:false,home:true},
  premium:{beauty:true, partner:true, journal:true, home:true},
  family: {beauty:true, partner:true, journal:true, home:true},
};

// ═══════════════════════════════════════════
//  AI CALLER
// ═══════════════════════════════════════════
async function callAI(messages, onResult) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:SYS,messages})
    });
    const d = await res.json();
    if(d.error) onResult("❌ " + (d.error.message||"خطأ في الاتصال"));
    else onResult(d.content?.[0]?.text||"عذراً حدث خطأ.");
  } catch { onResult("تعذّر الاتصال. تحقق من الإنترنت."); }
}

// ═══════════════════════════════════════════
//  VOICE ENGINE
// ═══════════════════════════════════════════
const Voice = {
  speak(text, userName="") {
    if(!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text.replace(/[*_#`]/g,"").substring(0,400));
    utt.lang="ar-SA"; utt.rate=0.9; utt.pitch=1.1;
    const arV = window.speechSynthesis.getVoices().find(v=>v.lang.startsWith("ar"));
    if(arV) utt.voice=arV;
    window.speechSynthesis.speak(utt);
  },
  remind(title, name) { this.speak(`تذكيري يا ${name}، لديكِ موعد: ${title}`); },
  stop() { window.speechSynthesis?.cancel(); },
  ok() { return !!window.speechSynthesis; },
  listen(onResult, onEnd) {
    const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){ onEnd&&onEnd(); return null; }
    const r=new SR(); r.lang="ar-SA"; r.continuous=false; r.interimResults=false;
    r.onresult=e=>onResult(e.results[0][0].transcript);
    r.onend=()=>onEnd&&onEnd(); r.onerror=()=>onEnd&&onEnd();
    r.start(); return r;
  }
};

// ═══════════════════════════════════════════
//  SHARED COMPONENTS
// ═══════════════════════════════════════════
function Toast({msg,type="info",onClose}) {
  useEffect(()=>{const t=setTimeout(onClose,3500);return()=>clearTimeout(t);},[]);
  const bg=type==="success"?"linear-gradient(135deg,var(--ok),#2E7D5A)":type==="err"?"linear-gradient(135deg,var(--err),#C0392B)":"linear-gradient(135deg,var(--gold-d),var(--gold))";
  return <div style={{position:"fixed",top:20,right:"50%",transform:"translateX(50%)",background:bg,color:"white",borderRadius:16,padding:"12px 20px",zIndex:999,boxShadow:"0 8px 28px rgba(0,0,0,.25)",textAlign:"center",maxWidth:300,fontSize:13,fontWeight:600,fontFamily:"Tajawal,sans-serif",animation:"bbin .3s ease"}}>{msg}</div>;
}

function Hdr({sub,title,badge,avatar,onAv}) {
  return (
    <div className="hdr">
      <div className="hdr-sub">{sub}</div>
      <div className="hdr-title">{title}</div>
      {badge&&<div className="hdr-date">{badge}</div>}
      <div className="hdr-av" onClick={onAv}>{avatar}</div>
    </div>
  );
}

function Modal({title,onClose,children}) {
  return (
    <div className="mover" onClick={e=>e.currentTarget===e.target&&onClose()}>
      <div className="msheet">
        <div className="mh"/><div className="mt">{title}</div>{children}
      </div>
    </div>
  );
}

function LockOverlay({planId, required, setPage}) {
  const names={basic:"الأساسية",premium:"المميزة",family:"العائلية"};
  return (
    <div className="lock-overlay">
      <div style={{fontSize:36}}>🔒</div>
      <div style={{fontSize:14,fontWeight:700,color:"var(--brown)"}}>هذه الميزة تحتاج خطة {names[required]}</div>
      <div style={{fontSize:12,color:"var(--brown-m)"}}>خطتك الحالية: {PLANS.find(p=>p.id===planId)?.name}</div>
      <button className="btn" style={{width:"auto",padding:"10px 24px",fontSize:13}} onClick={()=>setPage("subscription")}>
        ترقية الخطة 💎
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════
//  PERSONALITY QUIZ DATA
// ═══════════════════════════════════════════
const QUIZ = [
  {
    id:"q1", text:"عندما يكون يومك مزدحماً جداً، ما أول شيء تفعلينه؟",
    opts:[
      {text:"أكتب قائمة بالمهام وأرتّبها حسب الأولوية",       scores:{practical:3,balanced:1}},
      {text:"أتصل بشخص قريب مني وأحكيله عن ضغطي",            scores:{emotional:3,balanced:1}},
      {text:"أجلس وأفكر في أفضل خطة عملية وعاطفية معاً",      scores:{balanced:3,practical:1}},
      {text:"أبحث عن طريقة مبتكرة غير تقليدية لحل المشكلة",   scores:{creative:3,balanced:1}},
    ]
  },
  {
    id:"q2", text:"كيف تصفين طريقة اتخاذك للقرارات؟",
    opts:[
      {text:"بالمنطق والأرقام والحقائق دائماً",                scores:{practical:3,balanced:1}},
      {text:"بالحدس والمشاعر والتأثير على من أحبهم",           scores:{emotional:3,creative:1}},
      {text:"أوازن بين العقل والقلب حسب الموقف",              scores:{balanced:3,practical:1}},
      {text:"أجرّب أفكاراً جديدة وغير متوقعة",                scores:{creative:3,emotional:1}},
    ]
  },
  {
    id:"q3", text:"ما الذي يجعلك تشعرين بالإنجاز في نهاية اليوم؟",
    opts:[
      {text:"إنهاء كل المهام الموجودة في قائمتي",              scores:{practical:3,balanced:1}},
      {text:"قضاء وقت ممتع مع عائلتي أو صديقاتي",             scores:{emotional:3,balanced:1}},
      {text:"التوازن بين العمل والبيت والوقت لنفسي",           scores:{balanced:3,practical:1}},
      {text:"تجربة شيء جديد أو إبداعي لم أفعله من قبل",       scores:{creative:3,emotional:1}},
    ]
  },
  {
    id:"q4", text:"عندما تواجهك مشكلة في المنزل أو العمل، كيف تتعاملين معها؟",
    opts:[
      {text:"أحللها خطوة بخطوة وأجد حلاً عملياً سريعاً",      scores:{practical:3,balanced:1}},
      {text:"أتحدث عنها مع شخص أثق به وأطلب الدعم",           scores:{emotional:3,balanced:1}},
      {text:"أنظر للصورة الكاملة وأوازن بين الحلول",           scores:{balanced:3,creative:1}},
      {text:"أفكر خارج الصندوق وأجد حلاً غير تقليدي",         scores:{creative:3,practical:1}},
    ]
  },
  {
    id:"q5", text:"ما أسلوب التواصل الذي تفضلينه مع المساعد الذكي؟",
    opts:[
      {text:"ردود مختصرة ونقاط واضحة بدون مقدمات",            scores:{practical:3,balanced:1}},
      {text:"أسلوب دافئ وودود يشعرني بالاهتمام",              scores:{emotional:3,balanced:1}},
      {text:"توازن بين الجانب العملي والإنساني",               scores:{balanced:3,practical:1}},
      {text:"أفكار إبداعية وخيارات متنوعة وغير متوقعة",       scores:{creative:3,emotional:1}},
    ]
  },
  {
    id:"q6", text:"كيف تخططين لأسبوعك عادةً؟",
    opts:[
      {text:"جدول دقيق بالمواعيد والمهام والأولويات",          scores:{practical:3,balanced:1}},
      {text:"أتدفق مع الأحداث وأعطي الأولوية للعلاقات",       scores:{emotional:3,creative:1}},
      {text:"خطة مرنة تجمع بين الالتزامات والوقت الحر",       scores:{balanced:3,practical:1}},
      {text:"أحب المفاجآت وأتكيّف مع كل يوم بشكل مختلف",     scores:{creative:3,emotional:1}},
    ]
  },
  {
    id:"q7", text:"ما أهم شيء تبحثين عنه في تطبيق مساعد شخصي؟",
    opts:[
      {text:"الكفاءة والسرعة وإنجاز المهام",                   scores:{practical:3,balanced:1}},
      {text:"الدعم العاطفي والتفاهم والاهتمام",                scores:{emotional:3,balanced:1}},
      {text:"التوازن الشامل بين كل جوانب الحياة",             scores:{balanced:3,practical:1}},
      {text:"الأفكار الجديدة والإلهام والإبداع",               scores:{creative:3,emotional:1}},
    ]
  },
];

const PERS_INFO = {
  practical: {
    e:"📋", n:"العملية المنظّمة",
    desc:"أنتِ شخصية منطقية تحب التنظيم والوضوح. المساعد سيقدم لكِ خطوات مباشرة وقوائم منظمة.",
    color:"#5B7FD4", bg:"#EEF4FF"
  },
  emotional: {
    e:"💛", n:"العاطفية الاجتماعية",
    desc:"أنتِ شخصية دافئة تقدّر العلاقات والدعم. المساعد سيتحدث معكِ بأسلوب ودود ومحفّز.",
    color:"#E07070", bg:"#FFF0EE"
  },
  balanced: {
    e:"⚖️", n:"المتوازنة الشاملة",
    desc:"أنتِ شخصية متكاملة تجمع العقل والقلب. المساعد سيوازن بين العملي والإنساني.",
    color:"#4CAF7D", bg:"#EEFAF4"
  },
  creative: {
    e:"✨", n:"المبدعة المتجددة",
    desc:"أنتِ شخصية مبتكرة تحب التجديد. المساعد سيقدم لكِ أفكاراً ملهمة وخيارات متنوعة.",
    color:"#9B7EC8", bg:"#F5F0FF"
  },
};

function calcPersonality(answers) {
  const scores = {practical:0, emotional:0, balanced:0, creative:0};
  answers.forEach(a => {
    Object.entries(a.scores).forEach(([k,v]) => { scores[k] = (scores[k]||0) + v; });
  });
  return Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
}

// ═══════════════════════════════════════════
//  1. ONBOARDING — with personality quiz
// ═══════════════════════════════════════════
function Onboarding({onDone}) {
  // steps: 0=welcome, 1..7=quiz questions, 8=result
  const [step,setStep]   = useState(0);
  const [name,setName]   = useState("");
  const [answers,setAnswers] = useState([]);
  const [selOpt,setSelOpt]   = useState(null);
  const [result,setResult]   = useState(null);

  const wS={background:"rgba(255,255,255,.2)",border:"2px solid rgba(255,255,255,.3)",color:"white",fontFamily:"Tajawal,sans-serif"};

  const qIndex  = step - 1;           // 0-based question index
  const isQuiz  = step >= 1 && step <= QUIZ.length;
  const curQ    = isQuiz ? QUIZ[qIndex] : null;
  const progress= isQuiz ? Math.round((step / QUIZ.length) * 100) : 0;

  const nextQ = () => {
    if(!selOpt) return;
    const newAnswers = [...answers, selOpt];
    setAnswers(newAnswers);
    setSelOpt(null);
    if(step === QUIZ.length) {
      // Calculate result
      const pers = calcPersonality(newAnswers);
      setResult(pers);
      setStep(QUIZ.length + 1);
    } else {
      setStep(s => s + 1);
    }
  };

  const prevQ = () => {
    if(step <= 1) return;
    setAnswers(a => a.slice(0,-1));
    setSelOpt(null);
    setStep(s => s - 1);
  };

  return (
    <div className="ob" style={{justifyContent:"flex-start",paddingTop:60,overflowY:"auto",minHeight:"100vh"}}>
      <style>{S}</style>

      {/* ── STEP 0: Welcome + Name ── */}
      {step===0 && <>
        <div style={{fontSize:60,marginBottom:14,filter:"drop-shadow(0 4px 8px rgba(0,0,0,.2))"}}>🌟</div>
        <h1 className="ob-t">مديرة الأعمال الذكية</h1>
        <p style={{fontSize:14,color:"rgba(255,255,255,.85)",marginBottom:36,lineHeight:1.7}}>
          مساعدتك الشخصية الذكية<br/>
          لحياة أكثر تنظيماً وسعادة ✨
        </p>
        <div style={{width:"100%",marginBottom:20}}>
          <label className="ilbl" style={{color:"rgba(255,255,255,.9)",fontSize:13}}>اسمك الكريم</label>
          <input className="inp" placeholder="أدخلي اسمك…" value={name}
            onChange={e=>setName(e.target.value)} style={wS}
            onKeyDown={e=>e.key==="Enter"&&name.trim()&&setStep(1)}/>
        </div>
        <div style={{width:"100%",padding:"12px 14px",background:"rgba(255,255,255,.15)",borderRadius:14,marginBottom:24,fontSize:12,color:"rgba(255,255,255,.9)",lineHeight:1.7,textAlign:"right"}}>
          <div style={{fontWeight:700,marginBottom:4}}>📋 استبيان تحديد الشخصية</div>
          سنطرح عليكِ <strong>7 أسئلة قصيرة</strong> لتحديد شخصيتك وتخصيص تجربة المساعد بشكل دقيق.
          يُملأ مرة واحدة فقط عند التسجيل.
        </div>
        <button className="btn"
          style={{background:"rgba(255,255,255,.25)",border:"2px solid rgba(255,255,255,.5)",borderRadius:15,fontSize:15}}
          onClick={()=>name.trim()&&setStep(1)}>
          ابدئي الاستبيان ←
        </button>
      </>}

      {/* ── STEPS 1-7: Quiz questions ── */}
      {isQuiz && curQ && <>
        {/* Progress bar */}
        <div style={{width:"100%",marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"rgba(255,255,255,.8)",marginBottom:6}}>
            <span>السؤال {step} من {QUIZ.length}</span>
            <span>{progress}%</span>
          </div>
          <div style={{background:"rgba(255,255,255,.2)",borderRadius:8,height:6,overflow:"hidden"}}>
            <div style={{width:`${progress}%`,height:"100%",background:"white",borderRadius:8,transition:"width .4s ease"}}/>
          </div>
        </div>

        {/* Question */}
        <div style={{width:"100%",background:"rgba(255,255,255,.15)",borderRadius:18,padding:"20px 16px",marginBottom:16,textAlign:"right"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,.7)",marginBottom:8,fontWeight:600}}>
            السؤال {step}
          </div>
          <div style={{fontSize:15,fontWeight:700,color:"white",lineHeight:1.6}}>
            {curQ.text}
          </div>
        </div>

        {/* Options */}
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
          {curQ.opts.map((opt,i)=>{
            const isSel = selOpt === opt;
            return (
              <div key={i} onClick={()=>setSelOpt(opt)}
                style={{
                  background: isSel?"rgba(255,255,255,.35)":"rgba(255,255,255,.12)",
                  border: `2px solid ${isSel?"rgba(255,255,255,.9)":"rgba(255,255,255,.25)"}`,
                  borderRadius:14, padding:"13px 16px", cursor:"pointer",
                  transition:"all .2s", textAlign:"right",
                  transform: isSel?"scale(1.01)":"scale(1)",
                  display:"flex", alignItems:"center", gap:10
                }}>
                <div style={{
                  width:22,height:22,borderRadius:"50%",flexShrink:0,
                  border:"2px solid rgba(255,255,255,.6)",
                  background: isSel?"white":"transparent",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:12,color:"var(--gold-d)",fontWeight:700,transition:"all .2s"
                }}>{isSel?"✓":""}</div>
                <span style={{fontSize:13,color:"white",lineHeight:1.5,fontWeight:isSel?600:400}}>
                  {opt.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div style={{display:"flex",gap:10,width:"100%"}}>
          {step > 1 && (
            <button onClick={prevQ}
              style={{flex:1,padding:"12px",background:"rgba(255,255,255,.15)",border:"2px solid rgba(255,255,255,.3)",borderRadius:13,color:"white",fontFamily:"Tajawal,sans-serif",fontSize:13,cursor:"pointer"}}>
              → السابق
            </button>
          )}
          <button onClick={nextQ} disabled={!selOpt}
            style={{flex:2,padding:"12px",background:selOpt?"rgba(255,255,255,.3)":"rgba(255,255,255,.1)",border:"2px solid rgba(255,255,255,.4)",borderRadius:13,color:"white",fontFamily:"Tajawal,sans-serif",fontSize:14,fontWeight:700,cursor:selOpt?"pointer":"not-allowed",opacity:selOpt?1:.6,transition:"all .2s"}}>
            {step===QUIZ.length ? "عرض نتيجتي 🎯" : "التالي ←"}
          </button>
        </div>
      </>}

      {/* ── STEP 8: Result ── */}
      {step === QUIZ.length + 1 && result && (()=>{
        const info = PERS_INFO[result];
        return <>
          <div style={{fontSize:64,marginBottom:16,filter:"drop-shadow(0 4px 12px rgba(0,0,0,.3))"}}>
            {info.e}
          </div>
          <div style={{fontSize:13,color:"rgba(255,255,255,.8)",marginBottom:6}}>
            شخصيتكِ هي
          </div>
          <h2 style={{fontSize:24,fontWeight:900,color:"white",marginBottom:12,fontFamily:"Amiri,serif"}}>
            {info.n}
          </h2>

          {/* Score breakdown */}
          <div style={{width:"100%",background:"rgba(255,255,255,.15)",borderRadius:18,padding:"18px 16px",marginBottom:20,textAlign:"right"}}>
            <div style={{fontSize:13,color:"rgba(255,255,255,.9)",lineHeight:1.8}}>
              {info.desc}
            </div>
          </div>

          {/* What this means */}
          <div style={{width:"100%",background:"rgba(255,255,255,.12)",borderRadius:16,padding:"14px 16px",marginBottom:24,textAlign:"right"}}>
            <div style={{fontSize:11,color:"rgba(255,255,255,.7)",fontWeight:700,marginBottom:8}}>
              🎯 كيف سيتكيّف المساعد معكِ
            </div>
            {result==="practical"&&<div style={{fontSize:12,color:"rgba(255,255,255,.85)",lineHeight:1.7}}>
              ✦ ردود مباشرة ومختصرة<br/>
              ✦ قوائم وخطوات منظمة<br/>
              ✦ أرقام ومعلومات دقيقة بدون حشو
            </div>}
            {result==="emotional"&&<div style={{fontSize:12,color:"rgba(255,255,255,.85)",lineHeight:1.7}}>
              ✦ أسلوب دافئ وودود<br/>
              ✦ دعم نفسي واهتمام حقيقي<br/>
              ✦ مراعاة مشاعرك في كل رد
            </div>}
            {result==="balanced"&&<div style={{fontSize:12,color:"rgba(255,255,255,.85)",lineHeight:1.7}}>
              ✦ توازن بين العملي والعاطفي<br/>
              ✦ حلول شاملة لكل جوانب الحياة<br/>
              ✦ مرونة في الأسلوب حسب الموقف
            </div>}
            {result==="creative"&&<div style={{fontSize:12,color:"rgba(255,255,255,.85)",lineHeight:1.7}}>
              ✦ أفكار إبداعية وغير متوقعة<br/>
              ✦ خيارات متنوعة في كل موقف<br/>
              ✦ إلهام يومي وتجديد مستمر
            </div>}
          </div>

          <button className="btn"
            style={{background:"rgba(255,255,255,.28)",border:"2px solid rgba(255,255,255,.5)",borderRadius:15,fontSize:15,padding:"14px"}}
            onClick={()=>onDone({name, pers:result})}>
            ابدئي رحلتكِ مع مديرتكِ 🚀
          </button>
          <div style={{fontSize:11,color:"rgba(255,255,255,.6)",marginTop:12,textAlign:"center"}}>
            يمكن تغيير هذه الإعدادات لاحقاً من الملف الشخصي
          </div>
        </>;
      })()}
    </div>
  );
}

// ═══════════════════════════════════════════
//  2. DASHBOARD
// ═══════════════════════════════════════════
function Dashboard({user,setPage,appts,expenses,sub,onSettings}) {
  const [mood,setMood]=useState("");
  const today=new Date().toLocaleDateString("ar-SA",{weekday:"long",day:"numeric",month:"long"});
  const spent=expenses.reduce((s,e)=>s+e.amount,0);
  const pct=Math.round((spent/3000)*100);
  const todayA=appts.filter(a=>a.date==="اليوم");
  const curPlan=PLANS.find(p=>p.id===sub.plan);
  return (<>
    <Hdr sub="صباح النور ✨" title={user.name} badge={today} avatar="⚙️" onAv={onSettings}/>
    <div className="pc">
      {/* Mood tracker */}
      <div className="card" style={{marginBottom:13}}>
        <div style={{fontSize:12,fontWeight:600,color:"var(--brown-m)",marginBottom:7}}>كيف حالك اليوم؟</div>
        <div className="mood-row">{["😔","😐","🙂","😊","🌟"].map(m=><button key={m} className={`mbtn ${mood===m?"sel":""}`} onClick={()=>setMood(m)}>{m}</button>)}</div>
        {mood&&<div style={{textAlign:"center",fontSize:11,color:"var(--gold-d)",marginTop:3}}>شكراً لمشاركتنا {mood}</div>}
      </div>

      {/* Subscription banner */}
      {sub.plan==="free"&&(
        <div onClick={()=>setPage("subscription")} style={{background:"linear-gradient(135deg,var(--gold-d),var(--gold))",borderRadius:16,padding:"13px 16px",marginBottom:13,cursor:"pointer",display:"flex",alignItems:"center",gap:12}}>
          <div style={{fontSize:26}}>💎</div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:"white"}}>جرّبي المميزة 7 أيام مجاناً</div><div style={{fontSize:11,color:"rgba(255,255,255,.8)"}}>افتحي ملف الشريك، اليوميات، والدعم النفسي</div></div>
          <div style={{color:"rgba(255,255,255,.8)",fontSize:18}}>←</div>
        </div>
      )}

      {/* Quick actions — 8 modules from scope */}
      <div className="stitle">الإجراءات السريعة</div>
      <div className="qa-grid">
        {[["🤖","المساعد","chat"],["📅","مواعيدي","calendar"],["💰","ميزانيتي","budget"],["💚","صحتي","health"],["💄","جمالي","beauty"],["❤️","شريكي","partner"],["🏠","منزلي","home2"],["📔","يومياتي","journal"]].map(([i,l,p])=>(
          <button key={p} className="qa" onClick={()=>setPage(p)}><div className="qai">{i}</div><div className="qal">{l}</div></button>
        ))}
      </div>

      {/* Stats */}
      <div className="srow">
        <div className="sc"><div style={{fontSize:20,marginBottom:6}}>📅</div><div className="sv">{todayA.length}</div><div className="sl">مواعيد اليوم</div></div>
        <div className="sc"><div style={{fontSize:20,marginBottom:6}}>💰</div><div className="sv">{spent.toLocaleString()}</div><div className="sl">مصروف الشهر ر.س</div></div>
      </div>

      {/* Budget bar */}
      <div className="card">
        <div className="ctitle"><div className="ctico" style={{background:"#FFF8EE"}}>💳</div>ميزانية الشهر</div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--brown-m)",marginBottom:3}}>
          <span>مصروف: {spent.toLocaleString()} ر.س</span><span>متبقي: {(3000-spent).toLocaleString()} ر.س</span>
        </div>
        <div className="pbar"><div className="pfill" style={{width:`${Math.min(pct,100)}%`,background:pct>80?"var(--err)":"linear-gradient(90deg,var(--gold-d),var(--gold))"}}/></div>
        <div style={{fontSize:10,color:pct>80?"var(--err)":"var(--brown-m)",textAlign:"left"}}>{pct}% من 3,000 ر.س</div>
      </div>

      {/* Today's appointments */}
      <div className="stitle">مواعيد اليوم <span className="sall" onClick={()=>setPage("calendar")}>عرض الكل</span></div>
      {todayA.length===0
        ?<div className="empty">لا مواعيد اليوم 📅</div>
        :todayA.map(a=>(
          <div key={a.id} className="ai" style={{borderRightColor:CAT_C[a.cat]}}>
            <div className="at">{a.time}</div>
            <div style={{flex:1}}><div className="an">{a.title}</div><div className="ac">{CAT_N[a.cat]}</div></div>
            <span className={`tag ${CAT_T[a.cat]}`}>{CAT_N[a.cat]}</span>
          </div>
        ))
      }
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  3. CHAT — AI + Voice I/O
// ═══════════════════════════════════════════
function Chat({user}) {
  const [msgs,setMsgs]       = useState([{role:"ai",text:`أهلاً ${user.name}! 🌟 أنا مديرتك الذكية، كيف أقدر أساعدك اليوم؟`,t:"الآن"}]);
  const [inp,setInp]         = useState("");
  const [loading,setLoading] = useState(false);
  const [speaking,setSpeaking] = useState(false);
  const [listening,setListening] = useState(false);
  const [autoSpeak,setAutoSpeak] = useState(true);
  const [rec,setRec]         = useState(null);
  const endRef               = useRef(null);

  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs,loading]);

  const now = () => new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});

  const speak = (text) => {
    if(!autoSpeak||!Voice.ok()) return;
    setSpeaking(true);
    Voice.speak(text, user.name);
    setTimeout(()=>setSpeaking(false), Math.min(text.length*65,13000));
  };

  const toggleListen = () => {
    if(listening){ rec?.stop(); setListening(false); return; }
    setListening(true);
    const r = Voice.listen(
      txt=>{ setInp(txt); setListening(false); },
      ()=>setListening(false)
    );
    setRec(r);
    if(!r) setListening(false);
  };

  const send = (override) => {
    const txt=(override||inp).trim();
    if(!txt||loading) return;
    setInp("");
    const uMsg={role:"user",text:txt,t:now()};
    setMsgs(p=>[...p,uMsg]);
    setLoading(true);
    const hist=[...msgs,uMsg].map(m=>({role:m.role==="ai"?"assistant":"user",content:m.text}));
    callAI(hist, reply=>{
      setMsgs(p=>[...p,{role:"ai",text:reply,t:now()}]);
      setLoading(false);
      speak(reply);
    });
  };

  const SUGG=["رتّبي لي جدول اليوم","كيف أوفّر في مصاريفي؟","اقترحي وجبة صحية","أنا متعبة ساعديني","أفكار لمفاجأة زوجي"];
  const ttsOk=Voice.ok();
  const sttOk=!!(window.SpeechRecognition||window.webkitSpeechRecognition);

  return (<>
    <Hdr sub="مساعدتك الشخصية 🤖" title="مديرة الأعمال الذكية" avatar="🌟"/>
    {/* Voice bar */}
    <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",background:"var(--white)",borderBottom:"1px solid var(--cream-d)",flexWrap:"wrap"}}>
      {ttsOk&&(
        <button onClick={()=>setAutoSpeak(a=>!a)}
          style={{display:"flex",alignItems:"center",gap:5,background:autoSpeak?"#EEFAF4":"var(--cream-d)",border:`1.5px solid ${autoSpeak?"var(--ok)":"var(--cream-d)"}`,borderRadius:20,padding:"5px 11px",fontSize:11,fontWeight:600,color:autoSpeak?"var(--ok)":"var(--brown-m)",cursor:"pointer",fontFamily:"Tajawal,sans-serif"}}>
          {autoSpeak?"🔊 الصوت فعّال":"🔇 الصوت معطّل"}
        </button>
      )}
      {speaking&&(
        <button onClick={()=>{Voice.stop();setSpeaking(false);}}
          style={{background:"#FFF0EE",border:"1.5px solid var(--err)",borderRadius:20,padding:"5px 11px",fontSize:11,fontWeight:600,color:"var(--err)",cursor:"pointer",fontFamily:"Tajawal,sans-serif",animation:"pulse 1s infinite"}}>
          ⏹ إيقاف القراءة
        </button>
      )}
    </div>

    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 234px)"}}>
      <div className="cmsg">
        {msgs.length===1&&(
          <div style={{display:"flex",flexWrap:"wrap",gap:7,paddingBottom:6}}>
            {SUGG.map(s=><button key={s} onClick={()=>send(s)} style={{background:"var(--cream-d)",border:"1px solid rgba(196,149,106,.3)",borderRadius:18,padding:"5px 11px",fontSize:11,color:"var(--brown)",cursor:"pointer",fontFamily:"Tajawal,sans-serif"}}>{s}</button>)}
          </div>
        )}
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",flexDirection:"column",alignItems:m.role==="user"?"flex-start":"flex-end"}}>
            <div className={`bbl ${m.role==="user"?"bu":"ba"}`}>
              {m.text}
              {m.role==="ai"&&ttsOk&&(
                <button onClick={()=>speak(m.text)} style={{position:"absolute",bottom:-7,left:-7,width:22,height:22,borderRadius:"50%",background:"var(--gold)",border:"none",cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 1px 6px var(--sh)"}}>🔊</button>
              )}
            </div>
            <div className="btime" style={{alignSelf:m.role==="user"?"flex-start":"flex-end",padding:"0 4px"}}>{m.t}</div>
          </div>
        ))}
        {loading&&<div style={{display:"flex",justifyContent:"flex-end"}}><div className="typing"><div className="td"/><div className="td"/><div className="td"/></div></div>}
        <div ref={endRef}/>
      </div>
      <div className="cbar">
        {sttOk&&(
          <button onClick={toggleListen} style={{width:40,height:40,borderRadius:"50%",border:"none",cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",background:listening?"var(--err)":"var(--cream-d)",animation:listening?"pulse 1s infinite":"none",flexShrink:0}}>
            {listening?"⏹":"🎤"}
          </button>
        )}
        <input className="cinp" placeholder={listening?"🎤 جاري الاستماع…":"اكتبي أو تكلّمي…"} value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} disabled={listening}/>
        <button className="bico" onClick={()=>send()} disabled={loading||listening}>{loading?"⏳":"↑"}</button>
      </div>
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  4. CALENDAR — with voice reminders
// ═══════════════════════════════════════════
function Calendar({appts,setAppts,userName}) {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({title:"",time:"",cat:"work",date:"اليوم"});
  const [toast,setToast]=useState(null);
  const ttsOk=Voice.ok();

  const add=()=>{ if(!form.title||!form.time)return; setAppts(p=>[...p,{...form,id:Date.now()}]); setForm({title:"",time:"",cat:"work",date:"اليوم"}); setModal(false); };
  const del=id=>setAppts(p=>p.filter(a=>a.id!==id));
  const remind=a=>{ Voice.remind(a.title,userName); setToast(`🔔 تذكير: ${a.title}`); };

  const todayA=appts.filter(a=>a.date==="اليوم");
  const tmrwA=appts.filter(a=>a.date==="غداً");

  const ApptRow=({a})=>(
    <div className="ai" style={{borderRightColor:CAT_C[a.cat]}}>
      <div className="at">{a.time}</div>
      <div style={{flex:1}}><div className="an">{a.title}</div><div className="ac">{CAT_N[a.cat]}</div></div>
      <div style={{display:"flex",gap:6,alignItems:"center"}}>
        {ttsOk&&<button onClick={()=>remind(a)} title="تذكير صوتي" style={{background:"none",border:"none",cursor:"pointer",fontSize:16}}>🔔</button>}
        <button onClick={()=>del(a.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:15}}>🗑️</button>
      </div>
    </div>
  );

  return (<>
    <Hdr sub="جدولك الزمني 📅" title="مواعيدي" avatar="📆"/>
    {toast&&<Toast msg={toast} onClose={()=>setToast(null)}/>}
    <div className="pc">
      {ttsOk&&<div style={{background:"#EEFAF4",border:"1px solid rgba(76,175,125,.2)",borderRadius:12,padding:"9px 14px",marginBottom:12,fontSize:11,color:"var(--ok)"}}>🔔 اضغطي على الجرس لسماع تذكير صوتي باسمكِ</div>}
      <button className="btn" onClick={()=>setModal(true)} style={{marginBottom:15}}>➕ إضافة موعد</button>
      <div className="stitle">اليوم ({todayA.length})</div>
      {todayA.length===0?<div className="empty">لا مواعيد اليوم 📅</div>:todayA.map(a=><ApptRow key={a.id} a={a}/>)}
      {tmrwA.length>0&&<>
        <div className="stitle" style={{marginTop:8}}>غداً ({tmrwA.length})</div>
        {tmrwA.map(a=><ApptRow key={a.id} a={a}/>)}
      </>}
    </div>
    {modal&&<Modal title="موعد جديد" onClose={()=>setModal(false)}>
      <div className="ig"><label className="ilbl">العنوان</label><input className="inp" placeholder="اجتماع العمل…" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
        <div className="ig"><label className="ilbl">الوقت</label><input type="time" className="inp" value={form.time} onChange={e=>setForm(f=>({...f,time:e.target.value}))}/></div>
        <div className="ig"><label className="ilbl">اليوم</label><select className="inp" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))}><option value="اليوم">اليوم</option><option value="غداً">غداً</option></select></div>
      </div>
      <div className="ig"><label className="ilbl">التصنيف</label><select className="inp" value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}><option value="work">💼 عمل</option><option value="family">👨‍👩‍👧 عائلة</option><option value="health">💊 صحة</option><option value="social">🤝 اجتماعي</option></select></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}><button className="btn2" onClick={()=>setModal(false)}>إلغاء</button><button className="btn" onClick={add}>حفظ ✓</button></div>
    </Modal>}
  </>);
}

// ═══════════════════════════════════════════
//  5. BUDGET
// ═══════════════════════════════════════════
function Budget({expenses,setExpenses}) {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",amount:"",cat:"طعام"});
  const BUDGET=3000;
  const total=expenses.reduce((s,e)=>s+e.amount,0);
  const pct=Math.round((total/BUDGET)*100);
  const CICO={"طعام":"🛒","صحة":"💊","تسوق":"👗","ترفيه":"🎬","تعليم":"📚","مواصلات":"🚗","أخرى":"📦"};
  const CBARS=["var(--gold)","#4CAF7D","#5B7FD4","#E07070","#C47BB5","#7BA7C4"];
  const byCat=expenses.reduce((a,e)=>{a[e.cat]=(a[e.cat]||0)+e.amount;return a;},{});
  const add=()=>{ if(!form.name||!form.amount)return; setExpenses(p=>[...p,{id:Date.now(),name:form.name,amount:parseFloat(form.amount),cat:form.cat,ico:CICO[form.cat]||"📦",bg:"#FFF8EE",date:"اليوم"}]); setForm({name:"",amount:"",cat:"طعام"}); setModal(false); };

  return (<>
    <Hdr sub="تتبع مصروفاتك 💰" title="ميزانيتي" avatar="💳"/>
    <div className="pc">
      <div className="card" style={{background:"linear-gradient(135deg,var(--gold-d),var(--gold))",color:"white",border:"none"}}>
        <div style={{fontSize:12,opacity:.85}}>إجمالي المصروف هذا الشهر</div>
        <div style={{fontSize:34,fontWeight:900,margin:"4px 0"}}>{total.toLocaleString()} <span style={{fontSize:15}}>ر.س</span></div>
        <div style={{background:"rgba(255,255,255,.2)",borderRadius:8,height:8,marginTop:11,overflow:"hidden"}}>
          <div style={{width:`${Math.min(pct,100)}%`,height:"100%",background:"white",borderRadius:8,transition:"width 1s ease"}}/>
        </div>
        <div style={{fontSize:11,marginTop:4,opacity:.85}}>متبقي: {Math.max(BUDGET-total,0).toLocaleString()} ر.س</div>
      </div>
      <div className="card">
        <div className="ctitle"><div className="ctico" style={{background:"#FFF8EE"}}>📊</div>توزيع المصروفات</div>
        {Object.entries(byCat).map(([c,a],i)=>(
          <div key={c} style={{marginBottom:9}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:3}}><span style={{fontWeight:600}}>{c}</span><span style={{color:"var(--brown-m)"}}>{a.toLocaleString()} ر.س</span></div>
            <div className="pbar"><div className="pfill" style={{width:`${Math.round((a/total)*100)}%`,background:CBARS[i%CBARS.length]}}/></div>
          </div>
        ))}
      </div>
      <button className="btn" onClick={()=>setModal(true)} style={{marginBottom:15}}>➕ تسجيل مصروف</button>
      <div className="stitle">آخر المصروفات</div>
      <div className="card">
        {expenses.map(e=>(
          <div key={e.id} className="ei">
            <div className="eico" style={{background:e.bg}}>{e.ico}</div>
            <div style={{flex:1}}><div className="en">{e.name}</div><div className="ed">{e.cat} · {e.date}</div></div>
            <div className="ea">-{e.amount.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
    {modal&&<Modal title="مصروف جديد" onClose={()=>setModal(false)}>
      <div className="ig"><label className="ilbl">الوصف</label><input className="inp" placeholder="بقالة الأسبوع…" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
        <div className="ig"><label className="ilbl">المبلغ ر.س</label><input type="number" className="inp" placeholder="0" value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))}/></div>
        <div className="ig"><label className="ilbl">التصنيف</label><select className="inp" value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}>{Object.keys(CICO).map(c=><option key={c}>{c}</option>)}</select></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}><button className="btn2" onClick={()=>setModal(false)}>إلغاء</button><button className="btn" onClick={add}>حفظ ✓</button></div>
    </Modal>}
  </>);
}

// ═══════════════════════════════════════════
//  6. HEALTH
// ═══════════════════════════════════════════
function Health() {
  const [meds,setMeds]=useState([{id:1,name:"فيتامين د",time:"07:00",done:true},{id:2,name:"أوميغا 3",time:"08:00",done:false},{id:3,name:"حديد",time:"14:00",done:false},{id:4,name:"كالسيوم",time:"21:00",done:false}]);
  const [water,setWater]=useState(4);
  const toggle=id=>setMeds(p=>p.map(m=>m.id===id?{...m,done:!m.done}:m));
  const exs=[{n:"تمارين الإطالة",d:"10 دقائق",e:"🧘‍♀️",lv:"سهل"},{n:"المشي السريع",d:"20 دقيقة",e:"🚶‍♀️",lv:"متوسط"},{n:"تمارين البطن",d:"15 دقيقة",e:"💪",lv:"متوسط"},{n:"اليوغا الصباحية",d:"25 دقيقة",e:"🌅",lv:"سهل"}];
  return (<>
    <Hdr sub="صحتك أولاً 💚" title="صحتي" avatar="🌿"/>
    <div className="pc">
      <div className="srow">
        <div className="sc"><div style={{fontSize:20,marginBottom:6}}>👣</div><div className="sv">6,240</div><div className="sl">خطوة من 8,000</div><div className="pbar"><div className="pfill" style={{width:"78%",background:"linear-gradient(90deg,#4CAF7D,#7BC8A4)"}}/></div></div>
        <div className="sc">
          <div style={{fontSize:20,marginBottom:6}}>💧</div>
          <div style={{display:"flex",alignItems:"baseline",gap:2}}><div className="sv">{water}</div><div style={{fontSize:13,color:"var(--brown-m)"}}>/8</div></div>
          <div className="sl">أكواب ماء</div>
          <div style={{display:"flex",gap:2,marginTop:7}}>{Array.from({length:8}).map((_,i)=><div key={i} style={{flex:1,height:5,borderRadius:3,background:i<water?"#7BA7C4":"var(--cream-d)",cursor:"pointer"}} onClick={()=>setWater(i+1)}/>)}</div>
        </div>
      </div>
      <div className="card">
        <div className="ctitle"><div className="ctico" style={{background:"#EEF4FF"}}>💊</div>أدويتي ومكملاتي</div>
        {meds.map(m=>(
          <div key={m.id} style={{display:"flex",alignItems:"center",gap:11,padding:"9px 0",borderBottom:"1px solid var(--cream-d)"}}>
            <button onClick={()=>toggle(m.id)} style={{width:24,height:24,borderRadius:7,border:`2px solid ${m.done?"var(--ok)":"var(--cream-d)"}`,background:m.done?"var(--ok)":"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"white",transition:"all .2s"}}>{m.done?"✓":""}</button>
            <div style={{flex:1}}><div style={{fontSize:12,fontWeight:600,textDecoration:m.done?"line-through":"none",opacity:m.done?.6:1}}>{m.name}</div><div style={{fontSize:10,color:"var(--brown-m)"}}>⏰ {m.time}</div></div>
            <span style={{fontSize:10,padding:"3px 7px",borderRadius:18,background:m.done?"#EEFAF4":"#FFF8EE",color:m.done?"var(--ok)":"var(--gold-d)",fontWeight:600}}>{m.done?"تم ✓":"لم يُؤخذ"}</span>
          </div>
        ))}
      </div>
      <div className="stitle">تمارين مقترحة</div>
      {exs.map((e,i)=>(
        <div key={i} className="card" style={{padding:"13px"}}>
          <div style={{display:"flex",alignItems:"center",gap:11}}>
            <div style={{fontSize:28}}>{e.e}</div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700}}>{e.n}</div><div style={{fontSize:11,color:"var(--brown-m)"}}>⏱️ {e.d} · {e.lv}</div></div>
            <button className="bico" style={{width:34,height:34,fontSize:14}}>▶</button>
          </div>
        </div>
      ))}
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  7. BEAUTY
// ═══════════════════════════════════════════
function Beauty() {
  const [tab,setTab]=useState("morning");
  const M=[{n:"غسيل الوجه",d:"غسول لطيف بالماء الفاتر"},{n:"التونر",d:"يرطب ويجهّز البشرة"},{n:"سيروم فيتامين ج",d:"إشراق وحماية من الأكسدة"},{n:"مرطب البشرة",d:"رطوبة طوال اليوم"},{n:"واقي الشمس SPF 50",d:"الأهم — لا تتخطيه!"}];
  const E=[{n:"إزالة المكياج",d:"زيت أو ميسيلار ووتر"},{n:"غسيل الوجه المزدوج",d:"بالزيت ثم الغسول"},{n:"تونر مرطب",d:"يعيد توازن درجة الحموضة"},{n:"سيروم الريتينول",d:"مرتين أسبوعياً للتجديد"},{n:"كريم الليل",d:"مغذي ومرطب عميق"}];
  const steps=tab==="morning"?M:E;
  const rem=[{n:"تغيير فرشاة المكياج",due:"بعد أسبوعين",ico:"💄"},{n:"تجديد العدسات اللاصقة",due:"بعد 3 أيام",ico:"👁️"},{n:"ماسك الشعر الأسبوعي",due:"الجمعة",ico:"💆‍♀️"}];
  return (<>
    <Hdr sub="روتين عنايتكِ 💄" title="جمالي" avatar="✨"/>
    <div className="pc">
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {[["morning","☀️ الصباح"],["evening","🌙 المساء"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:"10px",border:"none",borderRadius:12,fontFamily:"Tajawal,sans-serif",fontSize:13,fontWeight:600,cursor:"pointer",background:tab===k?"linear-gradient(135deg,var(--gold-d),var(--gold))":"var(--cream-d)",color:tab===k?"white":"var(--brown)",transition:"all .2s"}}>
            {l}
          </button>
        ))}
      </div>
      <div className="card">
        <div className="ctitle"><div className="ctico" style={{background:"#FFF0EE"}}>{tab==="morning"?"☀️":"🌙"}</div>روتين {tab==="morning"?"الصباح":"المساء"}</div>
        {steps.map((s,i)=>(
          <div key={i} className="rs" style={{borderBottom:i===steps.length-1?"none":"1px solid var(--cream-d)"}}>
            <div className="rn">{i+1}</div>
            <div><div style={{fontSize:13,fontWeight:600}}>{s.n}</div><div style={{fontSize:11,color:"var(--brown-m)",marginTop:2}}>{s.d}</div></div>
          </div>
        ))}
      </div>
      <div className="stitle">تذكيرات العناية</div>
      {rem.map((r,i)=>(
        <div key={i} className="card" style={{padding:"13px"}}>
          <div style={{display:"flex",alignItems:"center",gap:11}}>
            <div style={{fontSize:26}}>{r.ico}</div>
            <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{r.n}</div><div style={{fontSize:11,color:"var(--brown-m)"}}>⏰ {r.due}</div></div>
            <span style={{fontSize:10,padding:"3px 8px",background:"#FFF8EE",color:"var(--gold-d)",borderRadius:18,fontWeight:600}}>قريباً</span>
          </div>
        </div>
      ))}
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  8. PARTNER PROFILE
// ═══════════════════════════════════════════
function Partner() {
  const [prof,setProf]=useState({name:"",birthday:"",interests:"",budget:""});
  const [saved,setSaved]=useState(false);
  const [modal,setModal]=useState(false);
  const [aiTxt,setAiTxt]=useState("");
  const [loading,setLoading]=useState(false);
  const save=()=>{setSaved(true);setModal(false);};
  const getSugg=()=>{
    if(!prof.name)return;
    setLoading(true);
    callAI([{role:"user",content:`زوجي اسمه ${prof.name}، اهتماماته: ${prof.interests}، ميزانية الهدية: ${prof.budget} ريال. اقترحي 3 أفكار هدايا مميزة وفكرة مفاجأة رومانسية باللهجة السعودية.`}],r=>{setAiTxt(r);setLoading(false);});
  };
  const occ=[{n:"عيد الزواج",d:"بعد 18 يوم",ico:"💍"},{n:"عيد ميلاده",d:"بعد 45 يوم",ico:"🎂"},{n:"ذكرى أول لقاء",d:"بعد 3 أشهر",ico:"💑"}];
  return (<>
    <Hdr sub="علاقتك أجمل ❤️" title="ملف شريكي" avatar="💑"/>
    <div className="pc">
      {!saved?(
        <div className="card" style={{textAlign:"center",padding:28}}>
          <div style={{fontSize:48,marginBottom:12}}>💑</div>
          <div style={{fontSize:15,fontWeight:700,marginBottom:6}}>أضيفي ملف شريك حياتك</div>
          <div style={{fontSize:12,color:"var(--brown-m)",marginBottom:18,lineHeight:1.6}}>اقتراحات هدايا مخصصة وتذكيرات للمناسبات الخاصة</div>
          <button className="btn" onClick={()=>setModal(true)}>إنشاء الملف ❤️</button>
        </div>
      ):(
        <>
          <div className="card">
            <div className="ctitle"><div className="ctico" style={{background:"#FFF0EE"}}>👤</div>معلومات الشريك</div>
            {[["الاسم",prof.name],["تاريخ الميلاد",prof.birthday||"—"],["الاهتمامات",prof.interests||"—"],["ميزانية الهدية",prof.budget?prof.budget+" ريال":"—"]].map(([l,v])=>(
              <div key={l} className="pf"><span style={{fontSize:12,color:"var(--brown-m)"}}>{l}</span><span style={{fontSize:13,fontWeight:600}}>{v}</span></div>
            ))}
            <button className="btn2" style={{marginTop:11}} onClick={()=>setModal(true)}>✏️ تعديل</button>
          </div>
          <div className="stitle">المناسبات القادمة</div>
          {occ.map((o,i)=>(
            <div key={i} className="card" style={{padding:"13px"}}>
              <div style={{display:"flex",alignItems:"center",gap:11}}>
                <div style={{fontSize:26}}>{o.ico}</div>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{o.n}</div><div style={{fontSize:11,color:"var(--brown-m)"}}>📅 {o.d}</div></div>
                <span style={{fontSize:10,padding:"3px 8px",background:"#FFF0EE",color:"var(--pink)",borderRadius:18,fontWeight:600}}>قريب</span>
              </div>
            </div>
          ))}
          <button className="btn" onClick={getSugg} disabled={loading} style={{marginBottom:14}}>
            {loading?"⏳ جارٍ التوليد…":"✨ اقتراحات الذكاء الاصطناعي"}
          </button>
          {aiTxt&&<div className="card" style={{background:"linear-gradient(135deg,#FFF0EE,#FFF8EE)",border:"1px solid rgba(212,134,154,.2)"}}>
            <div className="ctitle"><div className="ctico" style={{background:"rgba(212,134,154,.2)"}}>🎁</div>اقتراحات المساعد</div>
            <div style={{fontSize:13,lineHeight:1.8}}>{aiTxt}</div>
          </div>}
        </>
      )}
    </div>
    {modal&&<Modal title="ملف الشريك" onClose={()=>setModal(false)}>
      <div className="ig"><label className="ilbl">الاسم</label><input className="inp" placeholder="اسم زوجك" value={prof.name} onChange={e=>setProf(p=>({...p,name:e.target.value}))}/></div>
      <div className="ig"><label className="ilbl">تاريخ الميلاد</label><input type="date" className="inp" value={prof.birthday} onChange={e=>setProf(p=>({...p,birthday:e.target.value}))}/></div>
      <div className="ig"><label className="ilbl">الاهتمامات والهوايات</label><textarea className="inp" placeholder="القهوة، السفر، الكتب…" value={prof.interests} onChange={e=>setProf(p=>({...p,interests:e.target.value}))}/></div>
      <div className="ig"><label className="ilbl">ميزانية الهدية (ريال)</label><input type="number" className="inp" placeholder="500" value={prof.budget} onChange={e=>setProf(p=>({...p,budget:e.target.value}))}/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}><button className="btn2" onClick={()=>setModal(false)}>إلغاء</button><button className="btn" onClick={save}>حفظ ❤️</button></div>
    </Modal>}
  </>);
}

// ═══════════════════════════════════════════
//  9. HOME MANAGEMENT
// ═══════════════════════════════════════════
function HomeM() {
  const [tasks,setTasks]=useState([{id:1,n:"تنظيف المطبخ",done:false,cat:"تنظيف"},{id:2,n:"غسيل الملابس",done:true,cat:"غسيل"},{id:3,n:"كيّ الملابس",done:false,cat:"غسيل"},{id:4,n:"تنظيف غرف الأطفال",done:false,cat:"تنظيف"}]);
  const [modal,setModal]=useState(false);
  const [nTask,setNTask]=useState("");
  const toggle=id=>setTasks(p=>p.map(t=>t.id===id?{...t,done:!t.done}:t));
  const addTask=()=>{if(!nTask.trim())return;setTasks(p=>[...p,{id:Date.now(),n:nTask,done:false,cat:"أخرى"}]);setNTask("");setModal(false);};
  const meals=[{day:"السبت",b:"شكشوكة",l:"دجاج مشوي مع أرز",d:"شوربة عدس"},{day:"الأحد",b:"لبن وتمر وجبن",l:"كبسة لحم",d:"سلطة + توست"},{day:"الاثنين",b:"بيض بالجبن",l:"مكرونة بصلصة",d:"سمك مشوي"}];
  const shopping=["حليب","خبز طازج","دجاج مجمد","بيض","خضار متنوعة","زيت زيتون","أرز بسمتي"];
  const [bought,setBought]=useState([]);
  const toggleB=s=>setBought(p=>p.includes(s)?p.filter(x=>x!==s):[...p,s]);
  return (<>
    <Hdr sub="إدارة منزلك 🏠" title="منزلي" avatar="🏡"/>
    <div className="pc">
      <div className="stitle">مهام اليوم <span className="sall" onClick={()=>setModal(true)}>+ إضافة</span></div>
      <div className="card">
        {tasks.map(t=>(
          <div key={t.id} className="ti">
            <button className={`tchk ${t.done?"done":""}`} onClick={()=>toggle(t.id)}>{t.done?"✓":""}</button>
            <span style={{flex:1,fontSize:13,textDecoration:t.done?"line-through":"none",opacity:t.done?.6:1}}>{t.n}</span>
            <span style={{fontSize:10,padding:"2px 7px",background:"var(--cream-d)",borderRadius:10,color:"var(--brown-m)"}}>{t.cat}</span>
          </div>
        ))}
      </div>
      <div className="stitle">خطة وجبات الأسبوع</div>
      {meals.map((m,i)=>(
        <div key={i} className="card" style={{padding:"13px"}}>
          <div style={{fontSize:12,fontWeight:700,color:"var(--gold-d)",marginBottom:8}}>📅 {m.day}</div>
          {[["☀️ فطور",m.b],["🍽️ غداء",m.l],["🌙 عشاء",m.d]].map(([lbl,val])=>(
            <div key={lbl} style={{display:"flex",gap:8,marginBottom:4,fontSize:12}}><span style={{color:"var(--brown-m)",minWidth:60}}>{lbl}:</span><span style={{fontWeight:500}}>{val}</span></div>
          ))}
        </div>
      ))}
      <div className="stitle">قائمة التسوق</div>
      <div className="card">
        {shopping.map((s,i)=>(
          <div key={i} className="ti">
            <button className={`tchk ${bought.includes(s)?"done":""}`} onClick={()=>toggleB(s)}>{bought.includes(s)?"✓":""}</button>
            <span style={{flex:1,fontSize:13,textDecoration:bought.includes(s)?"line-through":"none",opacity:bought.includes(s)?.5:1}}>{s}</span>
          </div>
        ))}
      </div>
    </div>
    {modal&&<Modal title="مهمة جديدة" onClose={()=>setModal(false)}>
      <div className="ig"><label className="ilbl">عنوان المهمة</label><input className="inp" placeholder="تنظيف الصالة…" value={nTask} onChange={e=>setNTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()}/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}><button className="btn2" onClick={()=>setModal(false)}>إلغاء</button><button className="btn" onClick={addTask}>إضافة ✓</button></div>
    </Modal>}
  </>);
}

// ═══════════════════════════════════════════
//  10. JOURNAL / EMOTIONAL SUPPORT
// ═══════════════════════════════════════════
function Journal({user}) {
  const [entries,setEntries]=useState([{id:1,text:"اليوم كان رائعاً، أنجزت كل مهامي وشعرت بالرضا 🌟",date:"أمس، 10:30 م",mood:"😊"},{id:2,text:"تعبت من ضغط العمل، لكن أحاول أن أكون إيجابية وأتذكر نعم الله عليّ",date:"قبل يومين",mood:"🙂"}]);
  const [txt,setTxt]=useState("");
  const [mood,setMood]=useState("🙂");
  const [aiTxt,setAiTxt]=useState("");
  const [loading,setLoading]=useState(false);
  const save=()=>{if(!txt.trim())return;setEntries(p=>[{id:Date.now(),text:txt,date:"اليوم، الآن",mood},...p]);setTxt("");setAiTxt("");};
  const getSupport=()=>{
    if(!txt.trim())return;
    setLoading(true);
    callAI([{role:"user",content:`أشاركك ما يدور في ذهني: "${txt}" — أحتاج دعمك ونصيحتك بأسلوب دافئ.`}],r=>{setAiTxt(r);setLoading(false);});
  };
  const breath=["خذي نفساً عميقاً لـ 4 ثوانٍ","احبسي النفس 4 ثوانٍ","أخرجي الهواء ببطء 6 ثوانٍ","كرري 4 مرات للهدوء"];
  return (<>
    <Hdr sub="مساحتكِ الآمنة 📔" title="يومياتي" avatar="💜"/>
    <div className="pc">
      <div className="card">
        <div className="ctitle"><div className="ctico" style={{background:"rgba(155,126,200,.15)"}}>✍️</div>اكتبي ما يجول في خاطرك</div>
        <div className="mood-row" style={{marginBottom:10}}>{["😔","😐","🙂","😊","🌟"].map(m=><button key={m} className={`mbtn ${mood===m?"sel":""}`} onClick={()=>setMood(m)}>{m}</button>)}</div>
        <textarea className="inp" placeholder="هذه مساحتك الخاصة المشفرة 🔒" value={txt} onChange={e=>setTxt(e.target.value)} style={{marginBottom:10}}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          <button className="btn2" onClick={save} disabled={!txt.trim()}>💾 حفظ</button>
          <button className="btn" onClick={getSupport} disabled={loading||!txt.trim()}>{loading?"⏳":"🤖 دعم فوري"}</button>
        </div>
      </div>
      {aiTxt&&<div className="card" style={{background:"linear-gradient(135deg,#F5F0FF,#FFF0F5)",border:"1px solid rgba(155,126,200,.2)"}}>
        <div className="ctitle"><div className="ctico" style={{background:"rgba(155,126,200,.15)"}}>💜</div>مديرتكِ تقول…</div>
        <div style={{fontSize:13,lineHeight:1.8}}>{aiTxt}</div>
      </div>}
      <div className="card" style={{background:"linear-gradient(135deg,#EEFAF4,#F0FFF8)",border:"1px solid rgba(76,175,125,.15)"}}>
        <div className="ctitle"><div className="ctico" style={{background:"rgba(76,175,125,.15)"}}>🧘‍♀️</div>تمرين التنفس للهدوء</div>
        {breath.map((s,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"center",marginBottom:8}}>
            <div style={{width:24,height:24,background:"rgba(76,175,125,.15)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"var(--ok)",flexShrink:0}}>{i+1}</div>
            <span style={{fontSize:13}}>{s}</span>
          </div>
        ))}
      </div>
      <div className="stitle">آخر التدوينات</div>
      {entries.map(e=>(
        <div key={e.id} style={{padding:"12px",background:"var(--cream)",borderRadius:13,marginBottom:8,borderRight:"3px solid var(--purple)"}}>
          <div style={{fontSize:10,color:"var(--brown-m)",marginBottom:4}}>{e.mood} {e.date}</div>
          <div style={{fontSize:13,color:"var(--brown)",lineHeight:1.6}}>{e.text}</div>
        </div>
      ))}
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  11. SUBSCRIPTIONS
// ═══════════════════════════════════════════
function Subscription({sub,setSub,setPage}) {
  const [tab,setTab]=useState("plans");
  const [selected,setSelected]=useState(sub.plan);
  const [billing,setBilling]=useState("monthly");
  const [paying,setPaying]=useState(false);
  const [success,setSuccess]=useState(false);
  const [faqOpen,setFaqOpen]=useState(null);

  const getPrice=p=>p.price===0?0:billing==="yearly"?Math.round(p.price*.75):p.price;
  const handleSub=pid=>{ if(pid==="family"||pid===sub.plan)return; setSelected(pid); setPaying(true); };
  const confirmPay=()=>{
    setPaying(false); setSuccess(true);
    const exp=new Date(); exp.setMonth(exp.getMonth()+(billing==="yearly"?12:1));
    setSub({plan:selected,billing,expiry:exp.toLocaleDateString("ar-SA"),since:new Date().toLocaleDateString("ar-SA")});
    setTimeout(()=>setSuccess(false),3500);
  };

  const curPlan=PLANS.find(p=>p.id===sub.plan);
  const selPlan=PLANS.find(p=>p.id===selected);
  const FAQS=[
    {q:"هل يمكنني إلغاء الاشتراك في أي وقت؟",a:"نعم، يمكنك الإلغاء في أي وقت. ستستمري في الاستمتاع بالمزايا حتى نهاية الفترة المدفوعة."},
    {q:"ما طرق الدفع المتاحة؟",a:"نقبل مدى، Visa، Mastercard، Apple Pay، وSTC Pay."},
    {q:"هل بياناتي آمنة؟",a:"نعم، جميع بياناتك مشفرة بـ AES-256 ومخزنة داخل المملكة العربية السعودية."},
    {q:"هل يوجد فترة تجريبية؟",a:"نعم! جرّبي المميزة 7 أيام مجاناً دون الحاجة لبطاقة ائتمان."},
  ];
  const CF=["مواعيد وميزانية بلا حدود","المساعد الذكي","الصحة الكاملة","إدارة المنزل","روتين الجمال","ملف الشريك","الدعم النفسي","التنبيهات الصوتية"];
  const CM={free:["❌","⚠️","⚠️","❌","❌","❌","❌","❌"],basic:["✅","⚠️","✅","✅","✅","❌","❌","❌"],premium:["✅","✅","✅","✅","✅","✅","✅","✅"]};

  return (<>
    <Hdr sub="اختاري خطتك المناسبة 💎" title="الاشتراكات" avatar="👑"/>
    <div className="pc">
      {/* Current plan */}
      <div className="sub-status" style={{background:sub.plan==="free"?"var(--cream-d)":"linear-gradient(135deg,#FFF8EE,#FDF0E0)",border:`1.5px solid ${curPlan.color}`}}>
        <div style={{width:46,height:46,borderRadius:13,background:`${curPlan.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>
          {sub.plan==="free"?"🆓":sub.plan==="basic"?"⭐":sub.plan==="premium"?"💎":"👨‍👩‍👧"}
        </div>
        <div style={{flex:1}}>
          <div style={{fontSize:12,color:"var(--brown-m)"}}>خطتك الحالية</div>
          <div style={{fontSize:16,fontWeight:900,color:curPlan.color}}>{curPlan.name}</div>
          {sub.plan!=="free"&&<div style={{fontSize:11,color:"var(--brown-m)"}}>تنتهي: {sub.expiry}</div>}
        </div>
        {sub.plan!=="free"&&<span style={{fontSize:10,padding:"4px 10px",background:curPlan.color,color:"white",borderRadius:20,fontWeight:700}}>فعّالة ✓</span>}
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:6,marginBottom:16,background:"var(--cream-d)",borderRadius:12,padding:4}}>
        {[["plans","الخطط"],["compare","مقارنة"],["faq","أسئلة"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:"8px",border:"none",borderRadius:9,fontFamily:"Tajawal,sans-serif",fontSize:12,fontWeight:700,cursor:"pointer",background:tab===k?"var(--white)":"transparent",color:tab===k?"var(--brown)":"var(--brown-m)",boxShadow:tab===k?"0 2px 8px var(--sh)":"none",transition:"all .2s"}}>{l}</button>
        ))}
      </div>

      {/* Plans tab */}
      {tab==="plans"&&<>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:16}}>
          <span style={{fontSize:12,fontWeight:600,color:billing==="monthly"?"var(--brown)":"var(--brown-m)"}}>شهري</span>
          <div onClick={()=>setBilling(b=>b==="monthly"?"yearly":"monthly")} style={{width:44,height:24,borderRadius:12,background:billing==="yearly"?"var(--gold-d)":"var(--cream-d)",cursor:"pointer",position:"relative",transition:"background .3s"}}>
            <div style={{position:"absolute",top:3,transition:"right .3s",right:billing==="yearly"?22:3,width:18,height:18,borderRadius:"50%",background:"white",boxShadow:"0 1px 4px rgba(0,0,0,.2)"}}/>
          </div>
          <span style={{fontSize:12,fontWeight:600,color:billing==="yearly"?"var(--brown)":"var(--brown-m)"}}>
            سنوي <span style={{fontSize:10,background:"#EEFAF4",color:"var(--ok)",borderRadius:8,padding:"1px 5px",fontWeight:700}}>وفّري 25%</span>
          </span>
        </div>

        {PLANS.map(plan=>{
          const isCur=sub.plan===plan.id;
          const isSel=selected===plan.id;
          const price=getPrice(plan);
          return (
            <div key={plan.id} className={`plan-card ${plan.id} ${isSel?"selected":""}`}
              onClick={()=>plan.id!=="family"&&setSelected(plan.id)}
              style={{opacity:plan.id==="family"?.65:1}}>
              {plan.badge&&<div className="plan-badge" style={{background:plan.badgeBg,color:"white"}}>{plan.badge}</div>}
              {isCur&&<div className="plan-badge" style={{background:"var(--ok)",color:"white",top:plan.badge?40:14}}>خطتك ✓</div>}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                <div>
                  <div className="plan-name" style={{color:plan.color}}>{plan.name}</div>
                  <div style={{display:"flex",alignItems:"baseline",gap:2}}>
                    <div className="plan-price" style={{color:plan.color}}>{price===0?"مجاناً":price}</div>
                    {price>0&&<div className="plan-period">ر.س{plan.period}</div>}
                  </div>
                  {billing==="yearly"&&plan.price>0&&<div style={{fontSize:10,color:"var(--ok)",fontWeight:600}}>بدلاً من {plan.price} ر.س/شهر</div>}
                </div>
                <div style={{width:26,height:26,borderRadius:"50%",border:`2px solid ${plan.color}`,display:"flex",alignItems:"center",justifyContent:"center",background:isSel?plan.color:"transparent",color:"white",fontSize:13,transition:"all .2s"}}>{isSel?"✓":""}</div>
              </div>
              <div style={{marginBottom:14}}>{plan.features.slice(0,5).map((f,i)=>(
                <div key={i} className={`plan-feat ${f.ok?"":"off"}`}>
                  <div className={`feat-ico ${f.ok?"feat-ok":"feat-no"}`}>{f.ok?"✓":"✕"}</div>{f.t}
                </div>
              ))}</div>
              {plan.id!=="family"&&(
                <button className="btn"
                  style={{background:isCur?"var(--cream-d)":isSel?`linear-gradient(135deg,${plan.color}CC,${plan.color})`:"var(--cream-d)",color:isCur||!isSel?"var(--brown-m)":"white",cursor:isCur?"default":"pointer",fontSize:13}}
                  onClick={e=>{e.stopPropagation();!isCur&&isSel&&handleSub(plan.id);}}>
                  {isCur?"خطتك الحالية":plan.price===0?"التحويل للمجانية":`اشتركي — ${price} ر.س`}
                </button>
              )}
            </div>
          );
        })}
        <div style={{textAlign:"center",fontSize:12,color:"var(--brown-m)",padding:"8px 0"}}>🎁 جرّبي المميزة <strong>7 أيام مجاناً</strong></div>
      </>}

      {/* Compare tab */}
      {tab==="compare"&&(
        <div className="card">
          <div className="compare-row" style={{fontWeight:700,fontSize:11,color:"var(--brown-m)"}}>
            <div className="compare-lbl">الميزة</div>
            <div className="compare-cell" style={{color:"#6B7280"}}>مجاني</div>
            <div className="compare-cell" style={{color:"#7BA7C4"}}>أساسي</div>
            <div className="compare-cell" style={{color:"var(--gold-d)"}}>مميز</div>
          </div>
          {CF.map((f,i)=>(
            <div key={i} className="compare-row">
              <div className="compare-lbl">{f}</div>
              <div className="compare-cell">{CM.free[i]}</div>
              <div className="compare-cell">{CM.basic[i]}</div>
              <div className="compare-cell">{CM.premium[i]}</div>
            </div>
          ))}
          <div style={{fontSize:10,color:"var(--brown-m)",marginTop:8,textAlign:"center"}}>⚠️ محدود · ✅ كامل · ❌ غير متاح</div>
        </div>
      )}

      {/* FAQ tab */}
      {tab==="faq"&&(
        <div className="card">
          {FAQS.map((f,i)=>(
            <div key={i} className="faq-item" onClick={()=>setFaqOpen(faqOpen===i?null:i)}>
              <div className="faq-q"><span>{f.q}</span><span style={{color:"var(--gold)",fontSize:16,transition:"transform .2s",display:"inline-block",transform:faqOpen===i?"rotate(180deg)":"none"}}>▾</span></div>
              {faqOpen===i&&<div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
      )}

      <div style={{textAlign:"center",padding:"6px 0"}}>
        <div style={{fontSize:11,color:"var(--brown-m)",marginBottom:6}}>طرق الدفع</div>
        <div style={{display:"flex",justifyContent:"center",gap:7,flexWrap:"wrap"}}>
          {["مدى","Visa","Mastercard","Apple Pay","STC Pay"].map(m=>(
            <span key={m} style={{fontSize:10,padding:"4px 9px",background:"var(--cream-d)",borderRadius:8,fontWeight:600,color:"var(--brown-m)"}}>{m}</span>
          ))}
        </div>
      </div>
    </div>

    {/* Payment modal */}
    {paying&&selPlan&&(
      <div className="mover" onClick={e=>e.currentTarget===e.target&&setPaying(false)}>
        <div className="msheet">
          <div className="mh"/><div className="mt">إتمام الاشتراك 💳</div>
          <div style={{background:`${selPlan.color}15`,border:`1.5px solid ${selPlan.color}44`,borderRadius:14,padding:14,marginBottom:16,textAlign:"center"}}>
            <div style={{fontSize:13,color:"var(--brown-m)"}}>الخطة المختارة</div>
            <div style={{fontSize:18,fontWeight:900,color:selPlan.color}}>{selPlan.name}</div>
            <div style={{fontSize:26,fontWeight:900}}>{getPrice(selPlan)} <span style={{fontSize:13}}>ر.س/{billing==="yearly"?"شهر (سنوي)":"شهر"}</span></div>
          </div>
          <div className="ig"><label className="ilbl">رقم البطاقة</label><input className="inp" placeholder="•••• •••• •••• ••••"/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
            <div className="ig"><label className="ilbl">تاريخ الانتهاء</label><input className="inp" placeholder="MM/YY"/></div>
            <div className="ig"><label className="ilbl">CVV</label><input className="inp" placeholder="•••"/></div>
          </div>
          <div style={{fontSize:11,color:"var(--brown-m)",textAlign:"center",marginBottom:14}}>🔒 مدفوعاتك محمية بـ SSL</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
            <button className="btn2" onClick={()=>setPaying(false)}>إلغاء</button>
            <button className="btn" style={{background:`linear-gradient(135deg,${selPlan.color}CC,${selPlan.color})`}} onClick={confirmPay}>ادفع {getPrice(selPlan)} ر.س ✓</button>
          </div>
        </div>
      </div>
    )}

    {success&&(
      <div style={{position:"fixed",top:24,right:"50%",transform:"translateX(50%)",background:"linear-gradient(135deg,var(--ok),#2E7D5A)",color:"white",borderRadius:16,padding:"14px 22px",zIndex:500,boxShadow:"0 8px 28px rgba(76,175,125,.4)",textAlign:"center",animation:"bbin .3s ease"}}>
        <div style={{fontSize:26,marginBottom:4}}>🎉</div>
        <div style={{fontSize:14,fontWeight:700}}>تم الاشتراك بنجاح!</div>
        <div style={{fontSize:11,opacity:.9,marginTop:3}}>مرحباً بكِ في خطة {selPlan?.name}</div>
      </div>
    )}
  </>);
}

// ═══════════════════════════════════════════
//  12. MORE MENU
// ═══════════════════════════════════════════
function More({setPage,sub}) {
  const lim=PLAN_LIMITS[sub.plan];
  const curPlan=PLANS.find(p=>p.id===sub.plan);
  const items=[
    ["health","💚","الصحة","تتبع اللياقة والأدوية",true],
    ["beauty","💄","الجمال","روتين عنايتكِ اليومي",lim.beauty],
    ["partner","❤️","ملف الشريك","هدايا ومناسبات خاصة",lim.partner],
    ["home2","🏠","إدارة المنزل","مهام ووجبات وتسوق",lim.home],
    ["journal","📔","يومياتي","الدعم النفسي والتأمل",lim.journal],
  ];
  return (<>
    <Hdr sub="كل الأقسام 🌟" title="المزيد" avatar="☰"/>
    <div className="pc">
      {/* Subscription status */}
      <div className="card" style={{cursor:"pointer",border:`1.5px solid ${curPlan.color}`,background:sub.plan==="free"?"var(--white)":"linear-gradient(135deg,#FFF8EE,#FDF0E0)"}} onClick={()=>setPage("subscription")}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:44,height:44,borderRadius:13,background:`${curPlan.color}22`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>
            {sub.plan==="free"?"🆓":sub.plan==="basic"?"⭐":sub.plan==="premium"?"💎":"👨‍👩‍👧"}
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:11,color:"var(--brown-m)"}}>اشتراككِ الحالي</div>
            <div style={{fontSize:15,fontWeight:900,color:curPlan.color}}>{curPlan.name}</div>
          </div>
          {sub.plan==="free"
            ?<span style={{fontSize:11,padding:"5px 11px",background:"linear-gradient(135deg,var(--gold-d),var(--gold))",color:"white",borderRadius:20,fontWeight:700}}>ترقّي ⬆</span>
            :<span style={{fontSize:11,padding:"5px 11px",background:`${curPlan.color}22`,color:curPlan.color,borderRadius:20,fontWeight:700}}>فعّالة ✓</span>
          }
        </div>
      </div>

      {items.map(([pg,ico,ttl,sub2,unlocked])=>(
        <div key={pg} className="card" style={{cursor:"pointer",padding:"14px"}} onClick={()=>setPage(pg)}>
          <div style={{display:"flex",alignItems:"center",gap:13}}>
            <div style={{width:44,height:44,background:unlocked?"var(--cream-d)":"var(--cream)",borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,opacity:unlocked?1:.55}}>{ico}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:700,opacity:unlocked?1:.65}}>{ttl}</div>
              <div style={{fontSize:11,color:"var(--brown-m)",marginTop:2}}>{sub2}</div>
            </div>
            {unlocked
              ?<div style={{color:"var(--gold)",fontSize:18}}>←</div>
              :<span style={{fontSize:10,padding:"3px 8px",background:"var(--cream-d)",color:"var(--brown-m)",borderRadius:12,fontWeight:600}}>🔒</span>
            }
          </div>
        </div>
      ))}
    </div>
  </>);
}

// ═══════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════
export default function App() {
  const [screen,setScreen]   = useState("ob");
  const [page,setPage]       = useState("home");
  const [user,setUser]       = useState({name:"",pers:""});
  const [appts,setAppts]     = useState(INIT_A);
  const [expenses,setExp]    = useState(INIT_E);
  const [sub,setSub]         = useState({plan:"free",billing:"monthly",expiry:"",since:""});
  const [settings,setSettings] = useState(false);
  const [toast,setToast]     = useState(null);

  if(screen==="ob") return <><style>{S}</style><Onboarding onDone={d=>{setUser(d);setScreen("main");}}/></>;

  const lim=PLAN_LIMITS[sub.plan];
  const planOrder=["free","basic","premium","family"];
  const hasAccess=req=>planOrder.indexOf(sub.plan)>=planOrder.indexOf(req);

  const NAV=[{id:"home",ico:"🏠",lbl:"الرئيسية"},{id:"chat",ico:"🤖",lbl:"المساعد"},{id:"calendar",ico:"📅",lbl:"مواعيدي"},{id:"budget",ico:"💰",lbl:"ميزانيتي"},{id:"more",ico:"☰",lbl:"المزيد"}];
  const MORE_PAGES=["health","beauty","partner","home2","journal","subscription"];

  const Gated=({children,req})=>(
    <div style={{position:"relative"}}>
      {children}
      {!hasAccess(req)&&<LockOverlay planId={sub.plan} required={req} setPage={setPage}/>}
    </div>
  );

  return (
    <><style>{S}</style>
    {toast&&<Toast msg={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
    <div className="shell">

      {/* Pages */}
      {page==="home"         && <Dashboard user={user} setPage={setPage} appts={appts} expenses={expenses} sub={sub} onSettings={()=>setSettings(true)}/>}
      {page==="chat"         && <Chat user={user}/>}
      {page==="calendar"     && <Calendar appts={appts} setAppts={setAppts} userName={user.name}/>}
      {page==="budget"       && <Budget expenses={expenses} setExpenses={setExp}/>}
      {page==="health"       && <Health/>}
      {page==="beauty"       && <Gated req="basic"><Beauty/></Gated>}
      {page==="partner"      && <Gated req="premium"><Partner/></Gated>}
      {page==="home2"        && <Gated req="basic"><HomeM/></Gated>}
      {page==="journal"      && <Gated req="premium"><Journal user={user}/></Gated>}
      {page==="more"         && <More setPage={setPage} sub={sub}/>}
      {page==="subscription" && <Subscription sub={sub} setSub={setSub} setPage={setPage}/>}

      {/* Settings modal */}
      {settings&&(
        <Modal title="⚙️ الإعدادات" onClose={()=>setSettings(false)}>
          {/* Voice test */}
          <div style={{marginBottom:18}}>
            <div style={{fontSize:13,fontWeight:700,marginBottom:10}}>🔊 اختبار الصوت</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
              <button className="btn2" onClick={()=>Voice.speak(`مرحباً ${user.name}، أنا مديرتكِ الذكية وأنا جاهزة لمساعدتكِ اليوم!`)}>▶ تشغيل</button>
              <button className="btn2" onClick={()=>Voice.stop()}>⏹ إيقاف</button>
            </div>
            <div style={{fontSize:11,color:"var(--brown-m)",textAlign:"center",padding:"8px",background:"var(--cream)",borderRadius:10}}>
              {Voice.ok()?`✅ الصوت مدعوم · ${window.speechSynthesis?.getVoices().filter(v=>v.lang.startsWith("ar")).length||0} صوت عربي`:"❌ جرّب Chrome أو Edge"}
            </div>
          </div>
          {/* AI status */}
          <div style={{marginBottom:18,padding:"10px 14px",background:"#EEFAF4",borderRadius:12,border:"1px solid rgba(76,175,125,.2)"}}>
            <div style={{fontSize:12,color:"var(--ok)",fontWeight:600}}>✅ الذكاء الاصطناعي متصل ومفعّل</div>
            <div style={{fontSize:11,color:"var(--brown-m)",marginTop:3}}>Claude Sonnet — Anthropic</div>
          </div>
          {/* User info */}
          <div style={{marginBottom:18,padding:"12px 14px",background:"var(--cream)",borderRadius:13}}>
            <div style={{fontSize:12,color:"var(--brown-m)",marginBottom:3}}>الاسم: <strong style={{color:"var(--brown)"}}>{user.name}</strong></div>
            <div style={{fontSize:12,color:"var(--brown-m)",marginBottom:3}}>الشخصية: <strong style={{color:"var(--brown)"}}>{user.pers}</strong></div>
            <div style={{fontSize:12,color:"var(--brown-m)"}}>الخطة: <strong style={{color:"var(--gold-d)"}}>{PLANS.find(p=>p.id===sub.plan)?.name}</strong></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
            <button className="btn2" onClick={()=>setSettings(false)}>إغلاق</button>
            <button className="btn" onClick={()=>{setSettings(false);setPage("subscription");}}>الاشتراكات 💎</button>
          </div>
        </Modal>
      )}

      {/* Bottom nav */}
      <nav className="bnav">
        {NAV.map(n=>{
          const on=page===n.id||(n.id==="more"&&MORE_PAGES.includes(page));
          return <button key={n.id} className={`ni ${on?"on":""}`} onClick={()=>setPage(n.id)}><span className="ico">{n.ico}</span><span>{n.lbl}</span></button>;
        })}
      </nav>
    </div></>
  );
}
