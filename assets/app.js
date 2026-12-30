/* Roventra Fin demo app: sign-up, log in and user dashboard.
   DEMO ONLY. Accounts and balances live in this browser. Before real customers,
   replace the functions in "store" and "auth" with calls to your own secure server. */
(()=>{
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- storage ---------- */
const mem={};
const store={
 get(k){try{const v=localStorage.getItem(k);if(v!=null)return JSON.parse(v)}catch(_){}return mem[k]??null},
 set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}},
 del(k){delete mem[k];try{localStorage.removeItem(k)}catch(_){}}
};
const users=()=>store.get('rf-users')||{};
/* ---------- Supabase (used when assets/config.js is filled in) ---------- */
const CFG=window.ROVENTRA_CONFIG||{},wantCloud=!!(CFG.supabaseUrl&&CFG.supabaseKey);
const firstHash=new URLSearchParams(location.hash.slice(1)); /* read email-link results before Supabase clears them */
const sb=wantCloud&&window.supabase?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey):null;
const siteUrl=location.origin+location.pathname;
let cloud=null,ready=!sb,recovering=firstHash.get('type')==='recovery',linkError=firstHash.get('error_description');
const me=()=>wantCloud?cloud:users()[store.get('rf-session')]||null;
let queue=Promise.resolve();
function save(u){
 if(!sb){const all=users();all[u.email]=u;store.set('rf-users',all);return}
 const {uid,name,type,currency,email,...data}=u,copy=JSON.parse(JSON.stringify(data));
 queue=queue.then(async()=>{
  const a=await sb.from('demo_accounts').upsert({user_id:uid,data:copy,updated_at:new Date().toISOString()});
  const b=await sb.from('profiles').update({full_name:name,account_type:type}).eq('id',uid);
  if(a.error||b.error)toast('Could not save. Check your connection.')}).catch(()=>toast('Could not save. Check your connection.'))}
async function load(user){
 const p=await sb.from('profiles').select().eq('id',user.id).single();
 const d=await sb.from('demo_accounts').select('data').eq('user_id',user.id).maybeSingle();
 if(p.error||d.error)throw p.error||d.error;
 const base={uid:user.id,email:user.email,name:p.data.full_name||user.email,type:p.data.account_type,currency:p.data.currency};
 if(d.data)cloud={...d.data.data,...base};
 else{cloud={...newUser(base.name,base.email,base.type,base.currency),...base};save(cloud)}}

/* ---------- passwords: salted and hashed, never stored as text ---------- */
async function hash(pw,salt){
 if(window.crypto&&crypto.subtle){const enc=new TextEncoder(),key=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('')}
 let h=2166136261;for(const c of salt+pw)h=Math.imul(h^c.charCodeAt(0),16777619);return 'weak'+(h>>>0).toString(16)
}
const newSalt=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);

