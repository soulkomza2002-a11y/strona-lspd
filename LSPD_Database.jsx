import { useState, useEffect, useCallback } from "react";

// ─── STAŁE ───────────────────────────────────────────────────────────────────
const ADMIN_CREDENTIALS = [
  { login: "komisarz", password: "lspd2025", role: "Komisarz", badge: "00" },
  { login: "chief", password: "chief2025", role: "Chief of Police", badge: "101" },
  { login: "zarząd", password: "zarzad2025", role: "Zarząd", badge: "ZRZ" },
];

const RANKS = [
  "Commissioner of Police","Chief of Police","Assistant Chief of Police",
  "Deputy Chief of Police","Commander","Captain","Lieutenant II","Lieutenant I",
  "Sergeant II","Sergeant I","Corporal 2nd","Corporal 1st","Senior Trooper",
  "Trooper","Trainee Trooper"
];

const RANK_PAY = {
  "Commissioner of Police": 15000,"Chief of Police": 12000,"Assistant Chief of Police": 10000,
  "Deputy Chief of Police": 8000,"Commander": 7000,"Captain": 6000,
  "Lieutenant II": 5000,"Lieutenant I": 4500,"Sergeant II": 4000,"Sergeant I": 3500,
  "Corporal 2nd": 3000,"Corporal 1st": 2500,"Senior Trooper": 2200,
  "Trooper": 2000,"Trainee Trooper": 1500
};

const DEPARTMENTS = ["LSPD","SWAT","SO","HWP","AIAD","FTD","DTU","USMS","FIB"];

const INITIAL_OFFICERS = [
  { id:1, badge:"101", name:"Martin Forrest", nick:"soulek", rank:"Chief of Police", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:true, sv:true, wu:true, asu:true, pwc:true, notes:"" },
  { id:2, badge:"102", name:"Jurek Shelton", nick:"oloff", rank:"Assistant Chief of Police", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:true, sv:true, wu:true, asu:true, pwc:true, notes:"" },
  { id:3, badge:"103", name:"Andrew Goebbels", nick:"negzu.", rank:"Deputy Chief of Police", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:true, sv:true, wu:true, asu:true, pwc:true, notes:"" },
  { id:4, badge:"104", name:"Dimitri Pietrenkov", nick:"gloslektora", rank:"Commander", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:true, sv:true, wu:true, asu:true, pwc:true, notes:"" },
  { id:5, badge:"201", name:"Sen Tia", nick:"wodurnn", rank:"Captain", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:true, sv:true, wu:true, asu:true, pwc:false, notes:"" },
  { id:6, badge:"202", name:"Kaz Moretti", nick:"exofrmdao", rank:"Captain", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:false, sv:true, wu:true, asu:true, pwc:false, notes:"" },
  { id:7, badge:"203", name:"Tony O'Kelly", nick:"wlamik", rank:"Lieutenant II", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:false, sv:true, wu:true, asu:true, pwc:false, notes:"" },
  { id:8, badge:"204", name:"Sonny Davis", nick:"Husik", rank:"Lieutenant I", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:true, seu:false, sv:true, wu:true, asu:false, pwc:false, notes:"" },
  { id:9, badge:"205", name:"Sara Frost", nick:"Agacior", rank:"Sergeant II", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:true, ftd:false, fac:true, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:10, badge:"206", name:"Rone Konley", nick:"j0rem", rank:"Sergeant I", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:11, badge:"207", name:"Mark Anderson", nick:"kuronq", rank:"Corporal 2nd", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:12, badge:"208", name:"Anthony White", nick:".lynxu", rank:"Corporal 1st", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:13, badge:"209", name:"Jack Africano", nick:"fileq.", rank:"Senior Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:14, badge:"210", name:"Michael Winter", nick:"Naturalny", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:15, badge:"211", name:"Liam Jones", nick:"krrzychu", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:16, badge:"212", name:"Andrew Manson", nick:"monke", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:17, badge:"213", name:"Janusz Stevens", nick:"mlixxy", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:18, badge:"214", name:"Jacob Tazer", nick:"fazeheazgrall", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:19, badge:"215", name:"Arthur McKanne", nick:"hansik", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:20, badge:"216", name:"Tomas Hill", nick:"gumis19_", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:21, badge:"217", name:"Barry White", nick:"wodzirej_og", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:22, badge:"218", name:"Jack Flash", nick:".garnek_", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:23, badge:"219", name:"Michael White", nick:"michalos_sigma", rank:"Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:24, badge:"301", name:"Chica Void", nick:"inka7777", rank:"Trainee Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:25, badge:"302", name:"Leon Young", nick:"alezajebalem", rank:"Trainee Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
  { id:26, badge:"303", name:"Layla Void", nick:"naducha", rank:"Trainee Trooper", dept:"LSPD", status:"AKTYWNY", suspended:false, redEntry:false, yellowEntry:false, onLeave:false, swat:false, aiad:false, ftd:false, fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:"" },
];

const INITIAL_LOG = [
  { id:1, date:"2024-07-30", name:"Tomas Hill", start:"21:00", end:"01:30", hours:4.5, report:"Była jedna strzelanina gdzie 4 napastników zostało zatrzymanych." },
  { id:2, date:"2024-07-30", name:"Sonny Davis", start:"12:49", end:"14:55", hours:2.0, report:"Służba spokojna, kilka napadów na kasetki, jeden nieudany pościg." },
  { id:3, date:"2024-08-01", name:"Jack Flash", start:"20:40", end:"23:40", hours:3.0, report:"Porwanie funkcjonariuszy zakończone powodzeniem." },
  { id:4, date:"2024-08-02", name:"Sonny Davis", start:"18:00", end:"20:00", hours:2.0, report:"Pościg, strzelanina, jedno zatrzymanie." },
];

const INITIAL_REGULATIONS = [
  { id:1, text:"Wyciągamy pałkę/tazer jeżeli napastnik posiada broń białą w ręku." },
  { id:2, text:"Wyciągamy broń palną jeżeli napastnik posiada broń palną w ręku." },
  { id:3, text:"Strzelamy dopiero jeżeli jesteśmy 100% pewni, że wyceluje w naszym kierunku." },
  { id:4, text:"NIE NADUŻYWAMY TASERÓW! Korzystamy z nich tylko w ostateczności." },
  { id:5, text:"Używamy tylko stroje z szafek policyjnych — bez modyfikacji." },
  { id:6, text:"Trainee może używać tylko pałki policyjnej i tasera, chyba że ma licencję na broń." },
  { id:7, text:"Zakaz łamania zasad ruchu drogowego (wyjątek: KOD 3)." },
  { id:8, text:"ZAKAZ KORUPCJI!" },
  { id:9, text:"Wchodzenie do budynku gdy są zakładnicy to ostateczność." },
  { id:10, text:"Zakaz PIT/RAM w centrum — poza miastem dozwolone." },
  { id:11, text:"Minimalny czas służby tygodniowo: 10h." },
  { id:12, text:"Radio to nie telefon — krótkie i przemyślane komunikaty." },
  { id:13, text:"Zarząd LSPD ma prawo zwolnić pracownika nie podając przyczyny." },
  { id:14, text:"Zakaz korupcji, kradzieży mienia służbowego oraz działania na szkodę LSPD." },
];

// ─── STYLE ──────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Source+Sans+3:wght@300;400;600&family=Share+Tech+Mono&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --navy:#08101f;--navy2:#0d1829;--blue:#1a3a6e;--accent:#1e5fc4;
  --gold:#c8a84b;--gold2:#e8c96a;--red:#e74c3c;--green:#2ecc71;
  --orange:#e67e22;--white:#edf2ff;--gray:#8a9ab5;--dim:#3a4a60;
  --card:rgba(255,255,255,0.03);--border:rgba(255,255,255,0.07)
}
body{background:var(--navy);color:var(--white);font-family:'Source Sans 3',sans-serif;min-height:100vh}
.mono{font-family:'Share Tech Mono',monospace}
.oswald{font-family:'Oswald',sans-serif}

