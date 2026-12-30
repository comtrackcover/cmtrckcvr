var CFG={
  email:"cmtrckinfo@gmail.com",
  whatsapp:"+27744699197",
  phone:"+27705521258",
  cur:"R",
  // No server or database is used: accounts and orders stay in the visitor's browser and emails are sent by EmailJS.
  api:"",
  // Emails to you and to customers: follow EMAIL-SETUP.txt, then paste the three EmailJS values here.
  emailjs:{publicKey:"ptWfYA1W2H4GkIeCm",serviceId:"service_3h7g5qd",templateId:"template_1c84v5c"}
};
// ===== Cover levels (from the Comtrack brochure). Monthly premiums: prem[age][who] =====
var GCOVER=[
{id:"m",name:"Member only"},
{id:"s",name:"Member, spouse and up to 6 children"},
{id:"f",name:"Member, spouse, 6 children, 4 parents and 4 extended members"}
];
var GAGE=[{id:"a",name:"Age 18 to 64"},{id:"b",name:"Age 65 to 84"}];
var GL=[
{n:1,name:"Entry level",cover:10000,prem:{a:{m:30,s:48,f:108},b:{m:35,s:53,f:116}},
items:["30kg maize meal","10kg rice","10kg samp","5kg chicken mixed portion","20kg beef stew","5kg beetroot","3kg onions","3 bags potatoes","2kg carrots","3 cabbages","4 robot pepper","3kg baked beans","1kg rama","2kg mayonnaise","4 spice variety","2lt cooking oil","1lt liquid soap"],
fun:["Removal","Storage","Documentation","Delivery","Coffin (budget)","Tent, 50 chairs and two tables","Grave marker","Graveyard preparation","Hearse + 2 family cars","Toilet","50 programmes","Medium coffin spray","1 A1 photo"]},
{n:2,name:"Primary level",cover:15000,prem:{a:{m:44,s:71,f:163},b:{m:52,s:79,f:174}},
items:["40kg maize meal","10kg rice","10kg samp","5kg chicken mixed portion","30kg beef stew","10kg beetroot","5kg onions","4 bags potatoes","5kg carrots","5 cabbages","8 robot pepper","6kg baked beans","2kg rama","3kg mayonnaise","4 spice variety","5lt cooking oil","2lt liquid soap"],
fun:["Removal","Storage","Documentation","Delivery","Coffin half view (casket)","Grave marker","Coffin spray","Tent, 50 chairs and three tables","Graveyard preparation","Hearse + 2 family cars","Executive toilet","Food warmer","50 programmes","Medium coffin spray","1 A1 photo","Two taxis"]},
{n:3,name:"Standard level",cover:20000,prem:{a:{m:59,s:95,f:217},b:{m:70,s:106,f:232}},
items:["40kg maize meal","10kg rice","10kg samp","10kg chicken mixed portion","40kg beef stew","10kg beetroot","10kg onions","4 bags potatoes","5kg carrots","6 cabbages","10 robot pepper","9kg baked beans","2kg rama","6kg mayonnaise","4 spice variety","5lt cooking oil","5lt liquid soap"],
fun:["Removal","Storage","Documentation","Delivery","Coffin (mini dome)","Grave marker","Tent, 100 chairs and four tables","Graveyard preparation","Hearse + 3 family cars","Executive toilet","Food warmer","100 programmes","4 taxis","Coffin spray","1 A1 photo"]},
{n:4,name:"Classic level",cover:30000,prem:{a:{m:89,s:143,f:325},b:{m:104,s:158,f:348}},
items:["40kg maize meal","10kg rice","10kg samp","10kg chicken mixed portion","50kg beef stew","10kg beetroot","10kg onions","5 bags potatoes","10kg carrots","1 bag cabbages","10 robot pepper","9kg baked beans","2kg rama","6kg mayonnaise","4 spice variety","5lt cooking oil","5lt liquid soap","150 x 330ml assorted cold drinks"],
fun:["Removal","Storage","Documentation","Delivery","Coffin (dome)","Grave marker","Tent, 100 chairs and four tables","Graveyard preparation","Hearse + 4 family cars","Executive toilet","Food warmer","100 programmes","5 taxis","Coffin spray","1 A1 photo"]},
{n:5,name:"Luxury level",cover:40000,prem:{a:{m:108,s:160,f:385},b:{m:121,s:189,f:401}},
items:["50kg maize meal","10kg rice","10kg samp","10kg chicken mixed portion","60kg beef stew","10kg beetroot","10kg onions","6 bags potatoes","10kg carrots","1 bag cabbages","15 robot pepper","12kg baked beans","2kg rama","6kg mayonnaise","4 spice variety","10lt cooking oil","5lt liquid soap","250 x 330ml assorted cold drinks","Additional cow (live)"],
fun:["Removal","Storage","Documentation","Delivery","Coffin (super dome)","Grave marker","Tent, 100 chairs and four tables","Graveyard preparation","Hearse + 5 family cars","Executive toilet","Food warmer","150 programmes","6 taxis","Coffin spray","1 A1 photo"]}
];
var WAIT="A six (6) month waiting period applies for natural death and twelve (12) months for suicide death. There is no waiting period for accidental death, provided the first premium is paid to us.";
var gSel={cover:"m",age:"a"},gOpen=1;

