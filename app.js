(function(){
'use strict';
var SJ=window.SJ||{},ORG=SJ.org||{},C=SJ.contact||{},SO=SJ.social||{},IM=SJ.images||{},DC=SJ.docs||{};
var L='sw';try{L=localStorage.getItem('lg')||'sw'}catch(e){}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tx(sw,en){return '<span data-sw="'+esc(sw)+'" data-en="'+esc(en)+'">'+esc(L=='en'?en:sw)+'</span>'}
var ORG_FULL=ORG.full||'St. Joseph Ikelu College of Health and Allied Sciences Students\u2019 Organisations',ORG_COLLEGE=ORG.college||'St. Joseph Ikelu College of Health and Allied Sciences';
var D={"Mandhari": "Gallery", "Mandhari ya Chuo": "Campus Gallery", "Picha na video za maisha ya chuo chetu.": "Photos and videos of life at our college.", "Mandhari ya chuo yatawekwa hapa.": "Campus photos and videos will appear here.", "Mandhari – SJICHASSO": "Gallery – SJICHASSO", "SJICHASSO inasimama kwa": "SJICHASSO stands for", "Ni chombo cha uongozi na uwakilishi wa wanafunzi wa St. Joseph Ikelu College of Health and Allied Sciences (SJICHAS).": "It is the student leadership and representation body of St. Joseph Ikelu College of Health and Allied Sciences (SJICHAS).", "Kuhusu chuo": "About the college", "SJICHAS ni chuo kipya cha afya kilichopo Makambako, Mkoa wa Njombe. Kinatoa programu zifuatazo:": "SJICHAS is a new health college located in Makambako, Njombe Region. It offers the following programs:", "Kazi yetu": "Our work", "Tunachofanya": "What SJICHASSO Does", "Tunashughulikia uwakilishi wa wanafunzi kwa uongozi wa chuo.": "We deal with students’ representation to the college’s leadership.", "Madarasa": "Classes", "Viongozi wengine": "Other leaders", "Timu ya uongozi": "Leadership team", "[Cheo kitawekwa]": "[Role to be added]", "Mwakilishi wa Darasa": "Class Representative", "Vyeo vitawekwa na uongozi.": "Roles will be added by the leadership.", "Mkuu wa Chuo": "College Principal", "Dean of Students": "Dean of Students", "Baraza la Mawaziri": "Cabinet of Ministers", "Wawakilishi wa Madarasa": "Class Representatives", "Wanafunzi": "Students", "Waziri wa Ulinzi na Usalama": "Minister of Protection and Security", "Waziri wa Elimu": "Minister of Education", "Waziri wa Sheria na Nidhamu": "Minister of Law and Discipline", "Waziri wa Michezo, Utamaduni na Mawasiliano": "Minister of Sports, Culture and Communication", "Waziri wa Afya, Mazingira na Miundombinu": "Minister of Health, Environment and Infrastructure", "Muundo": "Structure", "Muundo wa Serikali ya Wanafunzi": "Student Government Structure", "Viongozi wakuu": "Top leaders", "Viongozi wetu": "Our leaders", "Uongozi wa Chuo": "College leadership", "Walezi wa Serikali ya Wanafunzi": "Guardians of the Student Government", "Majina na picha za viongozi zitawekwa na uongozi.": "Leaders’ names and photos will be added by the leadership.", "Ruka hadi maudhui": "Skip to content", "Mwanzo": "Home", "Kuhusu Sisi": "About Us", "Uongozi": "Leadership", "Shughuli": "Activities", "Habari": "News", "Nyaraka": "Documents", "Jiunge Nasi": "Join Us", "Jiunge": "Join", "Umoja • Uongozi • Maendeleo": "Unity • Leadership • Progress", "Sauti Moja. Maono Moja.": "One Voice. One Vision.", "Uongozi wa Wanafunzi.": "Student Leadership.", "Jukwaa la umoja, uwakilishi na maendeleo ya wanafunzi.": "A platform for student unity, representation and progress.", "Uwakilishi": "Representation", "Kusimamia maslahi ya wanafunzi katika ngazi zote.": "Championing student interests at every level.", "Umoja": "Unity", "Kujenga mshikamano miongoni mwa wanafunzi.": "Building solidarity among students.", "Uwajibikaji": "Accountability", "Kuhakikisha uwazi na uwajibikaji katika uongozi.": "Ensuring transparency and accountability in leadership.", "Kuhusu SJICHASSO": "About SJICHASSO", "Sauti ya wanafunzi wa chuo chetu.": "The voice of our college’s students.", "SJICHASSO ni chombo cha uongozi na uwakilishi wa wanafunzi wa St. Joseph Ikelu College of Health and Allied Sciences (SJICHAS).": "SJICHASSO is the student leadership and representation body of St. Joseph Ikelu College of Health and Allied Sciences (SJICHAS).", "Jina kamili": "Full name", "Soma zaidi": "Read more", "Muundo wa uongozi": "Leadership structure", "Rais": "President", "Makamu wa Rais": "Vice President", "Waziri Mkuu": "Prime Minister", "Mawaziri wa ngazi za chini": "Ministers at lower levels", "Mawaziri": "Ministers", "Angalia viongozi wote →": "See all leaders →", "Shughuli Zetu": "Our Activities", "Vilabu vya Kitaaluma": "Academic Clubs", "Afya na Jinsia": "Health and Gender", "Sanaa na Utamaduni": "Arts and Culture", "Michezo": "Sports", "Viongozi Wetu": "Our Leaders", "Nyaraka Muhimu": "Key Documents", "Katiba": "Constitution", "Kanuni za Maadili": "Code of Ethics", "Kalenda ya Mwaka": "Yearly Calendar", "Inakuja": "Coming soon", "Habari na Matukio": "News and Events", "Angalia zote": "View all", "Habari na matangazo ya SJICHASSO yatachapishwa hapa.": "SJICHASSO news and announcements will be published here.", "Sauti yako ina nafasi.": "Your voice matters.", "Jiunge na SJICHASSO leo kwa ajili ya mustakabali bora wa wanafunzi.": "Join SJICHASSO today for a better future for students.", "Sauti ya wanafunzi wa St. Joseph Ikelu College of Health and Allied Sciences.": "The voice of the students of St. Joseph Ikelu College of Health and Allied Sciences.", "Mwelekeo wetu": "Our direction", "Dira, dhamira na historia": "Vision, mission and history", "Dira": "Vision", "Dhamira": "Mission", "Historia": "History", "[Dira ya SJICHASSO itawekwa hapa.]": "[SJICHASSO’s vision will be added here.]", "[Dhamira ya SJICHASSO itawekwa hapa.]": "[SJICHASSO’s mission will be added here.]", "[Historia ya SJICHASSO itawekwa hapa.]": "[SJICHASSO’s history will be added here.]", "Viongozi wanaowakilisha sauti ya wanafunzi.": "Leaders who represent the student voice.", "[Jina la kiongozi]": "[Leader’s name]", "[Jina la waziri]": "[Minister’s name]", "Waziri wa [Wizara]": "Minister of [Ministry]", "Majina, picha na wizara zitawekwa na uongozi.": "Names, photos and ministries will be added by the leadership.", "Zaidi ya uongozi: maisha ya chuo.": "More than leadership: campus life.", "Nafasi ya wanafunzi kujifunza, kujadili na kukuza maarifa pamoja.": "A space for students to learn, discuss and grow their knowledge together.", "Kuhamasisha afya, ustawi na usawa miongoni mwa wanafunzi.": "Promoting health, wellbeing and equality among students.", "Kuonyesha vipaji na kuenzi utamaduni wetu.": "Showcasing talent and celebrating our culture.", "Kujenga afya, ushirikiano na mshikamano kupitia michezo.": "Building health, teamwork and solidarity through sport.", "[Maelezo ya kina yatawekwa na uongozi.]": "[Detailed information will be added by the leadership.]", "Nyaraka rasmi za SJICHASSO zitapatikana hapa mara zitakapochapishwa.": "Official SJICHASSO documents will be available here once published.", "Mwongozo mkuu wa uendeshaji wa SJICHASSO.": "The main guiding document for how SJICHASSO operates.", "Maadili na mwenendo unaotarajiwa kwa viongozi na wanachama.": "Expected ethics and conduct for leaders and members.", "Ratiba ya shughuli na matukio ya mwaka.": "Schedule of the year’s activities and events.", "Habari, matangazo na matukio ya SJICHASSO.": "SJICHASSO news, announcements and events.", "Zote": "All", "Matangazo": "Announcements", "Matukio": "Events", "Jaza fomu hii ili kujiunga na SJICHASSO.": "Fill in this form to join SJICHASSO.", "Kundi lako": "Your group", "Mwanafunzi": "Student", "Kiongozi wa wanafunzi": "Student leader", "Mwalimu / Mhadhiri": "Teacher / Lecturer", "Barua pepe": "Email", "Namba ya simu (si lazima)": "Phone number (optional)", "Tuma Ombi": "Send Request", "Kwa nini ujiunge?": "Why join?", "Imeshindwa kutuma. Jaribu tena.": "Could not send. Please try again.", "Ukurasa haujapatikana": "Page not found", "Ukurasa uliotafuta haupo au umehamishwa.": "The page you looked for does not exist or has moved.", "Rudi Mwanzo": "Back to Home", "Viungo vya Haraka": "Quick Links", "Wasiliana Nasi": "Contact Us", "Pata habari": "Stay informed", "Asante! Utapokea habari zetu.": "Thank you! You will receive our news.", "[barua pepe]": "[email]", "[namba ya simu]": "[phone number]", "[anuani]": "[address]", "“Umoja wetu, nguvu yetu.”": "“Our unity, our strength.”", "© 2026 SJICHASSO. Haki zote zimehifadhiwa.": "© 2026 SJICHASSO. All rights reserved.", "Sauti Moja, Maono Moja": "One Voice, One Vision", "Kauli mbiu ya chuo": "College motto", "Mwelekeo wa chuo": "The college’s direction", "Dira na dhamira ya chuo": "The college’s vision and mission", "Kuwa taasisi bora ya mafunzo ya afya inayozingatia imani, inayozalisha rasilimali watu mahiri kwa ajili ya afya na sayansi shirikishi za afya (allied sciences).": "To be an excellent faith-based health training institution in producing competent human resources for health and allied sciences.", "Kutoa elimu na mafunzo bora ya afya yanayojengwa juu ya umahiri, yanayowawezesha wanafunzi kuwa na maarifa, ujuzi wa vitendo, maadili ya kitaaluma na uwajibikaji wa kimaadili ili kutoa huduma bora za afya kwa jamii.": "To provide quality, competency-based health education and training that equips learners with knowledge, practical skills, professional values and ethical responsibility to deliver quality health services to the community.", "Maadili": "Values", "Maadili ya Msingi": "Core Values", "Maadili ya msingi ya chuo (SJICHAS).": "Core values of the college (SJICHAS).", "Uadilifu": "Integrity", "Uaminifu, mwenendo wa kimaadili utakaojengwa na hofu ya Mungu kwa njia ya sala na maombi na utoaji huduma kwa uwajibikaji.": "Honesty and ethical conduct grounded in the fear of God through prayer, and accountable service delivery.", "Utaalamu": "Professionalism", "Kuheshimu viwango vya kitaaluma, nidhamu na umahiri.": "Respecting academic standards, discipline and competence.", "Kazi ya Pamoja": "Teamwork", "Ushirikiano kati ya nyanja za kitaaluma na huduma za kusaidia.": "Collaboration across academic fields and support services.", "Uwazi": "Transparency", "Uwazi, haki na mawasiliano ya kuwajibika.": "Openness, fairness and responsible communication.", "Fursa Sawa": "Equal Opportunity", "Mazingira ya kujifunzia yanayoheshimu watu wote na kujumuisha kila mtu.": "A learning environment that respects everyone and includes every person.", "Ushirikiano": "Partnership", "Ushirikiano wenye tija na jamii pamoja na taasisi mbalimbali.": "Productive collaboration with the community and various institutions.", "Kuzingatia Wanafunzi na Wateja": "Student and Client Focus", "Utoaji huduma na msaada unaokidhi mahitaji ya wanafunzi na wadau.": "Delivering service and support that meets the needs of students and stakeholders.", "Kubeba jukumu katika maamuzi, vitendo na matokeo.": "Taking responsibility for decisions, actions and outcomes."};
/* ---------- header & footer ---------- */
var PG=[['index.html','Mwanzo'],['kuhusu.html','Kuhusu Sisi'],['uongozi.html','Uongozi'],['shughuli.html','Shughuli'],['mandhari.html','Mandhari'],['habari.html','Habari'],['nyaraka.html','Nyaraka']];
var logo=IM.logo?'<img class="logoimg" src="'+esc(IM.logo)+'" alt="" width="40" height="40">':'<span class="mark"></span>';
var HEADER='<a class="skip" href="#main">Ruka hadi maudhui</a><header><div class="wrap nav"><a class="logo" href="index.html" aria-label="SJICHASSO">'+logo+'<span class="lt"><b>SJICHASSO</b><small>Sauti Moja, Maono Moja</small></span></a><button id="th" class="lb t" aria-label="Theme"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button><button id="lang" class="lb" aria-label="Change language">EN</button><button id="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu">\u2630</button><nav id="menu" aria-label="Menu">'+PG.map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a>'}).join('')+'<a class="btn gold" href="jiunge.html">Jiunge Nasi</a></nav></div></header>';
var ICON={instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>',youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/></svg>',facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>'};
var NM={instagram:'Instagram',x:'X',youtube:'YouTube',facebook:'Facebook'};
var socials='<div class="so">'+Object.keys(ICON).map(function(k){return SO[k]?'<a href="'+esc(SO[k])+'" target="_blank" rel="noopener noreferrer" aria-label="'+NM[k]+'">'+ICON[k]+'</a>':'<span class="off" role="img" aria-label="'+NM[k]+'" title="Link itawekwa">'+ICON[k]+'</span>'}).join('')+'</div>';
var em=C.email?'<a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a>':'<span class="pl">[barua pepe]</span>';
var ph=C.phone?'<a href="tel:'+esc(String(C.phone).replace(/[^\d+]/g,''))+'">'+esc(C.phone)+'</a>':'<span class="pl">[namba ya simu]</span>';
var ad=C.address?'<span>'+esc(C.address)+'</span>':'<span class="pl">[anuani]</span>';
var FOOTER='<footer><div class="wrap"><div class="fg2"><div><div class="lf">'+logo+'<span class="lt"><b>SJICHASSO</b><small>Sauti Moja, Maono Moja</small></span></div><p class="sl">\u201cUmoja wetu, nguvu yetu.\u201d</p><p class="fnf">'+esc(ORG_FULL)+'</p></div><div><b>Viungo vya Haraka</b><p class="ql">'+PG.map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a>'}).join('')+'<a href="jiunge.html">Jiunge Nasi</a></p></div><div><b>Wasiliana Nasi</b><p>'+em+'</p><p>'+ph+'</p><p>'+ad+'</p>'+socials+'</div><div><b>Pata habari</b><form id="nf" novalidate><input type="email" id="ne-in" required maxlength="200" autocomplete="email" aria-label="Email"><button class="btn gold" type="submit">Jiunge</button></form><p id="nk" style="display:none;color:#F2B705">Asante! Utapokea habari zetu.</p><p id="ne" role="alert" style="display:none;color:#FFB4A9"></p></div></div><div class="cp">\u00a9 2026 SJICHASSO. Haki zote zimehifadhiwa.</div></div></footer>';
document.body.insertAdjacentHTML('afterbegin',HEADER);document.body.insertAdjacentHTML('beforeend',FOOTER);
var cur=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('#menu a,.ql a').forEach(function(a){if(a.getAttribute('href')==cur){a.classList.add('cur');a.setAttribute('aria-current','page')}});
/* ---------- menu ---------- */
var m=document.getElementById('menu'),bg=document.getElementById('burger');
function openMenu(o){m.classList.toggle('open',o);bg.setAttribute('aria-expanded',o?'true':'false')}
bg.onclick=function(){openMenu(!m.classList.contains('open'))};
m.addEventListener('click',function(e){if(e.target.tagName=='A')openMenu(false)});
document.addEventListener('keydown',function(e){if(e.key=='Escape')openMenu(false)});
/* ---------- tabs, reveal, counters ---------- */
document.querySelectorAll('.tab').forEach(function(t){t.onclick=function(){
document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false')});
t.setAttribute('aria-selected','true');
document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('on')});
document.getElementById(t.dataset.p).classList.add('on')}});
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll('.r').forEach(function(x){io.observe(x)})}else{document.querySelectorAll('.r').forEach(function(x){x.classList.add('in')})}
document.querySelectorAll('[data-n]').forEach(function(el){var t=+el.dataset.n;if(reduce){el.textContent=t.toLocaleString()+'+';return}var s=0,id=setInterval(function(){s+=Math.ceil(t/40);if(s>=t){s=t;clearInterval(id)}el.textContent=s.toLocaleString()+'+'},30)});
/* ---------- images (set in config.js) ---------- */
var MD={},FK='AIzaSyA6JJ8SIdb3-ZXhv_hyY0oyuYCECLQRHVg',SVGP='<svg viewBox="0 0 100 130" aria-hidden="true"><circle cx="50" cy="48" r="20"/><path d="M12 130c0-30 18-46 38-46s38 16 38 46z"/></svg>';
/* link -> direct image link (Dropbox, Cloudinary, others) */
function cv(u){try{var x=new URL(String(u).trim());if(x.protocol!=='https:')return '';var h=x.hostname.replace(/^www\./,'');
if(h==='dropbox.com'||/\.dropbox\.com$/.test(h)||h==='dl.dropboxusercontent.com'){x.searchParams.delete('dl');x.searchParams.set('raw','1');return x.href}
if(h==='res.cloudinary.com'&&/\/image\/upload\/v\d+\//.test(x.pathname)){x.pathname=x.pathname.replace('/image/upload/','/image/upload/f_auto,q_auto,w_900/')}
return x.href}catch(e){return ''}}
/* YouTube link -> embed link */
function yt(u){try{var x=new URL(String(u).trim()),h=x.hostname.replace(/^www\.|^m\./,''),id='',m;
if(h==='youtu.be')id=x.pathname.slice(1);
else if(h==='youtube.com'){if(x.pathname==='/watch')id=x.searchParams.get('v')||'';else{m=x.pathname.match(/^\/(embed|shorts|live)\/([\w-]{11})/);if(m)id=m[2]}}
id=id.slice(0,11);return /^[\w-]{11}$/.test(id)?'https://www.youtube-nocookie.com/embed/'+id:''}catch(e){return ''}}
function dv(u){try{var x=new URL(String(u).trim());if(x.protocol!=='https:')return null;var h=x.hostname.replace(/^www\./,''),o=x.href,d=x.href,m;
if(h==='dropbox.com'||/\.dropbox\.com$/.test(h)){x.searchParams.set('dl','0');o=x.href;x.searchParams.set('dl','1');d=x.href}
else if(h==='drive.google.com'){m=x.pathname.match(/\/file\/d\/([\w-]+)/);var id=m?m[1]:x.searchParams.get('id');if(id){o='https://drive.google.com/file/d/'+id+'/view';d='https://drive.google.com/uc?export=download&id='+id}}
return {o:o,d:d}}catch(e){return null}}
function docBtns(x){return '<a class="dbtn" href="'+esc(x.o)+'" target="_blank" rel="noopener">'+tx('Fungua','Open')+'</a><a class="dbtn g" href="'+esc(x.d)+'" target="_blank" rel="noopener">'+tx('Pakua','Download')+'</a>'}
function openLB(y,src,c){var o=document.createElement('div');o.className='lb2';o.setAttribute('role','dialog');var x=document.createElement('button');x.className='x';x.type='button';x.textContent='\u00D7';x.setAttribute('aria-label','Funga');var m;
if(y){m=document.createElement('div');m.className='vf';var f=document.createElement('iframe');f.src=y+'?autoplay=1';f.allowFullscreen=true;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';m.appendChild(f)}else{m=new Image();m.src=src;m.alt=c||''}
o.append(x,m);if(c){var p=document.createElement('p');p.textContent=c;o.append(p)}
function k(e){if(e.key==='Escape')cl()}function cl(){o.remove();document.removeEventListener('keydown',k)}
x.onclick=cl;o.onclick=function(e){if(e.target===o)cl()};document.addEventListener('keydown',k);document.body.appendChild(o)}
function slotImg(b,f){var o=b.querySelector('img.mi');if(o)o.remove();if(!f)return;var i=new Image();i.className='mi';i.alt=b.dataset.alt||'';i.decoding='async';if(b.dataset.img==='hero'){i.fetchPriority='high'}else{i.loading='lazy'}i.onerror=function(){i.remove()};i.src=f;b.appendChild(i)}
function setName(e,k){var n=MD[k+'_n'],c=e.closest('.pc'),nm=c&&c.querySelector('.nm');if(n&&nm)nm.textContent=n}
function applyMedia(){
document.querySelectorAll('[data-img]').forEach(function(b){var k=b.dataset.img,f=MD[k]?cv(MD[k]):IM[k];slotImg(b,f);setName(b,k)});
document.querySelectorAll('img[data-k]').forEach(function(im){var k=im.dataset.k,f=MD[k]?cv(MD[k]):'';if(!im.dataset.o)im.dataset.o=im.getAttribute('src');if(f){im.onerror=function(){im.onerror=null;im.src=im.dataset.o};im.src=f}setName(im,k)});
var rp=document.getElementById('reps');
if(rp){rp.querySelectorAll('.pc.x').forEach(function(e){e.remove()});var L=[];try{L=JSON.parse(MD.reps||'[]')}catch(e){}
if(Array.isArray(L))L.slice(0,40).forEach(function(r){if(!r||typeof r!=='object')return;var c=document.createElement('div');c.className='pc x';var lp=document.createElement('div');lp.className='lp';lp.innerHTML=SVGP;var f=r.u?cv(r.u):'';
if(f){var i=new Image();i.alt=String(r.n||'');i.decoding='async';i.loading='lazy';i.onerror=function(){i.remove()};i.src=f;lp.appendChild(i)}
var b=document.createElement('b');b.className='nm';b.textContent=String(r.n||'');var s=document.createElement('span');s.className='rl';s.innerHTML=tx('Mwakilishi wa Darasa','Class Representative');c.append(lp,b,s);rp.appendChild(c)})}
var vs=document.getElementById('vid');
if(vs){var y=MD.video?yt(MD.video):'',vf=vs.querySelector('.vf');vf.textContent='';
if(y){var fr=document.createElement('iframe');fr.src=y;fr.title='Video';fr.loading='lazy';fr.allowFullscreen=true;fr.allow='encrypted-media; picture-in-picture; fullscreen';fr.referrerPolicy='strict-origin-when-cross-origin';vf.appendChild(fr);vs.style.display=''}else{vs.style.display='none'}}

var GL=[];try{GL=JSON.parse(MD.gallery||'[]')}catch(e){}if(!Array.isArray(GL))GL=[];
document.querySelectorAll('[data-gal]').forEach(function(g){var max=+g.dataset.gal||999,sec=g.closest('section'),home=sec&&sec.id==='galh';g.textContent='';
var its=GL.filter(function(it){return it&&it.u}).slice(0,max);if(home)sec.style.display=its.length?'':'none';
if(!its.length){if(!home)g.innerHTML='<div class="empty">'+tx('Mandhari ya chuo yatawekwa hapa.','Campus photos and videos will appear here.')+'</div>';return}
its.forEach(function(it){var y=yt(it.u),src=y?'https://i.ytimg.com/vi/'+y.split('/').pop()+'/hqdefault.jpg':cv(it.u);if(!src)return;
var b=document.createElement('button');b.type='button';b.className='gi';b.setAttribute('aria-label',it.c||'Mandhari');var im=new Image();im.alt=it.c||'';im.loading='lazy';im.decoding='async';im.src=src;b.appendChild(im);
if(y){var p=document.createElement('span');p.className='pl2';p.textContent='\u25B6';b.appendChild(p)}
if(it.c){var c=document.createElement('span');c.className='cp';c.textContent=it.c;b.appendChild(c)}
b.onclick=function(){openLB(y,src,it.c)};g.appendChild(b)})});
document.querySelectorAll('[data-doc]').forEach(function(c){var k=c.dataset.doc,f=MD['doc_'+k],x=f?dv(f):null;if(!x&&DC[k]){x={o:DC[k],d:DC[k]}}if(!x)return;c.classList.add('ok');var da=c.querySelector('.da');
if(da){da.innerHTML=docBtns(x)}else{c.href=x.o;c.target='_blank';c.rel='noopener';var s=c.querySelector('small');if(s)s.innerHTML=tx('Fungua','Open')}});
var dx=document.getElementById('dx');
if(dx){dx.querySelectorAll('.dc2.x').forEach(function(e){e.remove()});var DL=[];try{DL=JSON.parse(MD.docs||'[]')}catch(e){}
if(Array.isArray(DL))DL.slice(0,30).forEach(function(r){var x=r&&r.u?dv(r.u):null;if(!x||!r.n)return;var c=document.createElement('div');c.className='dc2 x ok';
c.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg><div class="db"><h3></h3></div><div class="da">'+docBtns(x)+'</div>';c.querySelector('h3').textContent=String(r.n);dx.appendChild(c)})}
}
applyMedia();
/* picha na video zilizowekwa na msimamizi (Firestore: site/media) */
if(document.querySelector('[data-img],img[data-k],#reps,#vid,[data-gal],[data-doc]')){fetch('https://firestore.googleapis.com/v1/projects/sjichosso/databases/(default)/documents/site/media?key='+FK,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.fields)return;for(var k in d.fields){var v=d.fields[k];if(v&&typeof v.stringValue==='string')MD[k]=v.stringValue}applyMedia()}).catch(function(){})}
document.querySelectorAll('[data-org-full]').forEach(function(e){e.textContent=ORG_FULL});
/* ---------- leader contacts (config.js) ---------- */
(function(){var LD=SJ.leaders||{};if(SJ.showContacts===false)return;
function tel(s){var d=String(s).replace(/[^\d+]/g,'');if(d.charAt(0)=='0')d='+255'+d.slice(1);return d}
document.querySelectorAll('[data-leader]').forEach(function(e){var d=LD[e.dataset.leader]||{},h='';
if(d.phone)h+='<a href="tel:'+esc(tel(d.phone))+'">'+esc(d.phone)+'</a>';
if(d.email)h+='<a href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a>';e.innerHTML=h})})();
/* ---------- translation ---------- */
var TT=document.querySelector('title');TT.dataset.sw=TT.textContent;
var N=[],W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(W.nextNode()){var nd=W.currentNode,tx0=nd.nodeValue.trim();if(tx0&&nd.parentNode.tagName!='SCRIPT'&&Object.prototype.hasOwnProperty.call(D,tx0))N.push([nd,nd.nodeValue,tx0])}
function S(l){L=l;N.forEach(function(x){x[0].nodeValue=l=='en'?x[1].replace(x[2],D[x[2]]):x[1]});
document.querySelectorAll('[data-sw]').forEach(function(e){e.textContent=l=='en'?e.dataset.en:e.dataset.sw});
document.documentElement.lang=l;document.title=l=='en'?TT.dataset.en:TT.dataset.sw;
bg.setAttribute('aria-label',l=='en'?'Open menu':'Fungua menyu');document.getElementById('th').setAttribute('aria-label',l=='en'?'Toggle theme':'Badilisha mandhari');
document.getElementById('lang').textContent=l=='en'?'SW':'EN';document.getElementById('lang').setAttribute('aria-label',l=='en'?'Badilisha lugha: Kiswahili':'Change language: English');
try{localStorage.setItem('lg',l)}catch(e){}renderNews()}
/* ---------- news (news.json) ---------- */
var NEWS=[],NFLT='all';
function safeUrl(u){return /^(https?:\/\/|[\w\-.\/]+$)/.test(u||'')}
function renderNews(){var box=document.querySelector('[data-news]');if(!box)return;var max=+box.dataset.news||999,en=L=='en';
var items=NEWS.filter(function(n){return NFLT=='all'||n.aina==NFLT}).sort(function(a,b){return (b.tarehe||'')>(a.tarehe||'')?1:-1}).slice(0,max);
if(!items.length){box.innerHTML='<div class="empty">'+tx('Habari na matangazo ya SJICHASSO yatachapishwa hapa.','SJICHASSO news and announcements will be published here.')+'</div>';return}
box.innerHTML=items.map(function(n){var cat={habari:['Habari','News'],tangazo:['Tangazo','Announcement'],tukio:['Tukio','Event']}[n.aina]||['Habari','News'];
var d='';if(n.tarehe){var dt=new Date(n.tarehe+'T00:00:00');if(!isNaN(dt))d=dt.toLocaleDateString(en?'en-GB':'sw-TZ',{day:'numeric',month:'long',year:'numeric'})}
var pic=n.picha?cv(n.picha):'',vid=n.video?yt(n.video):'';
var h='<article class="nc">'+(pic?'<img class="ni" src="'+esc(pic)+'" alt="" loading="lazy" decoding="async" onerror="this.remove()">':'')+'<div class="meta"><span class="badge">'+(en?cat[1]:cat[0])+'</span><span class="badge lg">'+(n.lugha=='en'?'EN':'SW')+'</span><span>'+esc(d)+'</span></div><h3>'+esc(n.kichwa||'')+'</h3>'+(n.muhtasari?'<p class="nb">'+esc(n.muhtasari)+'</p>':'');
if(vid&&max>6)h+='<div class="vf"><iframe src="'+esc(vid)+'" title="Video" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
else if(vid)h+='<div class="meta">\u25B6 Video</div>';
if(max<=6)h+='<a class="more" href="habari.html">'+tx('Soma zaidi','Read more')+' \u2192</a>';
return h+'</article>'}).join('')}
if(document.querySelector('[data-news]')){fetch('https://firestore.googleapis.com/v1/projects/sjichosso/databases/(default)/documents/news?pageSize=100&orderBy=tarehe%20desc&key='+FK,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){NEWS=((d&&d.documents)||[]).map(function(x){var o={};for(var k in (x.fields||{})){var v=x.fields[k];if(v&&typeof v.stringValue==='string')o[k]=v.stringValue}return o});renderNews()}).catch(function(){renderNews()})}
document.getElementById('lang').onclick=function(){S(L=='en'?'sw':'en')};S(L);
document.querySelectorAll('.chip').forEach(function(c){c.onclick=function(){document.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-selected','false')});c.setAttribute('aria-selected','true');document.querySelectorAll('.mc').forEach(function(m){m.style.display=(c.dataset.f=='all'||m.dataset.c==c.dataset.f)?'':'none'})}});
document.querySelectorAll('.fc').forEach(function(c){c.onclick=function(){document.querySelectorAll('.fc').forEach(function(x){x.setAttribute('aria-selected','false')});c.setAttribute('aria-selected','true');NFLT=c.dataset.f;renderNews()}});
/* ---------- theme ---------- */
var R=document.documentElement;try{var tt=localStorage.getItem('th');if(tt)R.dataset.theme=tt}catch(e){}
document.getElementById('th').onclick=function(){var d=R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme: dark)').matches;R.dataset.theme=d?'light':'dark';try{localStorage.setItem('th',R.dataset.theme)}catch(e){}};
/* ---------- Firebase ---------- */
var FB={apiKey:'AIzaSyA6JJ8SIdb3-ZXhv_hyY0oyuYCECLQRHVg',authDomain:'sjichosso.firebaseapp.com',projectId:'sjichosso',storageBucket:'sjichosso.firebasestorage.app',messagingSenderId:'849406364609',appId:'1:849406364609:web:16fb63a57207fbe0e8fd40'},fsP=null;
function fs(){if(!fsP)fsP=Promise.all([import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js')]).then(function(m){return{db:m[1].getFirestore(m[0].initializeApp(FB)),f:m[1]}});return fsP}
function save(col,data){return fs().then(function(x){return x.f.addDoc(x.f.collection(x.db,col),Object.assign({at:x.f.serverTimestamp()},data))})}
/* ---------- forms ---------- */
var EM=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function setErr(id,msg){var e=document.getElementById(id+'-e');if(e)e.textContent=msg||'';var i=document.getElementById(id);if(i)i.setAttribute('aria-invalid',msg?'true':'false')}
function tooSoon(key){var n=Date.now(),l=0;try{l=+localStorage.getItem(key)||0}catch(e){}return n-l<30000}
function stamp(key){try{localStorage.setItem(key,String(Date.now()))}catch(e){}}
var F=document.getElementById('f');
if(F)F.addEventListener('submit',function(e){e.preventDefault();
var g=function(i){return document.getElementById(i).value.trim()},o=document.getElementById('ok'),oe=document.getElementById('oe'),b=F.querySelector('button[type=submit]');
var nm=g('n'),mail=g('e'),tel=g('p'),good=true;
function bad(id,sw,en){setErr(id,L=='en'?en:sw);good=false}
['n','e','p'].forEach(function(i){setErr(i,'')});o.style.display='none';oe.style.display='none';
if(nm.length<2||!/[A-Za-z\u00C0-\u024F]/.test(nm))bad('n','Andika jina kamili (angalau herufi 2).','Enter your full name (at least 2 letters).');
if(!EM.test(mail)||mail.length>200)bad('e','Andika barua pepe sahihi.','Enter a valid email address.');
if(tel&&!/^[+()\d\s-]{7,20}$/.test(tel))bad('p','Namba ya simu si sahihi.','Phone number is not valid.');
if(!good){var f1=F.querySelector('[aria-invalid="true"]');if(f1)f1.focus();return}
function okMsg(){o.innerHTML=tx('Asante '+nm+'! Ombi lako limepokelewa.','Thank you '+nm+'! Your request has been received.');o.style.display='block';F.reset()}
if(document.getElementById('hp').value){okMsg();return}
if(tooSoon('lsub')){oe.innerHTML=tx('Subiri sekunde chache, kisha jaribu tena.','Please wait a few seconds, then try again.');oe.style.display='block';return}
b.disabled=true;b.setAttribute('aria-busy','true');
var data={name:nm,college:ORG_COLLEGE,group:document.getElementById('k').value,email:mail};if(tel)data.phone=tel;
save('registrations',data).then(function(){stamp('lsub');okMsg()}).catch(function(){oe.innerHTML=tx('Imeshindwa kutuma. Jaribu tena.','Could not send. Please try again.');oe.style.display='block'}).then(function(){b.disabled=false;b.removeAttribute('aria-busy')})});
var NF=document.getElementById('nf');
NF.addEventListener('submit',function(e){e.preventDefault();var k=document.getElementById('nk'),ne=document.getElementById('ne'),v=document.getElementById('ne-in').value.trim();k.style.display='none';ne.style.display='none';
if(!EM.test(v)){ne.innerHTML=tx('Andika barua pepe sahihi.','Enter a valid email address.');ne.style.display='block';return}
if(tooSoon('lnews')){ne.innerHTML=tx('Subiri sekunde chache, kisha jaribu tena.','Please wait a few seconds, then try again.');ne.style.display='block';return}
save('subscribers',{email:v}).then(function(){stamp('lnews');k.style.display='block';NF.reset()}).catch(function(){ne.innerHTML=tx('Imeshindwa. Jaribu tena.','Failed. Please try again.');ne.style.display='block'})});
})();
