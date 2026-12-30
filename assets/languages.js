(()=>{
const NAMES={en:'English',es:'Español',fr:'Français',pt:'Português',zh:'中文',ar:'العربية',hi:'हिन्दी',de:'Deutsch',it:'Italiano',ja:'日本語',ko:'한국어',ru:'Русский',vi:'Tiếng Việt',tl:'Tagalog',pl:'Polski',nl:'Nederlands',tr:'Türkçe',sw:'Kiswahili',yo:'Yorùbá',ha:'Hausa',ig:'Igbo',bn:'বাংলা',ur:'اردو',fa:'فارسی',he:'עברית',ht:'Kreyòl ayisyen'};
/* built-in: main menu, headlines and buttons */
const KEYS=['Home','Features ▾','About us ▾','Loans','Contact','Log in','Open an account','Open an account →','Your goals. Our priority.','See how it works ▶','Why Roventra','Money that keeps up with your life','How it works','Cards','Invest','Crypto','Pay bills','Multi-currency','Transfers','Every transfer has a purpose','Send from the US, in their currency','Live in 3 simple steps','Borrow smart. Repay easy.','Buy and sell shares from $1','Send crypto in. Send crypto out.','Pay every bill in seconds','Your money, locked down','Learn more about Roventra Fin','Questions? Answered.','Bank without limits.','Privacy & terms','Send message','Apply in the app','currencies to convert','steps to get started','to start investing','in-app support','Simplify your wallet. Cards in your pocket and your browser.','Personal ▾','Business ▾','Loans ▾','Company ▾'];
const B={
es:['Inicio','Funciones ▾','Nosotros ▾','Préstamos','Contacto','Iniciar sesión','Abrir una cuenta','Abrir una cuenta →','Tus metas. Nuestra prioridad.','Mira cómo funciona ▶','Por qué Roventra','Dinero que sigue tu ritmo','Cómo funciona','Tarjetas','Invertir','Cripto','Pagar facturas','Multidivisa','Transferencias','Cada transferencia tiene un propósito','Envía desde EE. UU. en su moneda','Empieza en 3 simples pasos','Pide con cabeza. Paga fácil.','Compra y vende acciones desde $1','Recibe y envía cripto.','Paga cualquier factura en segundos','Tu dinero, bien protegido','Conoce más sobre Roventra Fin','¿Preguntas? Resueltas.','Banca sin límites.','Privacidad y términos','Enviar mensaje','Solicítalo en la app','divisas para convertir','pasos para empezar','para empezar a invertir','soporte en la app','Simplifica tu cartera. Tarjetas en tu bolsillo y en tu navegador.','Personas ▾','Empresas ▾','Préstamos ▾','Empresa ▾'],
fr:['Accueil','Fonctions ▾','À propos ▾','Prêts','Contact','Se connecter','Ouvrir un compte','Ouvrir un compte →','Vos objectifs. Notre priorité.','Voir comment ça marche ▶','Pourquoi Roventra','Un argent qui suit votre vie','Comment ça marche','Cartes','Investir','Crypto','Payer des factures','Multidevise','Virements','Chaque virement a un but','Envoyez depuis les États-Unis dans leur devise','Lancez-vous en 3 étapes','Empruntez malin. Remboursez facilement.','Achetez et vendez des actions dès 1 $','Recevez et envoyez des cryptos.','Payez chaque facture en quelques secondes','Votre argent, bien protégé','En savoir plus sur Roventra Fin','Des questions ? Des réponses.','La banque sans limites.','Confidentialité et conditions','Envoyer','Faire la demande dans l’app','devises à convertir','étapes pour démarrer','pour commencer à investir','aide dans l’app','Simplifiez votre portefeuille. Vos cartes en poche et dans votre navigateur.','Particuliers ▾','Entreprises ▾','Prêts ▾','Société ▾'],
pt:['Início','Recursos ▾','Sobre nós ▾','Empréstimos','Contato','Entrar','Abrir conta','Abrir conta →','Suas metas. Nossa prioridade.','Veja como funciona ▶','Por que Roventra','Dinheiro que acompanha a sua vida','Como funciona','Cartões','Investir','Cripto','Pagar contas','Multimoeda','Transferências','Toda transferência tem um propósito','Envie dos EUA na moeda deles','Comece em 3 passos simples','Empreste com inteligência. Pague com facilidade.','Compre e venda ações a partir de US$ 1','Receba e envie cripto.','Pague qualquer conta em segundos','Seu dinheiro, bem protegido','Saiba mais sobre a Roventra Fin','Perguntas? Respondidas.','Banco sem limites.','Privacidade e termos','Enviar mensagem','Peça no app','moedas para converter','passos para começar','para começar a investir','suporte no app','Simplifique sua carteira. Cartões no bolso e no navegador.','Pessoal ▾','Empresas ▾','Empréstimos ▾','A empresa ▾'],
zh:['首页','功能 ▾','关于我们 ▾','贷款','联系我们','登录','开设账户','开设账户 →','您的目标，我们的首要任务。','了解使用方法 ▶','为什么选择 Roventra','跟得上您生活节奏的资金管理','使用方法','银行卡','投资','加密货币','缴费','多币种','转账','每笔转账都有意义','从美国汇款，以对方货币到账','简单三步即可开始','明智借款，轻松还款。','1 美元起买卖股票','轻松收发加密货币。','数秒缴清各类账单','您的资金，严密保护','进一步了解 Roventra Fin','有疑问？这里解答。','银行服务，无限可能。','隐私与条款','发送消息','在应用中申请','种可兑换货币','步即可开始','即可开始投资','应用内支持','精简钱包。银行卡随身带，浏览器里也能用。','个人 ▾','企业 ▾','贷款 ▾','公司 ▾'],
ar:['الرئيسية','المزايا ▾','من نحن ▾','القروض','اتصل بنا','تسجيل الدخول','افتح حسابًا','افتح حسابًا ←','أهدافك أولويتنا.','شاهد كيف يعمل ◀','لماذا روفنترا','مال يواكب حياتك','كيف يعمل','البطاقات','الاستثمار','العملات الرقمية','دفع الفواتير','عملات متعددة','التحويلات','لكل تحويل غاية','أرسل من الولايات المتحدة بعملتهم','ابدأ في 3 خطوات بسيطة','اقترض بذكاء وسدّد بسهولة.','اشترِ وبِع الأسهم ابتداءً من 1$','أرسل واستقبل العملات الرقمية.','ادفع أي فاتورة في ثوانٍ','أموالك في أمان','اعرف المزيد عن Roventra Fin','أسئلة؟ إليك الإجابات.','مصرف بلا حدود.','الخصوصية والشروط','إرسال الرسالة','قدّم الطلب في التطبيق','عملة للتحويل','خطوات للبدء','لبدء الاستثمار','دعم داخل التطبيق','بسّط محفظتك. بطاقاتك في جيبك وفي متصفحك.','الأفراد ▾','الأعمال ▾','القروض ▾','الشركة ▾'],
hi:['होम','सुविधाएँ ▾','हमारे बारे में ▾','लोन','संपर्क','लॉग इन','खाता खोलें','खाता खोलें →','आपके लक्ष्य, हमारी प्राथमिकता।','देखें यह कैसे काम करता है ▶','Roventra क्यों','आपकी ज़िंदगी के साथ चलता पैसा','यह कैसे काम करता है','कार्ड','निवेश','क्रिप्टो','बिल भरें','बहु-मुद्रा','ट्रांसफ़र','हर ट्रांसफ़र का एक मकसद है','अमेरिका से उनकी मुद्रा में भेजें','3 आसान चरणों में शुरू करें','समझदारी से उधार लें, आसानी से चुकाएँ।','$1 से शेयर खरीदें और बेचें','क्रिप्टो भेजें और पाएँ।','हर बिल सेकंडों में भरें','आपका पैसा पूरी तरह सुरक्षित','Roventra Fin के बारे में और जानें','सवाल? जवाब यहाँ हैं।','बैंकिंग, बिना सीमाओं के।','गोपनीयता और शर्तें','संदेश भेजें','ऐप में आवेदन करें','मुद्राएँ बदलने के लिए','चरणों में शुरुआत','से निवेश शुरू','ऐप में सहायता','अपना वॉलेट आसान बनाएँ। कार्ड जेब में और ब्राउज़र में।','व्यक्तिगत ▾','बिज़नेस ▾','लोन ▾','कंपनी ▾']};
/* headline pieces: six hero words, then three lines */
const H={es:['Controla','tu','gasto','y tus','finanzas','fácil','Tus finanzas','en una','sola app'],fr:['Gérez','votre','budget','et vos','finances','sans effort','Vos finances','dans une','seule appli'],pt:['Controle','seu','orçamento','e suas','finanças','fácil','Suas finanças','em um','só app'],zh:['轻松','掌控','您的','预算','与','财务','您的全部','财务','尽在一个应用'],ar:['تحكّم','في','ميزانيتك','وأموالك','بكل','سهولة','كل أموالك','في','تطبيق واحد'],hi:['अपना','बजट','और','पैसा','आसानी से','संभालें','आपका पूरा','पैसा','एक ऐप में']};
/* text that scripts add later */
const LATER=['Welcome back','Sign in with Face ID or fingerprint in the app.','Preview the unlock animation','Checking…','Unlocked. This is a design preview.','Which account suits you?','Personal','Business','Student','Close','Please tick the box so we can reply.','Please complete the highlighted field.','Your details check out. This is a design preview, so nothing was sent.','No match yet. Try a country name or code.','❄ Freeze','☀ Unfreeze',...$$('#purpose [data-t]').map(b=>b.dataset.t),'Electricity: add your utility and account number, then pay once or set autopay.','Cable TV: add your provider and account number.','Internet: add your provider and set a monthly reminder.','Mobile: pick your carrier and enter the number.','Water: enter your customer number and amount.','Tuition: enter the student ID and term, then save the receipt.','The first cryptocurrency, with a capped supply.','Powers apps and contracts on Ethereum.','A stablecoin designed to track the US dollar.','A dollar-tracking stablecoin issued by Circle.','Built for fast, low-fee transactions.'];
const SKIP='script,style,svg,canvas,.gl,.gw,.logo,#mq,#lang,#from,#to,#fst,[translate=no],.pan,.scr .bal';
const orig=new WeakMap();let dict={},cur='en',job=0;
const get=(k)=>{try{return JSON.parse(localStorage.getItem('rf-tr-'+k))}catch(_){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch(_){}};
function nodes(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),out=[];let n;while(n=w.nextNode()){const p=n.parentElement;if(p&&!p.closest(SKIP)&&/\p{L}/u.test(orig.get(n)??n.nodeValue))out.push(n)}return out}
const norm=s=>s.replace(/\s+/g,' ').trim();
function paint(root){nodes(root).forEach(n=>{if(!orig.has(n))orig.set(n,n.nodeValue);const o=orig.get(n),t=dict[norm(o)];const v=t?o.match(/^\s*/)[0]+t+o.match(/\s*$/)[0]:o;if(n.nodeValue!==v)n.nodeValue=v});
(root.querySelectorAll?$$('[placeholder]',root):[]).forEach(e=>{e.dataset.ph??=e.placeholder;e.placeholder=dict[e.dataset.ph]||e.dataset.ph})}
new MutationObserver(ms=>{if(cur!=='en')ms.forEach(m=>m.addedNodes.forEach(n=>paint(n.nodeType===3?n.parentNode:n)))}).observe(document.body,{childList:true,subtree:true});

/* glass headlines in any script */
const slots=[...$$('#stage .gw'),...$$('#oneH .gw')],english=slots.map(s=>s.innerHTML);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const measure=document.createElement('canvas').getContext('2d');
function glass(word,rtl){measure.font='900 1000px system-ui,sans-serif';const w=Math.ceil(measure.measureText(word).width)+80,vb=`0 0 ${w} 1300`;
const t=`<text x="${w/2}" y="940" text-anchor="middle" direction="${rtl?'rtl':'ltr'}" textLength="${w-80}" lengthAdjust="spacingAndGlyphs">${esc(word)}</text>`;
const u='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="none" font-family="system-ui,sans-serif" font-weight="900" font-size="1000">${t}</svg>`).replace(/'/g,'%27');
return `<span class="gl" style="width:${w/1000}em;height:1.3em"><i style="-webkit-mask-image:url('${u}');mask-image:url('${u}')"></i><svg viewBox="${vb}" preserveAspectRatio="none">${t.replace('<text','<text class="edge"')}${t.replace('<text','<text class="rim"')}</svg></span>`}
function headlines(parts,rtl){const st=$('#stage'),one=$('#oneH');st.style.removeProperty('--fs');one.style.removeProperty('font-size');
slots.forEach((s,i)=>s.innerHTML=parts?glass(String(parts[i]??''),rtl):english[i]);
$('h1.stage').setAttribute('aria-label',parts?parts.slice(0,6).join(' '):'Control your budget and finance easily');one.setAttribute('aria-label',parts?parts.slice(6).join(' '):'Keeping your finance in one app');
if(parts){const fit=(el,sel,set)=>{const W=el.clientWidth;if(!W)return;let need=0;$$(sel,el).forEach(r=>{const g=$$('.gw',r);const half=Math.max(...g.map(x=>x.offsetWidth));need=Math.max(need,g.length>1?half*2+parseFloat(getComputedStyle(r).columnGap||0):half)});if(need>W)set(W/need*.97)};
fit(st,'.r',k=>st.style.setProperty('--fs',parseFloat(getComputedStyle(st).fontSize)*k+'px'));fit(one,'.r',k=>one.style.fontSize=parseFloat(getComputedStyle(one).fontSize)*k+'px')}
[st,one].forEach(e=>e.dispatchEvent(new Event('relabel')))}

/* language switching */
const rtlLangs=['ar','he','fa','ur'];
const bar=$('#tbar'),msg=$('#tmsg'),go_=$('#tgo');
const say=(t,label,fn)=>{bar.hidden=!t;msg.textContent=t||'';go_.hidden=!label;go_.textContent=label||'';go_.onclick=fn||null};
$('#tx').onclick=()=>say();
const base=code=>B[code]?Object.fromEntries(KEYS.map((k,i)=>[k,B[code][i]])):{};
const nameOf=c=>NAMES[c]||(()=>{try{return new Intl.DisplayNames([c],{type:'language'}).of(c)}catch(_){return c}})();
let sample=null;const ready=window.claude?.use?window.claude.use('sample').then(s=>sample=s).catch(()=>{}):Promise.resolve();
async function setLang(code,asked){const mine=++job;cur=code;const saved=get(code);dict={...base(code),...(saved?.d||{})};
document.documentElement.lang=code;document.documentElement.dir=rtlLangs.includes(code)?'rtl':'ltr';
if(![...$('#lang').options].some(o=>o.value===code))$('#lang').add(new Option(nameOf(code),code));$('#lang').value=code;
headlines(code==='en'?null:saved?.h||H[code]||null,rtlLangs.includes(code));paint(document.body);say();
if(code==='en'||saved?.full)return;
await ready;if(mine!==job)return;
if(!sample){say(B[code]?`${nameOf(code)}: menus and headlines are translated. Full translation isn't available in this view.`:`${nameOf(code)} translation isn't available in this view.`);return}
if(asked)translate(code,mine);else say(`🌐 ${nameOf(code)}`,'Translate all · Claude',()=>translate(code,mine))}
async function translate(code,mine){
const all=[...new Set([...nodes(document.body).map(n=>norm(orig.get(n)??n.nodeValue)),...$$('[placeholder]').map(e=>e.dataset.ph||e.placeholder),...LATER])].filter(Boolean);
const todo=all.filter(k=>!dict[k]);let heads=get(code)?.h||H[code];
try{for(let i=0,step=110;i<todo.length;i+=step){say(`🌐 ${nameOf(code)} … ${Math.round(i/todo.length*100)}%`);
const chunk=todo.slice(i,i+step),first=i===0&&!heads;
const res=await sample.json(`Translate the text of a US digital banking website from English into the language with code "${code}" (${nameOf(code)}). Keep brand names (Roventra Fin), numbers, currency amounts, emails, symbols such as ▾ → ✓ and emoji unchanged. Reply with only a JSON object: {"t":[the translations, same order and same count as the input]${first?',"h":[nine short headline pieces: six that split "Control Your Budget And Finance Easily" naturally into three rows of two, then three lines that together say "Keeping your finance in one app"]':''}}.\nInput:\n${JSON.stringify(chunk)}`);
if(mine!==job)return;
if(!Array.isArray(res.t)||res.t.length!==chunk.length)throw{code:'invalid_json'};
chunk.forEach((k,j)=>dict[k]=String(res.t[j]));
if(first&&Array.isArray(res.h)&&res.h.length===9){heads=res.h.map(String);headlines(heads,rtlLangs.includes(code))}
paint(document.body)}
put('rf-tr-'+code,{d:dict,h:heads,full:true});say()}
catch(e){if(mine!==job)return;const why=e?.code;
if(why==='not_granted'||why==='sampling_disabled'){say('Full translation is off for this view.');return}
say(why==='rate_limited'?'Translation limit reached. Try again later.':'Translation stopped before it finished.','Retry',()=>translate(code,mine))}}

/* menu */
const sel=$('#lang');sel.innerHTML=Object.entries(NAMES).map(([c,n])=>`<option value="${c}">${innerWidth>420?'🌐 ':''}${n}</option>`).join('');
sel.onchange=()=>{put('rf-lang',sel.value);setLang(sel.value,true)};
let chosen;try{chosen=localStorage.getItem('rf-lang')}catch(_){}
let found=(navigator.languages?.[0]||navigator.language||'en').split('-')[0];if(found==='fil')found='tl';
(document.fonts?.ready||Promise.resolve()).then(()=>setLang(chosen||found,false));
})();