// ===== Helpers =====
function $(i){return document.getElementById(i)}
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function money(n){return CFG.cur+Number(n).toLocaleString("en-ZA")}
function digits(s){return String(s).replace(/\D/g,"")}
function byId(a,id){return a.filter(function(x){return x.id===id})[0]}
function gLevel(n){return GL.filter(function(x){return x.n===n})[0]}
function gPrem(L,c,a){return L.prem[a][c]}
function li(t){return '<li>'+esc(t)+'</li>'}
function opts(arr,sel){return arr.map(function(o){return '<option value="'+o.id+'"'+(o.id===sel?' selected':'')+'>'+esc(o.name)+'</option>'}).join('')}
function stamp(){return new Date().toISOString().slice(2,10).replace(/-/g,"")}
function rnd(){return 1000+Math.floor(Math.random()*9000)}
function fmtWhen(d){return d.toLocaleString("en-ZA",{dateStyle:"medium",timeStyle:"short"})}
var toastT;
function toast(t,ms){var e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove("show")},ms||2400)}
var still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Contact links =====
document.querySelectorAll(".tel").forEach(function(a){a.href="tel:"+CFG.phone});
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+digits(CFG.whatsapp)});
$("dk-mail").href="mailto:"+CFG.email;

// ===== Menu and current-section highlight =====
var burger=$("burger"),menu=$("menu");
function setMenu(o){menu.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")}
burger.addEventListener("click",function(){setMenu(!menu.classList.contains("open"))});
menu.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
var navLinks=[].slice.call(document.querySelectorAll('.menu a[href^="#"]:not(.cta)'));
var navSecs=navLinks.map(function(a){return document.querySelector(a.getAttribute("href"))});
function spy(){
var y=window.scrollY+130,cur=-1;
navSecs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=navLinks.length-1;
navLinks.forEach(function(a,i){var on=i===cur;a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
}
window.addEventListener("scroll",spy,{passive:true});window.addEventListener("resize",spy);

// ===== Hero pictures =====
var sl=document.querySelectorAll(".slide"),si=0,ht,hd=$("hdots");
hd.innerHTML=[].map.call(sl,function(_,k){return '<button aria-label="Show picture '+(k+1)+'" onclick="heroGo('+k+',true)"></button>'}).join("");
function markHero(){[].forEach.call(hd.children,function(d,k){d.classList.toggle("on",k===si)})}
function heroGo(n,manual){
if(n===si)return;
var cur=sl[si],nx=sl[n];
nx.style.transition="none";nx.style.transform="translateX(100%)";nx.offsetWidth;
nx.style.transition="";cur.style.transform="translateX(-100%)";nx.style.transform="translateX(0)";
si=n;markHero();if(manual)startHero();
}
function startHero(){clearInterval(ht);if(!still&&sl.length>1)ht=setInterval(function(){heroGo((si+1)%sl.length)},5500)}
markHero();startHero();

// ===== Cover levels =====
function pick(a,re){return a.filter(function(x){return re.test(x)})[0]||""}
function levelCard(L,i){
var n=L.items.length,tag=L.n===1?'<span class="tag">Lowest price</span>':L.n===5?'<span class="tag">Highest cover</span>':'';
return '<article class="lv" data-tilt="9" style="--i:'+i+'">'+tag+'<h3>Comtrack '+L.n+'</h3><div class="lvn">'+esc(L.name)+'</div><div class="price">'+money(gPrem(L,gSel.cover,gSel.age))+'<small> /month</small></div><ul class="ticks"><li><b>'+money(L.cover)+'</b> funeral cover</li><li>'+esc(pick(L.fun,/^Coffin/))+'</li><li>'+esc(pick(L.fun,/^Tent/))+'</li><li>'+esc(pick(L.fun,/^Hearse/))+'</li><li>Groceries: '+esc(L.items[0])+', '+esc(L.items[4])+' and '+(n-2)+' more</li></ul><div class="lvb"><button onclick="applyFor('+L.n+')">Get covered</button><button class="ghost" onclick="readLevel('+L.n+')">Full details</button></div></article>';
}
function renderLevels(){$("levels").innerHTML=GL.map(levelCard).join("")}
function setG(c,a){
gSel.cover=c;gSel.age=a;
["pb_cover","gd_cover"].forEach(function(id){if($(id))$(id).value=c});
["pb_age","gd_age"].forEach(function(id){if($(id))$(id).value=a});
renderLevels();
if(gdlg.open)updGdlg();
}
var gdlg=$("gdlg");
function readLevel(n){
gOpen=n;var L=gLevel(n);
$("gbody").innerHTML='<h2 id="gt">Comtrack '+L.n+' '+esc(L.name)+'</h2><div class="price"><span id="gd_price"></span><small> /month</small></div><p class="muted">'+money(L.cover)+' funeral cover</p>'
+'<div class="gsel2"><div><label for="gd_cover">Who is covered</label><select id="gd_cover">'+opts(GCOVER,gSel.cover)+'</select></div><div><label for="gd_age">Age of main member</label><select id="gd_age">'+opts(GAGE,gSel.age)+'</select></div></div>'
+'<h3 class="dh">Groceries included ('+L.items.length+' items)</h3><ul class="two">'+L.items.map(li).join('')+'</ul>'
+'<h3 class="dh">Funeral benefits</h3><ul class="two">'+L.fun.map(li).join('')+'</ul>'
+'<h3 class="dh">Monthly premiums for '+money(L.cover)+' cover</h3><div class="wrap"><table id="gd_table"></table></div>'
+'<p class="fine">'+esc(WAIT)+'</p>'
+'<div class="row"><button id="gd_add">Get covered</button><button class="ghost" onclick="gdlg.close()">Close</button></div>';
$("gd_cover").onchange=function(){setG(this.value,gSel.age)};
$("gd_age").onchange=function(){setG(gSel.cover,this.value)};
$("gd_add").onclick=function(){gdlg.close();applyFor(n)};
updGdlg();gdlg.showModal();
}
function updGdlg(){
var L=gLevel(gOpen);
$("gd_price").textContent=money(gPrem(L,gSel.cover,gSel.age));
$("gd_table").innerHTML='<tr><th>Who is covered</th>'+GAGE.map(function(a){return '<th>'+esc(a.name)+'</th>'}).join('')+'</tr>'+GCOVER.map(function(c){return '<tr><td>'+esc(c.name)+'</td>'+GAGE.map(function(a){return '<td class="'+(c.id===gSel.cover&&a.id===gSel.age?'hl':'')+'">'+money(L.prem[a.id][c.id])+'</td>'}).join('')+'</tr>'}).join('');
}
function buildForms(){
["pb_cover"].forEach(function(id){$(id).innerHTML=opts(GCOVER,gSel.cover);$(id).onchange=function(){setG(this.value,gSel.age)}});
$("pb_age").innerHTML=opts(GAGE,gSel.age);$("pb_age").onchange=function(){setG(gSel.cover,this.value)};
$("ci").innerHTML='<option value="">Not sure yet</option>'+GL.map(function(L){return '<option value="Comtrack '+L.n+' '+esc(L.name)+'">Comtrack '+L.n+' '+esc(L.name)+' ('+money(L.cover)+' cover)</option>'}).join('');
$("waitnote").textContent=WAIT;$("faqwait").textContent=WAIT;
}

// ===== Personal details pop-up (asked once, remembered on this device) =====
var PROVINCES=["Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo","Mpumalanga","Northern Cape","North West","Western Cape"];
var KF=[
{g:"Personal details",f:[
{k:"fullName",l:"Full name and surname",ac:"name",req:1,full:1},
{k:"idType",l:"ID type",o:["South African ID","Passport","Other"],req:1},
{k:"idNumber",l:"ID or passport number",req:1},
{k:"dob",l:"Date of birth",t:"date",req:1},
{k:"gender",l:"Gender",o:["Female","Male","Other","Prefer not to say"],req:1},
{k:"race",l:"Race",o:["African","Coloured","Indian or Asian","White","Other","Prefer not to say"],req:1},
{k:"nationality",l:"Nationality",req:1},
{k:"marital",l:"Marital status",o:["Single","Married","Divorced","Widowed","Living together"],req:1},
{k:"birthPlace",l:"Place of birth (town or city, country)",req:1}]},
{g:"Contact details",f:[
{k:"phone",l:"Cell phone number",t:"tel",ac:"tel",req:1},
{k:"altPhone",l:"Alternative phone number",t:"tel"},
{k:"email",l:"Email address",t:"email",ac:"email",req:1,full:1}]},
{g:"Residential address",f:[
{k:"street",l:"Street address",ac:"street-address",req:1,full:1},
{k:"suburb",l:"Suburb",req:1},
{k:"city",l:"City or town",ac:"address-level2",req:1},
{k:"province",l:"Province",o:PROVINCES,req:1},
{k:"postal",l:"Postal code",ac:"postal-code",req:1}]},
{g:"Next of kin",f:[
{k:"kinName",l:"Next of kin: full name",req:1},
{k:"kinRel",l:"Next of kin: relationship",req:1},
{k:"kinPhone",l:"Next of kin: phone number",t:"tel",req:1}]}
];
var kctx=null,ksending=false,kdone=null,kdlg=$("kdlg"),sdlg=$("sdlg"),udlg=$("udlg");
function renderKyc(){
var today=new Date().toISOString().slice(0,10);
$("kfields").innerHTML=KF.map(function(g){
return '<fieldset><legend>'+g.g+'</legend><div class="kgrid">'+g.f.map(function(f){
var id="k_"+f.k,ctl;
if(f.o)ctl='<select id="'+id+'"><option value="">Select...</option>'+f.o.map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select>';
else ctl='<input id="'+id+'" type="'+(f.t||"text")+'"'+(f.ac?' autocomplete="'+f.ac+'"':'')+(f.t==="date"?' max="'+today+'"':'')+'>';
return '<div class="kf'+(f.full?' full':'')+'"><label for="'+id+'">'+f.l+(f.req?' *':'')+'</label>'+ctl+'<span class="kerr" id="e_'+f.k+'"></span></div>';
}).join('')+'</div></fieldset>';
}).join('');
$("k_idType").value="South African ID";$("k_nationality").value="South African";
$("kconsent").checked=false;$("kmsg").textContent="";
}
function openKyc(ctx){
if(kdlg.open||ksending)return;
kctx=ctx;renderKyc();
$("kgo").textContent="Submit my application";
kdlg.showModal();
}
function closeKyc(){if(!ksending)kdlg.close()}
kdlg.addEventListener("cancel",function(e){if(ksending)e.preventDefault()});
function luhn(s){var sum=0,alt=false;for(var i=s.length-1;i>=0;i--){var d=+s.charAt(i);if(alt){d*=2;if(d>9)d-=9}sum+=d;alt=!alt}return sum%10===0}
function validId(type,v){
if(type==="South African ID"){
if(!/^\d{13}$/.test(v))return "A South African ID number has 13 digits.";
var mm=+v.slice(2,4),dd=+v.slice(4,6);
if(mm<1||mm>12||dd<1||dd>31||!luhn(v))return "That ID number does not look valid. Please check it.";
return "";
}
return /^[A-Za-z0-9]{6,20}$/.test(v)?"":"Enter 6 to 20 letters or numbers, without spaces.";
}
function ageOf(s){var d=new Date(s+"T00:00:00");if(isNaN(d.getTime()))return null;var t=new Date(),a=t.getFullYear()-d.getFullYear();if(t.getMonth()<d.getMonth()||(t.getMonth()===d.getMonth()&&t.getDate()<d.getDate()))a--;return a<0?null:a}
function validateKyc(){
var v={},bad=null;
KF.forEach(function(g){g.f.forEach(function(f){v[f.k]=$("k_"+f.k).value.trim()})});
function err(k,t){$("e_"+k).textContent=t;$("k_"+k).classList.toggle("bad",!!t);if(t&&!bad)bad=$("k_"+k)}
KF.forEach(function(g){g.f.forEach(function(f){err(f.k,f.req&&!v[f.k]?"Please fill this in.":"")})});
if(v.idNumber)err("idNumber",validId(v.idType,v.idNumber));
if(v.dob){var a=ageOf(v.dob);err("dob",a===null||a>120?"Enter a valid date of birth.":a<18?"You must be 18 or older to apply.":"")}
["phone","altPhone","kinPhone"].forEach(function(k){if(v[k]){var n=digits(v[k]).length;err(k,n<9||n>15?"Enter a valid phone number.":"")}});
if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email))err("email","Enter a valid email address.");
if(v.postal&&!/^\d{4}$/.test(v.postal))err("postal","South African postal codes have 4 digits.");
var okc=$("kconsent").checked;
$("kmsg").textContent=okc?"":"Please tick the box to confirm and give your consent.";
if(!okc&&!bad)bad=$("kconsent");
if(bad){bad.focus();return null}
return v;
}

// ===== Records (numbered list like a Notepad log) =====
function maskId(v){return v.idNumber?"******"+v.idNumber.slice(-4):"-"}
function maskEmail(e){var p=String(e).split("@");return p.length<2?e:p[0].charAt(0)+"***@"+p[1]}
function recText(r){
var L=["COMTRACK FUNERAL COVER - NEW CUSTOMER RECORD","==========================================","Reference : "+r.ref,"Received  : "+fmtWhen(r.when),"Type      : "+r.type,""],n=0;
KF.forEach(function(g){L.push(g.g.toUpperCase());g.f.forEach(function(f){n++;L.push("  "+n+". "+f.l+": "+(r.v[f.k]||"-"))});L.push("")});
L.push("COVER APPLIED FOR");
r.rows.forEach(function(i){L.push("  - "+i.name+" ("+i.detail+")");L.push("    Monthly premium: "+money(i.line))});
L.push("");L.push("Consent (POPIA): Yes, given on "+fmtWhen(r.when));
return L.join("\n");
}
function wrapHtml(x){return '<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#1c2a2e;line-height:1.5">'+x+'</div>'}
var H3='<h3 style="margin:18px 0 6px;font-size:15px;color:#2e5b61">';
function coverBlock(r){return H3+'Cover applied for</h3>'+r.rows.map(function(i){return '<p style="margin:0 0 6px"><b>'+esc(i.name)+'</b><br><span style="color:#58686d">'+esc(i.detail)+'</span><br>Monthly premium: <b>'+money(i.line)+'</b></p>'}).join('')}
function ownerHtml(r){
var td='style="padding:6px 10px;border-bottom:1px solid #e3e6e6;font-size:14px;vertical-align:top"',n=0;
var sec=KF.map(function(g){return H3+esc(g.g)+'</h3><table style="width:100%;border-collapse:collapse">'+g.f.map(function(f){n++;return '<tr><td '+td+' width="30">'+n+'.</td><td '+td+' width="38%"><b>'+esc(f.l)+'</b></td><td '+td+'>'+esc(r.v[f.k]||"-")+'</td></tr>'}).join('')+'</table>'}).join('');
return wrapHtml('<h2 style="margin:0">New customer: '+esc(r.v.fullName)+'</h2><p style="margin:4px 0 0;color:#58686d">'+esc(r.type)+' | Reference '+esc(r.ref)+' | Received '+esc(fmtWhen(r.when))+'</p>'+coverBlock(r)+sec+'<p style="margin-top:18px;color:#58686d;font-size:13px">Consent (POPIA) given on '+esc(fmtWhen(r.when))+'. Reply to this email to contact the customer.</p>');
}
function custHtml(r){
var v=r.v;
return wrapHtml('<h2 style="margin:0">Comtrack Funeral Cover</h2><p style="margin:0 0 14px;color:#58686d">Confirmation</p><p>Dear '+esc(v.fullName.split(" ")[0])+',</p><p>Thank you. We have received your application. A member of our team will call you on <b>'+esc(v.phone)+'</b> to confirm your details and your first premium.</p><p style="margin:0"><b>Reference:</b> '+esc(r.ref)+'<br><b>Received:</b> '+esc(fmtWhen(r.when))+'</p>'+coverBlock(r)+H3+'Details we have on file</h3><p style="margin:0">'+esc(v.fullName)+'<br>ID or passport: '+esc(maskId(v))+'<br>Phone: '+esc(v.phone)+'<br>Email: '+esc(v.email)+'<br>Address: '+esc(v.street+', '+v.suburb+', '+v.city+', '+v.province+', '+v.postal)+'</p><p style="margin-top:16px;color:#58686d;font-size:13px">If anything is wrong, call us on '+esc(CFG.phone)+' or reply to '+esc(CFG.email)+'.</p>');
}
function custText(r){return "COMTRACK FUNERAL COVER - CONFIRMATION\n\nDear "+r.v.fullName.split(" ")[0]+",\nThank you. We have received your application. We will call you on "+r.v.phone+" to confirm your details and your first premium.\n\nReference: "+r.ref+"\nReceived: "+fmtWhen(r.when)+"\n\n"+r.rows.map(function(i){return i.name+" ("+i.detail+")\nMonthly premium: "+money(i.line)}).join("\n")+"\n\nTel: "+CFG.phone+"  Email: "+CFG.email}

// ===== Sending (EmailJS) =====
function mailReady(){var c=CFG.emailjs;return !!(window.emailjs&&c.publicKey&&c.serviceId&&c.templateId)}
var mailInit=false;
function sendMail(to,toName,subject,html,text,replyTo,m){
var c=CFG.emailjs;if(!mailInit){emailjs.init({publicKey:c.publicKey});mailInit=true}
var p=emailjs.send(c.serviceId,c.templateId,{to_email:to,to_name:toName,subject:subject,receipt_html:html,receipt_text:text,reply_to:replyTo,order_id:m.ref,total:m.total||"",customer_name:m.name,customer_email:m.email||"",customer_phone:m.phone||""});
return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error("Email timed out"))},25000)})]);
}
function showDone(o){
$("st").textContent=o.title;$("sm").textContent=o.msg;$("sref").textContent="Reference: "+o.ref;
$("smail").hidden=o.ownerOk;
$("smail").onclick=function(){location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent(o.subject)+"&body="+encodeURIComponent(o.text)};
$("sdl").onclick=function(){
var b=new Blob([o.copy.replace(/\n/g,"\r\n")],{type:"text/plain;charset=utf-8"});
var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="Comtrack-"+o.ref+".txt";
document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
};
kdone=o;sdlg.showModal();$("sok").focus();
}