/* LAYOUT */
.app{display:flex;flex-direction:column;min-height:100vh}
.topbar{background:linear-gradient(135deg,#000510,#050d20);border-bottom:2px solid var(--gold);padding:0;position:sticky;top:0;z-index:200}
.topbar-stripe{height:4px;background:repeating-linear-gradient(90deg,var(--accent) 0,var(--accent) 40px,var(--gold) 40px,var(--gold) 44px)}
.topbar-inner{display:flex;align-items:center;gap:20px;padding:12px 24px}
.topbar-logo{font-family:'Oswald',sans-serif;font-size:26px;font-weight:700;letter-spacing:6px;color:var(--gold)}
.topbar-sub{font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--gray);letter-spacing:2px}
.topbar-nav{display:flex;gap:2px;margin-left:auto}
.nav-btn{background:none;border:none;color:var(--gray);font-family:'Oswald',sans-serif;font-size:12px;letter-spacing:2px;padding:8px 14px;cursor:pointer;border-bottom:2px solid transparent;transition:all .2s;text-transform:uppercase}
.nav-btn:hover{color:var(--gold);border-bottom-color:var(--gold)}
.nav-btn.active{color:var(--gold);border-bottom-color:var(--gold);background:rgba(200,168,75,0.05)}
.topbar-auth{display:flex;align-items:center;gap:10px;margin-left:16px;padding-left:16px;border-left:1px solid var(--dim)}
.status-dot{width:8px;height:8px;border-radius:50%;animation:pulse 2s infinite}
.dot-on{background:var(--green);box-shadow:0 0 8px var(--green)}
.dot-off{background:var(--dim)}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}

.main{flex:1;padding:32px 24px;max-width:1400px;margin:0 auto;width:100%}

/* CARDS */
.card{background:var(--card);border:1px solid var(--border);border-radius:6px;padding:24px;margin-bottom:20px}
.card-title{font-family:'Oswald',sans-serif;font-size:20px;font-weight:600;letter-spacing:3px;color:var(--white);margin-bottom:16px;display:flex;align-items:center;gap:12px}
.card-title .tag{font-family:'Share Tech Mono',monospace;font-size:10px;background:rgba(30,95,196,.2);border:1px solid rgba(30,95,196,.3);color:var(--accent);padding:3px 8px;border-radius:2px}

/* STATS ROW */
.stats-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:24px}
.stat-card{background:var(--card);border:1px solid var(--border);border-radius:4px;padding:16px;text-align:center;border-top:2px solid}
.stat-card.blue{border-top-color:var(--accent)}
.stat-card.gold{border-top-color:var(--gold)}
.stat-card.red{border-top-color:var(--red)}
.stat-card.green{border-top-color:var(--green)}
.stat-num{font-family:'Oswald',sans-serif;font-size:32px;font-weight:700}
.stat-label{font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--gray);letter-spacing:2px;margin-top:4px}

/* TABLE */
.tbl-wrap{overflow-x:auto;border-radius:4px;border:1px solid var(--border)}
table{width:100%;border-collapse:collapse;font-size:13px}
thead th{background:rgba(200,168,75,0.07);font-family:'Oswald',sans-serif;font-size:11px;letter-spacing:2px;color:var(--gold);padding:10px 12px;text-align:left;border-bottom:1px solid rgba(200,168,75,.2);white-space:nowrap;text-transform:uppercase}
tbody tr{border-bottom:1px solid var(--border);transition:background .15s}
tbody tr:hover{background:rgba(30,95,196,.07)}
tbody td{padding:10px 12px;vertical-align:middle;color:var(--gray)}
tbody td.name{color:var(--white);font-weight:600}
.badge-num{font-family:'Share Tech Mono',monospace;color:var(--accent);font-size:12px}