/* ---------- money (all amounts are whole cents) ---------- */
const usd=c=>(c<0?'−':'')+'$'+(Math.abs(c)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const cents=v=>{const n=Math.round(parseFloat(v)*100);return n>0&&n<=1e11?n:0};
const STOCK={AAPL:223.02,MSFT:28.80,AMZN:128.82,GOOG:560.19,IBM:125.55};          /* sample prices */
const COIN={BTC:95000,ETH:3400,USDT:1,BNB:690,SOL:190};                           /* sample prices */
const last4=()=>String(1000+Math.floor(Math.random()*9000));
const tx=(u,title,amount,note)=>{u.tx.unshift({id:'RF'+Date.now().toString(36).toUpperCase(),title,amount,note:note||'',at:new Date().toISOString()});u.balance+=amount};
function newUser(name,email,type,currency){
 const u={name,email,type,currency,balance:0,savings:0,loan:0,tx:[],stocks:{},coins:{},cards:[{n:last4(),kind:'Virtual',limit:200000,frozen:false}]};
 tx(u,'Demo starting funds',1245075,'Not real money');return u}

/* ---------- ui helpers ---------- */
let toastT;
function toast(m){let t=app.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');app.appendChild(t)}t.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),3200)}
const themeBtn=()=>`<button type="button" class="round" data-a="theme" aria-label="Light or dark mode">${document.documentElement.dataset.theme==='dark'?'☀️':'🌙'}</button>`;
const field=(label,name,type='text',extra='')=>`<label>${label}<input name="${name}" type="${type}" ${extra} required></label>`;
const pick=(label,name,list,sel)=>`<label>${label}<select name="${name}">${list.map(o=>`<option${o===sel?' selected':''}>${o}</option>`).join('')}</select></label>`;
const money=(label='Amount (USD)')=>field(label,'amount','number','min="0.01" step="0.01" inputmode="decimal"');
const form=(id,body,btn)=>`<form data-f="${id}">${body}<button class="btn primary">${btn}</button></form>`;
const panel=(title,body)=>`<section class="panel glass"><h2>${title}</h2>${body}</section>`;
const row=(a,b,c,cls='')=>`<div class="row"><span>${a}${b?`<small>${b}</small>`:''}</span><b class="${cls}">${c}</b></div>`;
const txRows=list=>list.length?list.map(t=>row(esc(t.title),`${new Date(t.at).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})} · ${t.id}${t.note?' · '+esc(t.note):''}`,(t.amount>0?'+':'')+usd(t.amount),t.amount>0?'pos':'')).join(''):'<p class="mut">Nothing yet.</p>';

/* ---------- log in and sign up ---------- */
function simpleView(title,body){
 app.innerHTML=`<div class="shell"><div class="abar glass"><a href="#home">ROVENTRA FIN</a><div>${themeBtn()}<button type="button" class="btn ghost sm" data-go="home">Home</button></div></div>
 <div class="authbox glass"><h1>${title}</h1>${body}<p class="err" role="alert"></p><p><button type="button" class="link" data-go="login">Back to log in</button></p></div></div>`}
function authView(mode){
 const type=store.get('rf-type')||'Current';
 app.innerHTML=`<div class="shell"><div class="abar glass"><a href="#home">ROVENTRA FIN</a><div>${themeBtn()}<button type="button" class="btn ghost sm" data-go="home">Home</button></div></div>
 <div class="authbox glass">${mode==='login'?`<h1>Welcome back</h1>${form('login',field('Email','email','email','autocomplete="username"')+field('Password','password','password','autocomplete="current-password"'),'Log in')}
 <p class="err" role="alert"></p><p>New here? <button type="button" class="link" data-go="register">Open an account</button></p>
 <p>${wantCloud?'<button type="button" class="link" data-go="forgot">Forgot password?</button> · <button type="button" class="link" data-a="resend">Resend verification email</button>':'<button type="button" class="link" data-a="tester">Create a test user for me</button>'}</p>`
 :`<h1>Open an account</h1>${form('register',field('Full name','name','text','autocomplete="name"')+field('Email','email','email','autocomplete="username"')+field('Password (8 characters or more)','password','password','minlength="8" autocomplete="new-password"')+field('Confirm password','confirm','password','autocomplete="new-password"')+pick('Account type','type',['Savings','Current','Business','Student','Premium','Multi-currency'],type)+pick('Currency','currency',['USD','EUR','GBP','CAD','JPY','AUD'],'USD'),'Create account')}
 <p class="err" role="alert"></p><p>Have an account? <button type="button" class="link" data-go="login">Log in</button></p>`}</div>
 <p class="note" style="margin-top:14px">${wantCloud?'Test version with pretend money.':'Test version: accounts stay in this browser only. Don\'t use a real password.'}</p></div>`;
 if(linkError){app.querySelector('.err').textContent=linkError;linkError=null}}

/* ---------- dashboard pages ---------- */
const TABS={overview:'Overview',send:'Send & receive',cards:'Cards',bills:'Bills',savings:'Savings',loans:'Loans',invest:'Invest',crypto:'Crypto',exchange:'Exchange',history:'Statements',profile:'Profile'};
const PAGES={
overview:u=>`<div class="bal"><span>Available balance · ${esc(u.type)} account</span><b>${usd(u.balance)}</b><div class="acts4">${[['send','Send'],['send','Receive'],['bills','Billing'],['cards','Card']].map(([p,l])=>`<button type="button" data-go="app-${p}">${l}</button>`).join('')}</div></div>
 <div class="cols">${panel('Net worth',(()=>{const s=held(u.stocks,STOCK),c=held(u.coins,COIN);return row('Cash','',usd(u.balance))+row('Savings','',usd(u.savings))+row('Stocks','',usd(s))+row('Crypto','',usd(c))+row('Loan owed','',usd(-u.loan))+row('<strong>Total</strong>','',usd(u.balance+u.savings+s+c-u.loan))})())}
 ${panel('Recent activity',txRows(u.tx.slice(0,5)))}</div>`,
send:u=>`<div class="cols">${panel('Send money',form('send',pick('Type','kind',['Bank transfer','Roventra user','International','Wire']) +field('Recipient name or email','to')+pick('Purpose','purpose',['Family support','Rent','Goods and services','Salary','School fees','Gift'])+money(),'Send'))}
 ${panel('Receive money',`<p class="mut">Share your demo details.</p>${row('Account name','',esc(u.name))}${row('Account email','',esc(u.email))}<p class="mut" style="margin-top:10px">Test an incoming payment:</p>`+form('receive',field('From','from','text','value="Test sender"')+money(),'Simulate payment'))}</div>`,
cards:u=>`<div class="cols">${u.cards.map((c,i)=>`<section class="panel glass"><div class="vc${c.frozen?' frozen':''}"><b>ROVENTRA FIN</b><span style="font-size:1.3rem;letter-spacing:.12em" dir="ltr">•••• •••• •••• ${c.n}</span><span>${esc(u.name)} · ${c.kind}</span></div>
 <p class="mut">Monthly limit ${usd(c.limit)}${c.frozen?' · Frozen':''}</p><div class="chips"><button type="button" class="btn ghost sm" data-a="freeze" data-i="${i}">${c.frozen?'Unfreeze':'Freeze'}</button><button type="button" class="btn ghost sm" data-a="del" data-i="${i}">Remove</button></div>
 ${form('limit',`<input type="hidden" name="i" value="${i}">`+money('New monthly limit (USD)'),'Save limit')}</section>`).join('')}
 ${panel('New card',form('card',pick('Card','kind',['Virtual','Physical']),'Create card'))}</div>`,
bills:u=>`<div class="cols">${panel('Pay a bill',form('bill',pick('Category','cat',['Electricity','Mobile airtime','Mobile data','Internet','TV and streaming','Water','Tuition'])+field('Account or phone number','ref')+money(),'Pay bill'))}${panel('Bills paid',txRows(u.tx.filter(t=>t.title.startsWith('Bill:'))))}</div>`,
savings:u=>`<div class="cols">${panel('Your savings',`<p class="price">${usd(u.savings)}</p>`+form('savein',money(),'Add to savings'))}${panel('Withdraw',form('saveout',money(),'Move to balance'))}</div>`,
loans:u=>`<div class="cols">${panel('Apply for a loan',form('loan',pick('Loan type','kind',['Personal','Business (SME)','Home mortgage','Car','Education','Invoice financing','Asset finance'])+money()+pick('Repay over','months',['6 months','12 months','24 months','36 months']),'Apply')+'<p class="mut">Demo: requests up to $10,000 owed are approved at once. No real credit check.</p>')}
 ${panel('Amount owed',`<p class="price">${usd(u.loan)}</p>`+form('repay',money(),'Repay'))}</div>`,
invest:u=>market(u,'stock','Shares',STOCK,u.stocks),
crypto:u=>market(u,'coin','Crypto',COIN,u.coins),
exchange:u=>panel('Currency converter',form('fx',money('Amount')+pick('From','from',Object.keys(N),u.currency)+pick('To','to',Object.keys(N),'EUR'),'Convert')+'<p class="price" id="fxOut" style="margin-top:14px"></p><p class="mut">Sample rates for testing, not live.</p>'),
history:u=>panel('Statements',`<button type="button" class="btn ghost sm" data-a="copy">Copy as CSV</button>`+txRows(u.tx)),
profile:u=>`<div class="cols">${panel('Your details',form('profile',field('Full name','name','text',`value="${esc(u.name)}"`)+pick('Account type','type',['Savings','Current','Business','Student','Premium','Multi-currency'],u.type),'Save')+row('Email','',esc(u.email)))}
 ${panel('Change password',form('password',field('Current password','old','password','autocomplete="current-password"')+field('New password','next','password','minlength="8" autocomplete="new-password"'),'Change password'))}
 ${panel('Help and account',`<p class="mut">support@roventrafin.com</p><div class="chips"><button type="button" class="btn ghost" data-a="logout">Log out</button>${wantCloud?'':'<button type="button" class="btn ghost" data-a="erase">Delete test account</button>'}</div>`)}</div>`};
const held=(owned,prices)=>Object.entries(owned).reduce((a,[s,q])=>a+Math.round(q*prices[s]*100),0);
function market(u,id,title,prices,owned){const have=Object.entries(owned).filter(([,q])=>q>1e-9);
 return `<div class="cols">${panel('Buy or sell',form(id,pick('Action','side',['Buy','Sell'])+pick(title,'sym',Object.keys(prices))+money(),'Confirm')+'<p class="mut">Sample prices for testing. No real trade happens.</p>')}
 ${panel('You own',have.length?have.map(([s,q])=>row(s,q.toFixed(6)+' units',usd(Math.round(q*prices[s]*100)))).join(''):'<p class="mut">Nothing yet.</p>')}
 ${panel('Prices',Object.entries(prices).map(([s,p])=>row(s,'',usd(p*100))).join(''))}</div>`}
function dashView(u,page){
 app.innerHTML=`<div class="shell"><div class="abar glass"><a href="#home">ROVENTRA FIN</a><div>${themeBtn()}<button type="button" class="btn ghost sm" data-a="logout">Log out</button></div></div>
 <p class="note">Test dashboard with demo money. No real payments are made.</p>
 <h1 style="margin:0 0 12px">Hi, ${esc(u.name.split(' ')[0])} 👋</h1>
 <div class="layout"><nav class="side glass">${Object.entries(TABS).map(([k,v])=>`<button type="button" class="${k===page?'on':''}" data-go="app-${k}">${v}</button>`).join('')}</nav><div class="main">${PAGES[page](u)}</div></div></div>`;
 const on=app.querySelector('.side .on'),side=on.parentElement;if(side.scrollWidth>side.clientWidth)on.scrollIntoView({block:'nearest',inline:'center'})}

/* ---------- router: #login, #register, #app-<page> ---------- */
let was=false;
function route(){
 const h=location.hash.slice(1),auth=h==='login'||h==='register'||h==='forgot'||h==='reset',dash=h.startsWith('app-'),inApp=auth||dash;
 document.body.classList.toggle('in-app',inApp);
 if(!inApp){app.innerHTML='';if(was){was=false;dispatchEvent(new Event('resize'))}return}
 was=true;const d=document.getElementById('dlg');if(d&&d.open)d.close();
 if(wantCloud&&!sb)return simpleView('Cannot connect','<p>The Supabase library did not load. Check your connection and reload.</p>');
 if(!ready)return simpleView('One moment…','');
 const u=me();
 if(h==='forgot'&&sb)return simpleView('Reset your password',form('forgot',field('Email','email','email','autocomplete="username"'),'Email me a reset link'));
 if(h==='reset'&&sb)return simpleView('Choose a new password',form('reset',field('New password (8 characters or more)','next','password','minlength="8" autocomplete="new-password"'),'Save password'));
 if(dash&&!u)return go('login');
 if(auth&&u)return go('app-overview');
 if(auth)authView(h==='register'?'register':'login');else dashView(u,PAGES[h.slice(4)]?h.slice(4):'overview');
 scrollTo({top:0,behavior:'instant'})}
function go(h){if(location.hash.slice(1)===h)route();else location.hash=h}
window.roventraOpen=(kind,type)=>{if(type)store.set('rf-type',type);go(kind==='login'?'login':'register')};
const again=()=>{const y=scrollY;route();scrollTo({top:y,behavior:'instant'})};

/* ---------- clicks ---------- */
app.addEventListener('click',async e=>{
 if(e.target.closest('a[href="#home"]')){e.preventDefault();e.stopPropagation();return go('home')}
 const g=e.target.closest('[data-go]');if(g){e.stopPropagation();return go(g.dataset.go)}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,u=me();
 if(a==='theme'){document.getElementById('theme').click();setTimeout(again,400)}
 if(a==='logout'){if(sb){await queue;await sb.auth.signOut({scope:'local'});cloud=null}else store.del('rf-session');go('login')}
 if(a==='resend'){const f=app.querySelector('form'),email=f.email.value.trim();if(!email)return toast('Type your email first');
  const{error}=await sb.auth.resend({type:'signup',email,options:{emailRedirectTo:siteUrl}});toast(error?error.message:'If that account needs verifying, an email is on its way.')}
 if(a==='tester'){b.disabled=true;const email=`tester${last4()}@example.com`,salt=newSalt(),pw='Test-'+newSalt().slice(0,8);
  const t=newUser('Alex Tester',email,'Current','USD');t.salt=salt;t.hash=await hash(pw,salt);save(t);
  authView('login');const f=app.querySelector('form');f.email.value=email;f.password.type='text';f.password.value=pw;toast('Test user ready. Tap Log in.')}
 if(!u)return;
 if(a==='freeze'){u.cards[b.dataset.i].frozen=!u.cards[b.dataset.i].frozen;save(u);again()}
 if(a==='del'){u.cards.splice(b.dataset.i,1);save(u);again();toast('Card removed')}
 if(a==='erase'){if(b.dataset.sure){const all=users();delete all[u.email];store.set('rf-users',all);store.del('rf-session');return go('register')}b.dataset.sure=1;b.textContent='Tap again to delete'}
 if(a==='copy'){const q=s=>'"'+String(s).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';const csv='Date,Reference,Title,Amount\n'+u.tx.map(t=>[t.at,t.id,q(t.title),(t.amount/100).toFixed(2)].join(',')).join('\n');
  try{await navigator.clipboard.writeText(csv);toast('Statement copied')}catch(_){toast('Copy is blocked in this view')}}
});

/* ---------- forms ---------- */
app.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,id=f.dataset.f,v=Object.fromEntries(new FormData(f)),err=m=>{const el=app.querySelector('.err');if(el)el.textContent=m;else toast(m)};
 if(sb&&id==='login'){const{data,error}=await sb.auth.signInWithPassword({email:v.email.trim(),password:v.password});
  if(error)return err(error.message);try{await load(data.user)}catch(_){return err('Logged in, but your data could not load. Did you run schema.sql?')}return go('app-overview')}
 if(sb&&id==='register'){const name=v.name.trim();
  if(!name)return err('Enter your name.');if(v.password!==v.confirm)return err('The passwords don’t match.');
  const{data,error}=await sb.auth.signUp({email:v.email.trim(),password:v.password,options:{emailRedirectTo:siteUrl,data:{full_name:name,account_type:v.type,currency:v.currency}}});
  if(error)return err(error.message);
  if(data.session){await load(data.user);return go('app-overview')}
  return simpleView('Check your email',`<p>We sent a verification link to <b>${esc(v.email)}</b>. Open it to finish signing up. If you already have an account, just log in.</p>`)}
 if(sb&&id==='forgot'){const{error}=await sb.auth.resetPasswordForEmail(v.email.trim(),{redirectTo:siteUrl});
  return error?err(error.message):simpleView('Check your email','<p>If that email has an account, a reset link is on its way.</p>')}
 if(sb&&id==='reset'){const{error}=await sb.auth.updateUser({password:v.next});if(error)return err(error.message);recovering=false;go('app-overview');return toast('Password saved')}
 if(wantCloud&&!sb)return;
 if(id==='login'){const u=users()[v.email.trim().toLowerCase()];
  if(!u||await hash(v.password,u.salt)!==u.hash)return err('Wrong email or password.');
  store.set('rf-session',u.email);return go('app-overview')}
 if(id==='register'){const email=v.email.trim().toLowerCase(),name=v.name.trim();
  if(!name)return err('Enter your name.');if(v.password.length<8)return err('Use 8 characters or more.');
  if(v.password!==v.confirm)return err('The passwords don’t match.');if(users()[email])return err('That email already has an account. Log in instead.');
  const u=newUser(name,email,v.type,v.currency);u.salt=newSalt();u.hash=await hash(v.password,u.salt);save(u);store.set('rf-session',email);return go('app-overview')}
 const u=me();if(!u)return go('login');
 const amt=cents(v.amount),done=m=>{save(u);again();toast(m)},need=()=>!amt?(toast('Enter a valid amount'),false):true,afford=()=>need()&&(amt<=u.balance||(toast('Not enough balance'),false));
 if(id==='send'){if(!afford())return;tx(u,`${v.kind} to ${v.to}`,-amt,v.purpose);done('Sent '+usd(amt))}
 else if(id==='receive'){if(!need())return;tx(u,`From ${v.from}`,amt);done('Received '+usd(amt))}
 else if(id==='bill'){if(!afford())return;tx(u,`Bill: ${v.cat}`,-amt,v.ref);done(v.cat+' paid')}
 else if(id==='savein'){if(!afford())return;tx(u,'Moved to savings',-amt);u.savings+=amt;done('Saved '+usd(amt))}
 else if(id==='saveout'){if(!need())return;if(amt>u.savings)return toast('Not enough in savings');u.savings-=amt;tx(u,'From savings',amt);done('Moved '+usd(amt))}
 else if(id==='loan'){if(!need())return;if(u.loan+amt>1000000)return toast('Demo limit is $10,000 owed');u.loan+=amt;tx(u,`${v.kind} loan`,amt,v.months);done('Loan added')}
 else if(id==='repay'){if(!afford())return;if(amt>u.loan)return toast('That is more than you owe');u.loan-=amt;tx(u,'Loan repayment',-amt);done('Repaid '+usd(amt))}
 else if(id==='stock'||id==='coin'){if(!need())return;const prices=id==='stock'?STOCK:COIN,own=id==='stock'?u.stocks:u.coins,q=amt/100/prices[v.sym],has=own[v.sym]||0;
  if(v.side==='Buy'){if(!afford())return;own[v.sym]=has+q;tx(u,`Bought ${v.sym}`,-amt)}else{const worth=Math.round(has*prices[v.sym]*100);if(amt>worth)return toast('You don’t own that much');own[v.sym]=amt===worth?0:has-q;tx(u,`Sold ${v.sym}`,amt)}done('Done')}
 else if(id==='card'){if(u.cards.length>=5)return toast('5 cards is the limit');u.cards.push({n:last4(),kind:v.kind,limit:200000,frozen:false});done('Card created')}
 else if(id==='limit'){if(!need())return;u.cards[v.i].limit=amt;done('Limit saved')}
 else if(id==='fx'){if(!need())return;app.querySelector('#fxOut').textContent=(amt/100*N[v.from]/N[v.to]).toLocaleString('en-US',{style:'currency',currency:v.to})}
 else if(id==='profile'){if(!v.name.trim())return toast('Enter your name');u.name=v.name.trim();u.type=v.type;done('Saved')}
 else if(id==='password'&&sb){const check=await sb.auth.signInWithPassword({email:u.email,password:v.old});if(check.error)return toast('Current password is wrong');
  const{error}=await sb.auth.updateUser({password:v.next});if(error)return toast(error.message);f.reset();toast('Password changed')}
 else if(id==='password'){if(await hash(v.old,u.salt)!==u.hash)return toast('Current password is wrong');if(v.next.length<8)return toast('Use 8 characters or more');u.salt=newSalt();u.hash=await hash(v.next,u.salt);done('Password changed')}
});
addEventListener('hashchange',route);addEventListener('popstate',route);
route();
if(sb){
 sb.auth.onAuthStateChange(e=>{if(e==='PASSWORD_RECOVERY'){recovering=true;if(ready)go('reset')}if(e==='SIGNED_OUT'){cloud=null;if(ready)route()}});
 (async()=>{
  try{const{data}=await sb.auth.getSession();if(data.session)await load(data.session.user)}catch(_){linkError='Your data could not load. Did you run schema.sql?'}
  ready=true;
  if(recovering&&cloud)go('reset');else if(firstHash.get('access_token')&&cloud)go('app-overview');else if(linkError)go('login');else route();
 })();
}
})();