// ===== Get covered =====
function applyFor(n){
var L=gLevel(n),p=gPrem(L,gSel.cover,gSel.age);
proceed({rows:[{name:"Comtrack "+n+" "+L.name+" ("+money(L.cover)+" funeral cover and groceries)",detail:byId(GCOVER,gSel.cover).name+", "+byId(GAGE,gSel.age).name.toLowerCase(),line:p}],plan:"Comtrack "+n+" "+L.name,premium:p});
}
function proceed(ctx){
if(ksending||kdlg.open||udlg.open)return;
var p=ls("sf_profile",null);
if(!p){openKyc(ctx);return}
$("um").textContent="Continue as "+p.fullName+" ("+maskEmail(p.email)+")? We will use your saved details, so there is nothing to fill in.";
$("uyes").onclick=function(){udlg.close();ksending=true;toast("Sending...",60000);complete(ctx,Object.assign({},p),false)};
$("uno").onclick=function(){udlg.close();openKyc(ctx)};
udlg.showModal();
}
async function complete(ctx,v,enrolled){
ksending=true;
var r={ref:"CC-"+stamp()+"-"+rnd(),type:"Cover application",when:new Date(),v:v,rows:ctx.rows};
var text=recText(r),ownerOk=false,custOk=false,meta={ref:r.ref,total:money(ctx.premium)+" per month",name:v.fullName,email:v.email,phone:v.phone};
if(mailReady()){
try{await sendMail(CFG.email,"Comtrack Funeral Cover","New customer: "+v.fullName+" - "+ctx.plan+" ("+r.ref+")",ownerHtml(r),text,v.email,meta);ownerOk=true}catch(e){console.error("Owner email failed",e)}
try{await sendMail(v.email,v.fullName,"We have received your application ("+r.ref+")",custHtml(r),custText(r),CFG.email,meta);custOk=true}catch(e){console.error("Customer email failed",e)}
}
ksending=false;$("kgo").disabled=false;$("kgo").textContent="Submit my application";
if(kdlg.open)kdlg.close();
$("toast").classList.remove("show");
var first=v.fullName.split(" ")[0],msg;
if(ownerOk&&custOk)msg="Thank you, "+first+". We have received your application for "+ctx.plan+". A confirmation has been emailed to "+v.email+" and we will call you on "+v.phone+" to confirm your details and your first premium.";
else if(ownerOk)msg="Thank you, "+first+". We have received your application for "+ctx.plan+" and will call you on "+v.phone+". We could not send the confirmation email to "+v.email+", so please keep your reference.";
else msg="Thank you, "+first+". Your application for "+ctx.plan+" has been captured, but it could not be emailed to us automatically. Please press \"Email it to us\" so we receive it, or call us on "+CFG.phone+".";
if(enrolled&&!ls("sf_profile",null)){}
var masked=Object.assign({},r,{v:Object.assign({},v,{idNumber:maskId(v)})});
showDone({title:enrolled?"Your information has been captured":"Your application has been received",msg:msg,ref:r.ref,ownerOk:ownerOk,text:text,copy:recText(masked),subject:"New customer: "+v.fullName+" ("+r.ref+")"});
}
async function submitKyc(ev){
ev.preventDefault();
if(ksending)return;
var v=validateKyc();if(!v)return;
ksending=true;$("kgo").disabled=true;$("kgo").textContent="Submitting...";
sv("sf_profile",v);
await complete(kctx,v,true);
}
$("clearsaved").addEventListener("click",function(e){
e.preventDefault();
if(!ls("sf_profile",null)){toast("There are no saved details on this device");return}
if(confirm("Remove the personal details saved on this device? You will be asked for them again next time.")){try{localStorage.removeItem("sf_profile")}catch(x){}toast("Your saved details were removed")}
});