/* STATUS BADGES */
.status{display:inline-block;font-family:'Share Tech Mono',monospace;font-size:10px;padding:2px 8px;border-radius:2px;font-weight:bold;letter-spacing:1px}
.s-active{background:rgba(46,204,113,.15);border:1px solid rgba(46,204,113,.3);color:var(--green)}
.s-suspended{background:rgba(231,76,60,.15);border:1px solid rgba(231,76,60,.3);color:var(--red)}
.s-leave{background:rgba(230,126,34,.15);border:1px solid rgba(230,126,34,.3);color:var(--orange)}
.s-yellow{background:rgba(241,196,15,.15);border:1px solid rgba(241,196,15,.3);color:#f1c40f}
.s-red{background:rgba(231,76,60,.15);border:1px solid rgba(231,76,60,.3);color:var(--red)}

/* CHECKMARKS */
.ck{font-size:14px}
.ck-yes{color:var(--green)}
.ck-no{color:var(--dim)}

/* BTNS */
.btn{display:inline-flex;align-items:center;gap:6px;font-family:'Oswald',sans-serif;font-size:12px;letter-spacing:2px;padding:8px 16px;border-radius:3px;border:none;cursor:pointer;transition:all .2s;text-transform:uppercase}
.btn-primary{background:var(--accent);color:white}
.btn-primary:hover{background:#2568d4}
.btn-gold{background:rgba(200,168,75,.15);border:1px solid var(--gold);color:var(--gold)}
.btn-gold:hover{background:rgba(200,168,75,.25)}
.btn-red{background:rgba(231,76,60,.15);border:1px solid var(--red);color:var(--red)}
.btn-red:hover{background:rgba(231,76,60,.25)}
.btn-sm{padding:5px 10px;font-size:10px}

/* FORMS */
.form-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin-bottom:16px}
.form-group{display:flex;flex-direction:column;gap:4px}
.form-group label{font-family:'Share Tech Mono',monospace;font-size:10px;color:var(--gray);letter-spacing:2px;text-transform:uppercase}
.form-group input,.form-group select,.form-group textarea{background:rgba(255,255,255,.04);border:1px solid var(--dim);border-radius:3px;color:var(--white);padding:8px 10px;font-size:13px;font-family:'Source Sans 3',sans-serif;transition:border .2s}
.form-group input:focus,.form-group select:focus,.form-group textarea:focus{outline:none;border-color:var(--accent)}
.form-group select option{background:#0d1829}
.form-group textarea{resize:vertical;min-height:70px}

/* SEARCH */
.search-bar{display:flex;gap:10px;margin-bottom:16px;align-items:center;flex-wrap:wrap}
.search-input{flex:1;min-width:200px;background:rgba(255,255,255,.04);border:1px solid var(--dim);border-radius:3px;color:var(--white);padding:9px 14px;font-size:13px;font-family:'Source Sans 3',sans-serif}
.search-input:focus{outline:none;border-color:var(--accent)}
select.filter{background:rgba(255,255,255,.04);border:1px solid var(--dim);border-radius:3px;color:var(--white);padding:9px 12px;font-size:13px;cursor:pointer}
select.filter option{background:#0d1829}

/* MODAL */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px}
.modal{background:#0d1829;border:1px solid rgba(200,168,75,.3);border-radius:6px;width:100%;max-width:700px;max-height:90vh;overflow-y:auto;padding:28px}
.modal-title{font-family:'Oswald',sans-serif;font-size:22px;font-weight:600;letter-spacing:3px;color:var(--gold);margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid var(--border)}
.modal-footer{display:flex;gap:10px;justify-content:flex-end;margin-top:20px;padding-top:16px;border-top:1px solid var(--border)}
.checks-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:12px 0}
.check-item{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--gray);cursor:pointer;padding:6px 10px;border-radius:3px;border:1px solid var(--border);transition:all .15s}
.check-item:hover{background:rgba(30,95,196,.1);border-color:rgba(30,95,196,.3)}
.check-item input{accent-color:var(--accent)}

/* LOGIN */
.login-wrap{display:flex;align-items:center;justify-content:center;min-height:100vh;background:var(--navy)}
.login-card{background:#0d1829;border:1px solid rgba(200,168,75,.3);border-radius:6px;padding:48px 40px;width:100%;max-width:400px;text-align:center}
.login-logo{font-family:'Oswald',sans-serif;font-size:48px;font-weight:700;letter-spacing:8px;color:var(--gold);margin-bottom:4px}
.login-sub{font-family:'Share Tech Mono',monospace;font-size:11px;color:var(--gray);letter-spacing:3px;margin-bottom:32px}
.login-err{background:rgba(231,76,60,.1);border:1px solid rgba(231,76,60,.3);color:var(--red);padding:10px;border-radius:3px;font-size:13px;margin-bottom:16px}

/* ALERT */
.alert{padding:12px 16px;border-radius:3px;border-left:3px solid;font-size:13px;margin-bottom:16px}
.alert-blue{border-color:var(--accent);background:rgba(30,95,196,.08);color:#a8c8ff}
.alert-gold{border-color:var(--gold);background:rgba(200,168,75,.08);color:var(--gold2)}
.alert-red{border-color:var(--red);background:rgba(231,76,60,.08);color:#f5b7b1}

/* SALARY TABLE */
.salary-row-high{color:var(--gold2)!important}
.salary-bonus{color:var(--green);font-size:11px}

/* SECTION TOGGLE */
.section-tabs{display:flex;gap:4px;margin-bottom:20px;flex-wrap:wrap}
.tab{font-family:'Oswald',sans-serif;font-size:12px;letter-spacing:2px;padding:8px 16px;border-radius:3px;border:1px solid var(--dim);color:var(--gray);cursor:pointer;transition:all .2s;background:none;text-transform:uppercase}
.tab:hover{border-color:var(--accent);color:var(--accent)}
.tab.active{background:rgba(30,95,196,.2);border-color:var(--accent);color:var(--white)}

/* dept badge */
.dept-badge{font-family:'Share Tech Mono',monospace;font-size:10px;padding:2px 7px;border-radius:2px;background:rgba(30,95,196,.2);border:1px solid rgba(30,95,196,.3);color:var(--accent)}
.dept-badge.swat{background:rgba(231,76,60,.15);border-color:rgba(231,76,60,.3);color:var(--red)}
.dept-badge.so,.dept-badge.hwp{background:rgba(200,168,75,.1);border-color:rgba(200,168,75,.3);color:var(--gold)}

/* actions */
.actions{display:flex;gap:6px;flex-wrap:wrap}

/* scroll */
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--dim);border-radius:3px}

/* responsive */
@media(max-width:768px){
  .topbar-nav{display:none}
  .form-row{grid-template-columns:1fr}
  .stats-row{grid-template-columns:repeat(2,1fr)}
}
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function getStatus(o) {
  if (o.suspended) return { label: "ZAWIESZONY", cls: "s-suspended" };
  if (o.redEntry)  return { label: "CZERWONY",   cls: "s-red" };
  if (o.yellowEntry) return { label: "ŻÓŁTY",    cls: "s-yellow" };
  if (o.onLeave)   return { label: "URLOP",      cls: "s-leave" };
  return { label: "AKTYWNY", cls: "s-active" };
}

function calcPay(officer, logEntries) {
  const totalHours = logEntries
    .filter(l => l.name === officer.name)
    .reduce((s, l) => s + Number(l.hours || 0), 0);
  const base = RANK_PAY[officer.rank] || 1500;
  const hourly = base / 10;
  let bonus = 0;
  if (officer.swat) bonus += 6000;
  if (officer.aiad) bonus += 8000;
  if (officer.ftd)  bonus += 12000;
  if (totalHours >= 20) bonus += 8000;
  return { totalHours: Math.round(totalHours * 10) / 10, base, hourly, bonus, total: Math.round(totalHours * hourly + bonus) };
}

function Ck({ val }) {
  return val
    ? <span className="ck ck-yes">✓</span>
    : <span className="ck ck-no">—</span>;
}

// ─── KOMPONENTY ──────────────────────────────────────────────────────────────

function LoginModal({ onLogin }) {
  const [login, setLogin] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const submit = () => {
    const found = ADMIN_CREDENTIALS.find(c => c.login === login && c.password === pass);
    if (found) { onLogin(found); }
    else { setErr("Nieprawidłowy login lub hasło."); }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">LSPD</div>
        <div className="login-sub">PANEL ZARZĄDU — DOSTĘP ZASTRZEŻONY</div>
        {err && <div className="login-err">{err}</div>}
        <div className="form-group" style={{marginBottom:12,textAlign:"left"}}>
          <label>Login</label>
          <input value={login} onChange={e=>setLogin(e.target.value)} placeholder="login" onKeyDown={e=>e.key==="Enter"&&submit()} />
        </div>
        <div className="form-group" style={{marginBottom:20,textAlign:"left"}}>
          <label>Hasło</label>
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&submit()} />
        </div>
        <button className="btn btn-gold" style={{width:"100%",justifyContent:"center"}} onClick={submit}>ZALOGUJ</button>
      </div>
    </div>
  );
}

function OfficerModal({ officer, onSave, onClose, isNew }) {
  const [form, setForm] = useState(officer || {
    badge:"", name:"", nick:"", rank:"Trainee Trooper", dept:"LSPD",
    suspended:false, redEntry:false, yellowEntry:false, onLeave:false,
    swat:false, aiad:false, ftd:false,
    fac:false, seu:false, sv:false, wu:false, asu:false, pwc:false, notes:""
  });
  const set = (k, v) => setForm(f => ({...f, [k]: v}));

  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-title">{isNew ? "DODAJ FUNKCJONARIUSZA" : "EDYTUJ FUNKCJONARIUSZA"}</div>
        <div className="form-row">
          <div className="form-group"><label>Odznaka</label><input value={form.badge} onChange={e=>set("badge",e.target.value)} /></div>
          <div className="form-group"><label>Imię i Nazwisko</label><input value={form.name} onChange={e=>set("name",e.target.value)} /></div>
          <div className="form-group"><label>Nick OOC</label><input value={form.nick} onChange={e=>set("nick",e.target.value)} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Stopień</label>
            <select value={form.rank} onChange={e=>set("rank",e.target.value)}>
              {RANKS.map(r=><option key={r}>{r}</option>)}
            </select>
          </div>
          <div className="form-group"><label>Wydział</label>
            <select value={form.dept} onChange={e=>set("dept",e.target.value)}>
              {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:13,letterSpacing:2,color:"var(--gold)",marginBottom:8,marginTop:8}}>STATUS</div>
        <div className="checks-grid">
          {[["suspended","Zawieszony"],["redEntry","Czerwony wpis"],["yellowEntry","Żółty wpis"],["onLeave","Urlop"]].map(([k,l])=>
            <label key={k} className="check-item"><input type="checkbox" checked={form[k]} onChange={e=>set(k,e.target.checked)}/>{l}</label>
          )}
        </div>

        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:13,letterSpacing:2,color:"var(--gold)",marginBottom:8,marginTop:16}}>WYDZIAŁ SPECJALNY</div>
        <div className="checks-grid">
          {[["swat","SWAT"],["aiad","AIAD"],["ftd","FTD"]].map(([k,l])=>
            <label key={k} className="check-item"><input type="checkbox" checked={form[k]} onChange={e=>set(k,e.target.checked)}/>{l}</label>
          )}
        </div>

        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:13,letterSpacing:2,color:"var(--gold)",marginBottom:8,marginTop:16}}>UPRAWNIENIA</div>
        <div className="checks-grid">
          {[["fac","FAC"],["seu","SEU"],["sv","SV"],["wu","WU"],["asu","ASU"],["pwc","PWC"]].map(([k,l])=>
            <label key={k} className="check-item"><input type="checkbox" checked={form[k]} onChange={e=>set(k,e.target.checked)}/>{l}</label>
          )}
        </div>

        <div style={{marginTop:16}}>
          <div className="form-group"><label>Notatki</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} /></div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-red btn-sm" onClick={onClose}>ANULUJ</button>
          <button className="btn btn-primary btn-sm" onClick={()=>onSave(form)}>ZAPISZ</button>
        </div>
      </div>
    </div>
  );
}