// ===== Call-back request (name and phone only) =====
async function sendCallback(){
var d={name:$("cn").value.trim(),phone:$("cp").value.trim(),email:$("ce").value.trim(),level:$("ci").value,message:$("cm").value.trim()},m=$("cmsg");
m.style.color="var(--err)";
if(!d.name){m.textContent="Please enter your name.";return}
if(digits(d.phone).length<9){m.textContent="Please enter a phone number we can call.";return}
if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email)){m.textContent="That email address does not look right.";return}
m.textContent="";$("cgo").disabled=true;$("cgo").textContent="Sending...";
var when=new Date(),ref="CB-"+stamp()+"-"+rnd();
var text="COMTRACK FUNERAL COVER - CALL-BACK REQUEST\n==========================================\nReference : "+ref+"\nReceived  : "+fmtWhen(when)+"\n\n  Name: "+d.name+"\n  Phone: "+d.phone+"\n  Email: "+(d.email||"-")+"\n  Interested in: "+(d.level||"Not sure yet")+"\n  Message: "+(d.message||"-");
var html=wrapHtml('<h2 style="margin:0">Call-back request: '+esc(d.name)+'</h2><p style="margin:4px 0 12px;color:#58686d">Reference '+esc(ref)+' | Received '+esc(fmtWhen(when))+'</p><p style="margin:0"><b>Phone:</b> '+esc(d.phone)+'<br><b>Email:</b> '+esc(d.email||"-")+'<br><b>Interested in:</b> '+esc(d.level||"Not sure yet")+'</p><p style="white-space:pre-wrap"><b>Message:</b> '+esc(d.message||"-")+'</p>');
var ownerOk=false,meta={ref:ref,name:d.name,email:d.email,phone:d.phone};
if(mailReady()){
try{await sendMail(CFG.email,"Comtrack Funeral Cover","Call-back request: "+d.name+" ("+ref+")",html,text,d.email||CFG.email,meta);ownerOk=true}catch(e){console.error("Call-back email failed",e)}
if(d.email){try{await sendMail(d.email,d.name,"We will call you back ("+ref+")",wrapHtml('<h2 style="margin:0">Comtrack Funeral Cover</h2><p>Dear '+esc(d.name.split(" ")[0])+',</p><p>Thank you. We have your request and will call you on <b>'+esc(d.phone)+'</b>.</p><p style="color:#58686d;font-size:13px">Reference '+esc(ref)+'. Tel: '+esc(CFG.phone)+'.</p>'),"Thank you. We will call you on "+d.phone+". Reference "+ref,CFG.email,meta)}catch(e){console.error(e)}}
}
$("cgo").disabled=false;$("cgo").textContent="Call me back";
$("cm").value="";$("cp").value="";$("ci").value="";
showDone({title:"We will call you back",msg:"Thank you, "+d.name.split(" ")[0]+". "+(ownerOk?"We have your request and will call you on "+d.phone+".":"Your request could not be emailed to us automatically. Please press \"Email it to us\" or call us on "+CFG.phone+"."),ref:ref,ownerOk:ownerOk,text:text,copy:text,subject:"Call-back request: "+d.name+" ("+ref+")"});
}

// ===== Start =====
buildForms();renderLevels();spy();

// ===== 3D: cards lean towards the pointer, hero layers move at different depths, sections rise into view =====
var canHover=window.matchMedia("(hover: hover) and (pointer: fine)").matches;
var hero=document.querySelector(".hero"),tiltEl=null;
function tiltReset(el){el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg");el.classList.remove("tilting")}
if(!still&&canHover){
document.addEventListener("pointermove",function(e){
var t=e.target.closest?e.target.closest("[data-tilt]"):null;
if(tiltEl&&tiltEl!==t){tiltReset(tiltEl);tiltEl=null}
if(!t)return;
tiltEl=t;
var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,max=parseFloat(t.getAttribute("data-tilt"))||8;
t.style.setProperty("--ry",((px-.5)*2*max).toFixed(2)+"deg");
t.style.setProperty("--rx",((.5-py)*2*max).toFixed(2)+"deg");
t.style.setProperty("--mx",(px*100).toFixed(1)+"%");t.style.setProperty("--my",(py*100).toFixed(1)+"%");
t.classList.add("tilting");
});
document.documentElement.addEventListener("mouseleave",function(){if(tiltEl){tiltReset(tiltEl);tiltEl=null}});
hero.addEventListener("pointermove",function(e){
var r=hero.getBoundingClientRect();
hero.style.setProperty("--hx",(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));
hero.style.setProperty("--hy",(((e.clientY-r.top)/r.height-.5)*2).toFixed(3));
});
hero.addEventListener("pointerleave",function(){hero.style.setProperty("--hx",0);hero.style.setProperty("--hy",0)});
}
if(!still){
window.addEventListener("scroll",function(){if(window.scrollY<900)hero.style.setProperty("--sy",window.scrollY)},{passive:true});
if("IntersectionObserver" in window){
document.documentElement.classList.add("js3d");
var obs=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting)return;
e.target.classList.add("in-view");obs.unobserve(e.target);
if(e.target.hasAttribute("data-stagger"))setTimeout(function(){e.target.classList.add("settled")},1800);
})},{threshold:.05,rootMargin:"0px 0px -5% 0px"});
document.querySelectorAll(".rv,[data-stagger]").forEach(function(el){
if(el.hasAttribute("data-stagger"))[].forEach.call(el.children,function(c,i){if(!c.style.getPropertyValue("--i"))c.style.setProperty("--i",i)});
obs.observe(el);
});
}
}