function LogModal({ officers, onSave, onClose }) {
  const [form, setForm] = useState({ name:"", date: new Date().toISOString().slice(0,10), start:"", end:"", hours:"", report:"" });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-title">DODAJ WPIS DO DZIENNIKA</div>
        <div className="form-row">
          <div className="form-group"><label>Funkcjonariusz</label>
            <select value={form.name} onChange={e=>set("name",e.target.value)}>
              <option value="">— wybierz —</option>
              {officers.map(o=><option key={o.id}>{o.name}</option>)}
            </select>
          </div>
          <div className="form-group"><label>Data</label><input type="date" value={form.date} onChange={e=>set("date",e.target.value)} /></div>
        </div>
        <div className="form-row">
          <div className="form-group"><label>Początek służby</label><input type="time" value={form.start} onChange={e=>set("start",e.target.value)} /></div>
          <div className="form-group"><label>Koniec służby</label><input type="time" value={form.end} onChange={e=>set("end",e.target.value)} /></div>
          <div className="form-group"><label>Liczba godzin</label><input type="number" step="0.5" value={form.hours} onChange={e=>set("hours",e.target.value)} /></div>
        </div>
        <div className="form-group"><label>Raport ze służby</label><textarea rows={4} value={form.report} onChange={e=>set("report",e.target.value)} /></div>
        <div className="modal-footer">
          <button className="btn btn-red btn-sm" onClick={onClose}>ANULUJ</button>
          <button className="btn btn-primary btn-sm" onClick={()=>{if(form.name&&form.hours)onSave(form);else alert("Wypełnij wymagane pola.")}}>ZAPISZ</button>
        </div>
      </div>
    </div>
  );
}

// ─── WIDOKI ──────────────────────────────────────────────────────────────────

function Dashboard({ officers, log }) {
  const active = officers.filter(o=>!o.suspended&&!o.onLeave).length;
  const suspended = officers.filter(o=>o.suspended).length;
  const swatCount = officers.filter(o=>o.swat).length;
  const deptCounts = DEPARTMENTS.reduce((acc,d)=>{acc[d]=(officers.filter(o=>o.dept===d).length);return acc},{});

  return (
    <div>
      <div style={{marginBottom:24}}>
        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:28,fontWeight:700,letterSpacing:4,color:"var(--white)"}}>
          PANEL GŁÓWNY <span style={{color:"var(--gold)"}}>LSPD</span>
        </div>
        <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--gray)",letterSpacing:2,marginTop:4}}>
          LOS SANTOS POLICE DEPARTMENT — SYSTEM ZARZĄDZANIA
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card blue"><div className="stat-num" style={{color:"var(--accent)"}}>{officers.length}</div><div className="stat-label">Funkcjonariuszy</div></div>
        <div className="stat-card green"><div className="stat-num" style={{color:"var(--green)"}}>{active}</div><div className="stat-label">Aktywnych</div></div>
        <div className="stat-card red"><div className="stat-num" style={{color:"var(--red)"}}>{suspended}</div><div className="stat-label">Zawieszonych</div></div>
        <div className="stat-card gold"><div className="stat-num" style={{color:"var(--gold)"}}>{swatCount}</div><div className="stat-label">SWAT</div></div>
        <div className="stat-card blue"><div className="stat-num" style={{color:"var(--accent)"}}>{log.length}</div><div className="stat-label">Wpisów Dziennika</div></div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
        <div className="card">
          <div className="card-title">Skład Wydziałów <span className="tag">OVERVIEW</span></div>
          <table style={{width:"100%",fontSize:13}}>
            <tbody>
              {Object.entries(deptCounts).filter(([,v])=>v>0).map(([d,v])=>(
                <tr key={d} style={{borderBottom:"1px solid var(--border)"}}>
                  <td style={{padding:"8px 0",color:"var(--white)"}}>{d}</td>
                  <td style={{textAlign:"right",color:"var(--accent)",fontFamily:"'Share Tech Mono',monospace"}}>{v} FP</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">Ostatnie Wpisy Dziennika <span className="tag">LOG</span></div>
          {log.slice(-5).reverse().map(l=>(
            <div key={l.id} style={{borderBottom:"1px solid var(--border)",paddingBottom:10,marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{color:"var(--white)",fontWeight:600,fontSize:13}}>{l.name}</span>
                <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--gray)"}}>{l.date} · {l.hours}h</span>
              </div>
              <div style={{fontSize:12,color:"var(--gray)",lineHeight:1.5}}>{l.report?.slice(0,80)}{l.report?.length>80?"…":""}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">Stopnie — Rozkład <span className="tag">RANKS</span></div>
          {RANKS.map(r=>{
            const cnt = officers.filter(o=>o.rank===r).length;
            if(!cnt) return null;
            return (
              <div key={r} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <div style={{flex:1,fontSize:12,color:"var(--gray)"}}>{r}</div>
                <div style={{width:40,height:6,background:"var(--blue)",borderRadius:3,overflow:"hidden"}}>
                  <div style={{width:`${Math.min(100,(cnt/officers.length)*400)}%`,height:"100%",background:"var(--accent)"}}/>
                </div>
                <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--accent)",width:20,textAlign:"right"}}>{cnt}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function OfficersView({ officers, setOfficers, isAdmin }) {
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [modal, setModal] = useState(null); // null | {type:'add'} | {type:'edit',officer}

  const filtered = officers.filter(o => {
    const q = search.toLowerCase();
    const matchQ = !q || o.name.toLowerCase().includes(q) || o.badge.includes(q) || (o.nick||"").toLowerCase().includes(q);
    const matchD = filterDept==="ALL" || o.dept===filterDept;
    const st = getStatus(o).label;
    const matchS = filterStatus==="ALL" || st===filterStatus;
    return matchQ && matchD && matchS;
  });

  const save = (form) => {
    if (modal.type === "add") {
      setOfficers(prev => [...prev, {...form, id: Date.now()}]);
    } else {
      setOfficers(prev => prev.map(o => o.id===modal.officer.id ? {...form, id:o.id} : o));
    }
    setModal(null);
  };

  const remove = (id) => {
    if (confirm("Usunąć funkcjonariusza?")) setOfficers(prev => prev.filter(o=>o.id!==id));
  };

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontFamily:"'Oswald',sans-serif",fontSize:24,fontWeight:700,letterSpacing:3,color:"var(--white)"}}>BAZA FUNKCJONARIUSZY</div>
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--gray)",letterSpacing:2,marginTop:2}}>ŁĄCZNIE: {filtered.length} / {officers.length}</div>
        </div>
        {isAdmin && <button className="btn btn-primary" onClick={()=>setModal({type:"add"})}>+ DODAJ FP</button>}
      </div>

      <div className="search-bar">
        <input className="search-input" placeholder="Szukaj po nazwisku, odznace, nicku..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="filter" value={filterDept} onChange={e=>setFilterDept(e.target.value)}>
          <option value="ALL">Wszystkie wydziały</option>
          {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
        </select>
        <select className="filter" value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
          <option value="ALL">Wszystkie statusy</option>
          <option>AKTYWNY</option><option>ZAWIESZONY</option><option>URLOP</option><option>ŻÓŁTY</option>
        </select>
      </div>

      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>Odznaka</th><th>Imię i Nazwisko</th><th>Nick</th><th>Stopień</th>
              <th>Wydział</th><th>Status</th>
              <th>FAC</th><th>SEU</th><th>SV</th><th>SWAT</th><th>AIAD</th><th>FTD</th>
              {isAdmin && <th>Akcje</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const st = getStatus(o);
              return (
                <tr key={o.id}>
                  <td><span className="badge-num">#{o.badge}</span></td>
                  <td className="name">{o.name}</td>
                  <td style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--gray)"}}>{o.nick}</td>
                  <td style={{fontSize:12,color:"var(--gray)"}}>{o.rank}</td>
                  <td><span className={`dept-badge ${o.dept.toLowerCase()}`}>{o.dept}</span></td>
                  <td><span className={`status ${st.cls}`}>{st.label}</span></td>
                  <td><Ck val={o.fac}/></td><td><Ck val={o.seu}/></td><td><Ck val={o.sv}/></td>
                  <td><Ck val={o.swat}/></td><td><Ck val={o.aiad}/></td><td><Ck val={o.ftd}/></td>
                  {isAdmin && (
                    <td>
                      <div className="actions">
                        <button className="btn btn-gold btn-sm" onClick={()=>setModal({type:"edit",officer:o})}>EDYTUJ</button>
                        <button className="btn btn-red btn-sm" onClick={()=>remove(o.id)}>USUŃ</button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && <OfficerModal officer={modal.officer} isNew={modal.type==="add"} onSave={save} onClose={()=>setModal(null)} />}
    </div>
  );
}

function LogView({ log, setLog, officers, isAdmin }) {
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = log.filter(l => {
    const q = search.toLowerCase();
    return !q || l.name.toLowerCase().includes(q) || l.report?.toLowerCase().includes(q);
  });

  const addEntry = (form) => {
    setLog(prev => [...prev, { ...form, id: Date.now() }]);
    setModal(false);
  };

  const remove = (id) => {
    if (confirm("Usunąć wpis?")) setLog(prev => prev.filter(l=>l.id!==id));
  };

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontFamily:"'Oswald',sans-serif",fontSize:24,fontWeight:700,letterSpacing:3}}>DZIENNIK SŁUŻB</div>
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--gray)",letterSpacing:2,marginTop:2}}>{log.length} WPISÓW</div>
        </div>
        {isAdmin && <button className="btn btn-primary" onClick={()=>setModal(true)}>+ DODAJ WPIS</button>}
      </div>

      <div className="search-bar">
        <input className="search-input" placeholder="Szukaj po nazwisku lub treści raportu..." value={search} onChange={e=>setSearch(e.target.value)} />
      </div>

      <div className="tbl-wrap">
        <table>
          <thead>
            <tr><th>Data</th><th>Funkcjonariusz</th><th>Czas służby</th><th>Godziny</th><th>Raport</th>{isAdmin&&<th>Akcje</th>}</tr>
          </thead>
          <tbody>
            {filtered.slice().reverse().map(l=>(
              <tr key={l.id}>
                <td style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11}}>{l.date}</td>
                <td className="name">{l.name}</td>
                <td style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--gray)"}}>{l.start} – {l.end}</td>
                <td><span style={{fontFamily:"'Share Tech Mono',monospace",color:"var(--accent)",fontWeight:"bold"}}>{l.hours}h</span></td>
                <td style={{fontSize:12,color:"var(--gray)",maxWidth:340}}>{l.report}</td>
                {isAdmin && <td><button className="btn btn-red btn-sm" onClick={()=>remove(l.id)}>USUŃ</button></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && <LogModal officers={officers} onSave={addEntry} onClose={()=>setModal(false)} />}
    </div>
  );
}

function SalaryView({ officers, log }) {
  const [filter, setFilter] = useState("ALL");
  const list = officers.filter(o => filter==="ALL" || o.dept===filter);

  const totalPay = list.reduce((s,o) => s + calcPay(o, log).total, 0);

  return (
    <div>
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:24,fontWeight:700,letterSpacing:3}}>WYPŁATY</div>
        <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--gray)",letterSpacing:2,marginTop:2}}>AKTUALNE NALICZENIA — ŁĄCZNIE: ${totalPay.toLocaleString()}</div>
      </div>

      <div className="alert alert-gold">
        <strong>Stawki:</strong> Plus: +$2,000 · Pochwała: +$5,000 · &gt;20h tygodniowo: +$8,000 · FTD: +$12,000 · AIAD: +$8,000 · SWAT: +$6,000
      </div>

      <div className="search-bar">
        <select className="filter" value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="ALL">Wszystkie wydziały</option>
          {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
        </select>
      </div>

      <div className="tbl-wrap">
        <table>
          <thead>
            <tr><th>Odznaka</th><th>Imię i Nazwisko</th><th>Stopień</th><th>Godziny</th><th>Stawka/h</th><th>Premia wydziałowa</th><th>ŁĄCZNIE</th></tr>
          </thead>
          <tbody>
            {list.map(o=>{
              const pay = calcPay(o, log);
              const isHigh = pay.total > 15000;
              return (
                <tr key={o.id}>
                  <td><span className="badge-num">#{o.badge}</span></td>
                  <td className={`name ${isHigh?"salary-row-high":""}`}>{o.name}</td>
                  <td style={{fontSize:11,color:"var(--gray)"}}>{o.rank}</td>
                  <td style={{fontFamily:"'Share Tech Mono',monospace",color:"var(--accent)"}}>{pay.totalHours}h</td>
                  <td style={{fontFamily:"'Share Tech Mono',monospace",color:"var(--gray)"}}>${ pay.hourly.toFixed(0)}</td>
                  <td style={{fontFamily:"'Share Tech Mono',monospace"}}>
                    {pay.bonus > 0
                      ? <span className="salary-bonus">+${pay.bonus.toLocaleString()}</span>
                      : <span style={{color:"var(--dim)"}}>—</span>}
                  </td>
                  <td style={{fontFamily:"'Oswald',sans-serif",fontSize:16,fontWeight:700,color: isHigh?"var(--gold2)":"var(--white)"}}>
                    ${pay.total.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RegulationsView({ regs, setRegs, isAdmin }) {
  const [editing, setEditing] = useState(null);
  const [newText, setNewText] = useState("");
  const [adding, setAdding] = useState(false);

  const save = (id, text) => {
    setRegs(prev => prev.map(r => r.id===id ? {...r,text} : r));
    setEditing(null);
  };
  const add = () => {
    if (!newText.trim()) return;
    setRegs(prev => [...prev, {id:Date.now(), text:newText.trim()}]);
    setNewText("");
    setAdding(false);
  };
  const remove = id => {
    if (confirm("Usunąć punkt?")) setRegs(prev => prev.filter(r=>r.id!==id));
  };

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontFamily:"'Oswald',sans-serif",fontSize:24,fontWeight:700,letterSpacing:3}}>REGULAMIN LSPD</div>
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--gray)",letterSpacing:2,marginTop:2}}>NAJWAŻNIEJSZE PUNKTY</div>
        </div>
        {isAdmin && <button className="btn btn-primary" onClick={()=>setAdding(true)}>+ DODAJ PUNKT</button>}
      </div>

      {adding && (
        <div className="card" style={{marginBottom:16}}>
          <div className="form-group" style={{marginBottom:10}}>
            <label>Nowy punkt regulaminu</label>
            <textarea value={newText} onChange={e=>setNewText(e.target.value)} rows={3} />
          </div>
          <div style={{display:"flex",gap:8}}>
            <button className="btn btn-primary btn-sm" onClick={add}>DODAJ</button>
            <button className="btn btn-red btn-sm" onClick={()=>{setAdding(false);setNewText("")}}>ANULUJ</button>
          </div>
        </div>
      )}

      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {regs.map((r,i)=>(
          <div key={r.id} style={{display:"flex",gap:12,alignItems:"flex-start",background:"var(--card)",border:"1px solid var(--border)",borderRadius:4,padding:"14px 16px"}}>
            <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:16,color:"var(--accent)",minWidth:28,fontWeight:"bold"}}>{String(i+1).padStart(2,"0")}</div>
            {editing===r.id ? (
              <div style={{flex:1}}>
                <textarea defaultValue={r.text} rows={2} style={{width:"100%",background:"rgba(255,255,255,.04)",border:"1px solid var(--accent)",borderRadius:3,color:"var(--white)",padding:"6px 8px",fontSize:13,fontFamily:"'Source Sans 3',sans-serif"}}
                  onBlur={e=>save(r.id,e.target.value)} autoFocus />
              </div>
            ) : (
              <div style={{flex:1,fontSize:14,color:"var(--gray)",lineHeight:1.6}}>{r.text}</div>
            )}
            {isAdmin && (
              <div style={{display:"flex",gap:4,flexShrink:0}}>
                <button className="btn btn-gold btn-sm" onClick={()=>setEditing(editing===r.id?null:r.id)}>EDYTUJ</button>
                <button className="btn btn-red btn-sm" onClick={()=>remove(r.id)}>✕</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DivisionView({ officers, setOfficers, isAdmin }) {
  const [activeDept, setActiveDept] = useState("SWAT");
  const depts = DEPARTMENTS;
  const members = officers.filter(o=>o.dept===activeDept || (activeDept==="SWAT"&&o.swat) || (activeDept==="AIAD"&&o.aiad) || (activeDept==="FTD"&&o.ftd));
  const deptMembers = officers.filter(o=>o.dept===activeDept);

  const toggleSpecial = (id, field) => {
    setOfficers(prev=>prev.map(o=>o.id===id?{...o,[field]:!o[field]}:o));
  };

  return (
    <div>
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:"'Oswald',sans-serif",fontSize:24,fontWeight:700,letterSpacing:3}}>WYDZIAŁY LSPD</div>
      </div>
      <div className="section-tabs">
        {depts.map(d=><button key={d} className={`tab ${activeDept===d?"active":""}`} onClick={()=>setActiveDept(d)}>{d}</button>)}
      </div>

      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>Odznaka</th><th>Imię i Nazwisko</th><th>Stopień</th><th>Status</th>
              {["SWAT","AIAD","FTD"].includes(activeDept) && <th>Przynależność</th>}
              {isAdmin && <th>Akcje</th>}
            </tr>
          </thead>
          <tbody>
            {deptMembers.map(o=>{
              const st=getStatus(o);
              const field = activeDept==="SWAT"?"swat":activeDept==="AIAD"?"aiad":activeDept==="FTD"?"ftd":null;
              return (
                <tr key={o.id}>
                  <td><span className="badge-num">#{o.badge}</span></td>
                  <td className="name">{o.name}</td>
                  <td style={{fontSize:12,color:"var(--gray)"}}>{o.rank}</td>
                  <td><span className={`status ${st.cls}`}>{st.label}</span></td>
                  {["SWAT","AIAD","FTD"].includes(activeDept) && <td><Ck val={o[field]}/></td>}
                  {isAdmin && field && (
                    <td>
                      <button className={`btn btn-sm ${o[field]?"btn-red":"btn-gold"}`} onClick={()=>toggleSpecial(o.id,field)}>
                        {o[field]?"USUŃ Z JEDNOSTKI":"DODAJ DO JEDNOSTKI"}
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
            {deptMembers.length===0 && <tr><td colSpan={10} style={{textAlign:"center",padding:32,color:"var(--gray)"}}>Brak funkcjonariuszy w tym wydziale</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── GŁÓWNA APLIKACJA ─────────────────────────────────────────────────────────
export default function App() {
  const [admin, setAdmin] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [page, setPage] = useState("dashboard");

  // Persistent state
  const [officers, setOfficers] = useState(INITIAL_OFFICERS);
  const [log, setLog] = useState(INITIAL_LOG);
  const [regs, setRegs] = useState(INITIAL_REGULATIONS);
  const [loaded, setLoaded] = useState(false);

  // Load from storage
  useEffect(() => {
    async function load() {
      try {
        const r1 = await window.storage.get("lspd-officers");
        if (r1) setOfficers(JSON.parse(r1.value));
        const r2 = await window.storage.get("lspd-log");
        if (r2) setLog(JSON.parse(r2.value));
        const r3 = await window.storage.get("lspd-regs");
        if (r3) setRegs(JSON.parse(r3.value));
      } catch(e) {}
      setLoaded(true);
    }
    load();
  }, []);

  // Save to storage on change
  const saveOfficers = useCallback(async (data) => {
    setOfficers(data);
    try { await window.storage.set("lspd-officers", JSON.stringify(data)); } catch(e) {}
  }, []);
  const saveLog = useCallback(async (data) => {
    const d = typeof data === "function" ? data(log) : data;
    setLog(d);
    try { await window.storage.set("lspd-log", JSON.stringify(d)); } catch(e) {}
  }, [log]);
  const saveRegs = useCallback(async (data) => {
    const d = typeof data === "function" ? data(regs) : data;
    setRegs(d);
    try { await window.storage.set("lspd-regs", JSON.stringify(d)); } catch(e) {}
  }, [regs]);

  // Wrapped setters that also persist
  const setOfficersPersist = useCallback((updater) => {
    setOfficers(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      window.storage.set("lspd-officers", JSON.stringify(next)).catch(()=>{});
      return next;
    });
  }, []);

  const isAdmin = !!admin;

  const PAGES = [
    {id:"dashboard",label:"Dashboard"},
    {id:"officers",label:"Funkcjonariusze"},
    {id:"divisions",label:"Wydziały"},
    {id:"log",label:"Dziennik"},
    {id:"salary",label:"Wypłaty"},
    {id:"regulations",label:"Regulamin"},
  ];

  if (!loaded) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",fontFamily:"'Share Tech Mono',monospace",color:"#c8a84b",fontSize:14,letterSpacing:3}}>
      ŁADOWANIE SYSTEMU LSPD...
    </div>
  );

  return (
    <>
      <style>{CSS}</style>
      {showLogin && !admin && <LoginModal onLogin={u=>{setAdmin(u);setShowLogin(false);}} />}
      <div className="app">
        <header className="topbar">
          <div className="topbar-stripe"/>
          <div className="topbar-inner">
            <div>
              <div className="topbar-logo">LSPD</div>
              <div className="topbar-sub">Los Santos Police Department</div>
            </div>
            <nav className="topbar-nav">
              {PAGES.map(p=>(
                <button key={p.id} className={`nav-btn ${page===p.id?"active":""}`} onClick={()=>setPage(p.id)}>{p.label}</button>
              ))}
            </nav>
            <div className="topbar-auth">
              <span className={`status-dot ${admin?"dot-on":"dot-off"}`}/>
              {admin ? (
                <>
                  <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:11,color:"var(--gold)"}}>{admin.role}</span>
                  <button className="btn btn-red btn-sm" onClick={()=>setAdmin(null)}>WYLOGUJ</button>
                </>
              ) : (
                <button className="btn btn-gold btn-sm" onClick={()=>setShowLogin(true)}>ZARZĄD — LOGIN</button>
              )}
            </div>
          </div>
        </header>

        <main className="main">
          {page==="dashboard" && <Dashboard officers={officers} log={log} />}
          {page==="officers" && <OfficersView officers={officers} setOfficers={setOfficersPersist} isAdmin={isAdmin} />}
          {page==="divisions" && <DivisionView officers={officers} setOfficers={setOfficersPersist} isAdmin={isAdmin} />}
          {page==="log" && <LogView log={log} setLog={saveLog} officers={officers} isAdmin={isAdmin} />}
          {page==="salary" && <SalaryView officers={officers} log={log} />}
          {page==="regulations" && <RegulationsView regs={regs} setRegs={saveRegs} isAdmin={isAdmin} />}
        </main>

        <footer style={{borderTop:"1px solid var(--border)",padding:"16px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontFamily:"'Oswald',sans-serif",fontSize:16,fontWeight:700,letterSpacing:4,color:"var(--gold)"}}>LSPD</div>
          <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:10,color:"var(--dim)"}}>LOS SANTOS POLICE DEPARTMENT · SYSTEM ZARZĄDZANIA v2.0 · DOSTĘP ZASTRZEŻONY</div>
        </footer>
      </div>
    </>
  );
}
