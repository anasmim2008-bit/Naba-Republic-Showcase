'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const html=document.documentElement;
let en=html.lang==='en';
const tr=(ar,english)=>en?english:ar;
const icon=(name,css='')=>'<svg aria-hidden="true" class="'+css+'"><use href="#'+name+'"/></svg>';
const nav=$('#nav'), hamburger=$('.hamb');
function setMenu(open){
  nav.classList.toggle('open',open);
  hamburger.setAttribute('aria-expanded',String(open));
  hamburger.innerHTML=icon(open?'close':'menu');
}
hamburger.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!hamburger.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);hamburger.focus()}});
const updateNav=()=>$$('#nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash==='#outcomes'?'#compare':location.hash||'#home')));
window.addEventListener('hashchange',updateNav);
const slides=[
 ['02-university-intro.png',['بداية الولاية','Taking office'],['يستعرض الطالب مهمته في إدارة المياه والطاقة على مدى ثمانية أسابيع.','The briefing introduces eight weeks of decisions on water and energy.']],
 ['04-finance-loan.png',['تمويل الخدمات','Financing services'],['يقارن مجلس المدينة بين تحصيل رسم والحصول على قرض وتأجيل التمويل.','The council considers a fee, a short loan or delaying new funding.']],
 ['06-energy-allocation.png',['توزيع الطاقة','Sharing electricity'],['تتنافس مضخات المياه وأحياء المدينة على الطاقة المتاحة.','Water pumps and residential districts compete for the same supply of electricity.']],
 ['07-water-dependent.png',['حصص المياه','Water allocation'],['تؤثر الطاقة التي خُصصت للمضخات في كمية المياه المتاحة للأحياء.','Power sent to the pumps changes how much water can reach each district.']],
 ['10-negotiation-pact.png',['اتفاق المجلس','Council agreement'],['تضع الفرق شروطًا لتمويل الخدمات وتتفاوض على تعهّد يمكن مراجعته.','Council members negotiate a commitment they can check when funding comes up for review.']]
];
let shown=0;
const dialog=$('#media'),screenEl=$('#screen');
const caption=()=>tr(...slides[shown][1]),note=()=>tr(...slides[shown][2]);
const prevName=()=>tr('الصورة السابقة','Previous image'),nextName=()=>tr('الصورة التالية','Next image');
function renderSlide(n){
  shown=(n+slides.length)%slides.length;
  $('#photo').src=slides[shown][0];
  $('#photo').alt=caption();
  $('#light').setAttribute('aria-label',tr('تكبير الصورة','Enlarge image')+' · '+caption());
  $('#caption').textContent=caption();
  $('#description').textContent=note();
  $('#count').textContent='0'+(shown+1)+' / 05';
  $('figcaption .prev').setAttribute('aria-label',prevName());
  $('figcaption .forward').setAttribute('aria-label',nextName());
  $$('.thumbs button').forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',String(i===shown));
    btn.setAttribute('aria-label',tr(...slides[i][1]));
  });
  if(dialog.open && $('#screen img')) populatePicture();
}
slides.forEach(([path],i)=>{
  const btn=document.createElement('button');
  btn.innerHTML='<img loading="lazy" alt="" width="1280" height="720" style="width:100%;height:auto" src="'+path+'">';
  btn.onclick=()=>renderSlide(i);
  $('.thumbs').appendChild(btn);
});
$('.prev').onclick=()=>renderSlide(shown-1);
$('.forward').onclick=()=>renderSlide(shown+1);
function populatePicture(){
  $('#mediaTitle').textContent=caption()+' · '+$('#count').textContent;
  screenEl.innerHTML='<img src="'+slides[shown][0]+'" alt="'+caption()+'">';
  $('#dialogNote').innerHTML='<span>'+note()+'</span><button class="direction prev" aria-label="'+prevName()+'">'+icon('arrow')+'</button><button class="direction forward" aria-label="'+nextName()+'">'+icon('arrow','next')+'</button>';
  $('#dialogNote .prev').onclick=()=>{renderSlide(shown-1);$('#dialogNote .prev').focus()};
  $('#dialogNote .forward').onclick=()=>{renderSlide(shown+1);$('#dialogNote .forward').focus()};
}
dialog.setAttribute('aria-labelledby','mediaTitle');
$('#light').onclick=()=>{populatePicture();dialog.showModal()};
for(const button of $$('[data-movie]'))button.onclick=()=>{
  $('#mediaTitle').textContent=tr('جولة في مدينة نبع','Naba City tour');
  screenEl.innerHTML='<video src="tour.mp4" controls muted playsinline poster="poster.webp" preload="metadata"></video>';
  $('#dialogNote').textContent=tr('جولة صامتة تتضمن عرض Unity لإصدار 0.1.2 وصور الواجهة لإصدار 0.4.0.','Silent tour with a Unity preview of version 0.1.2 and interface stills from version 0.4.0.');
  dialog.showModal();screenEl.querySelector('video').play().catch(()=>{});
};
$('.dismiss').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.getBoundingClientRect){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{screenEl.replaceChildren();$('#dialogNote').replaceChildren()});
dialog.addEventListener('keydown',e=>{if($('#screen img')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();renderSlide(shown+((e.key==='ArrowRight')===en?1:-1))}});

// A stand-alone public case. None of these choices depend on the research engine.
const partners=[
 {seats:16,name:['كتلة الأحياء','Neighbourhood bloc'],deal:['اتفاق على إيصال الحافلات إلى الأطراف أولًا.','Guarantee service for the outskirts first.'],pref:0},
 {seats:21,name:['كتلة العمل','Labour bloc'],deal:['اتفاق على زيادة الرحلات في ساعات الدوام.','Prioritise extra trips during rush hour.'],pref:1},
 {seats:13,name:['كتلة التوافق','Consensus bloc'],deal:['اتفاق على توزيع الحافلات بين المنطقتين بالتساوي.','Split new buses evenly between both areas.'],pref:2}
];
const routes=[
 {name:['الأطراف أولًا','Outskirts first'],fleet:[9,3],
  trade:['تصل الخدمة إلى قرى جديدة، ويبقى الازدحام في المركز.','Reach new villages while crowding persists in the centre.'],
  question:['لماذا يحصل ركّاب المركز على ثلاث حافلات فقط وهم ينتظرون في طوابير؟','Why do commuters in the centre get only three buses despite the queues?'],
  risk:['فترات الانتظار في المركز','waiting times in the centre']},
 {name:['تعزيز خطوط المركز','More city routes'],fleet:[3,9],
  trade:['تخفّف ازدحام الصباح، وتبقى قرى بلا خط مباشر.','Ease morning queues, leaving some villages without a direct route.'],
  question:['كيف يذهب سكان القرى التي بقيت بلا خط مباشر إلى أعمالهم؟','How will people in villages without a direct service get to work?'],
  risk:['وصول القرى إلى فرص العمل','access to jobs from the villages']},
 {name:['حصتان متساويتان','Equal shares'],fleet:[6,6],
  trade:['تستفيد المنطقتان، لكن احتياجاتهما مختلفة.','Both areas gain buses, though their needs differ.'],
  question:['هل يضمن تساوي عدد الحافلات عدالة الخدمة مع اختلاف عدد الركاب؟','Does an equal number of buses mean equal service when passenger numbers differ?'],
  risk:['الفجوة في عدد الركاب لكل حافلة','the gap in passengers per bus']}
];
const responses=[
 {name:['نشر مؤشرات الخدمة','Publish service figures'],text:['سننشر أوقات الانتظار وأعداد الركّاب لكل خط بعد أسبوعين.','In two weeks we will publish wait times and ridership for every route.'],effect:['يستطيع الجمهور متابعة الأداء. يبقى عليك تحديد متى تتدخل.','The public can track performance. You still need a threshold for intervention.']},
 {name:['تجربة لمدة شهر','Run a one-month trial'],text:['سنعيد توزيع حافلتين إذا تجاوز الانتظار نصف ساعة على أي خط.','We will reassign two buses if a route’s wait exceeds thirty minutes.'],effect:['وضعت شرطًا واضحًا للتدخل. حدّد الخطوط التي يمكنها الاستغناء عن حافلتين.','You set a trigger for action. Identify which routes could spare two buses.']},
 {name:['جلسة استماع للركاب','Hear from riders'],text:['سندعو ممثلين عن القرى والمركز إلى مراجعة الجدول الأسبوع المقبل.','Next week we will invite city and village riders to review timetables.'],effect:['أشركت الركاب. كيف ستمثل من تعذّر عليهم حضور الجلسة؟','You involved riders. How will you represent those who cannot attend?']}
];
const state={step:0,picks:[-1,-1,-1]};
const countSeats=()=>38+(partners[state.picks[0]]?.seats||0);
function chamber(){
  let seats='',n=0;
  [12,16,20,24,28].forEach((size,i)=>{
    for(let j=0;j<size;j++){
      const a=(j+.5)*Math.PI/size,r=61+23*i;
      const fill=n<38?'#efc374':n<countSeats()?'#65cbb2':'#466370';
      seats+='<circle cx="'+(165-Math.cos(a)*r).toFixed(1)+'" cy="'+(166-Math.sin(a)*r).toFixed(1)+'" r="5.65" fill="'+fill+'"/>';
      n++;
    }
  });
  return '<svg class="chamber" viewBox="0 0 330 179" aria-hidden="true">'+seats+'<path fill="none" stroke="#a4c7cc77" d="M127 162a38 38 0 0 1 76 0Z"/><path fill="#d7b97b" d="M144 155h42v3h-42zM150 149h30v4h-30z"/></svg>';
}
function leftPanel(){
  const c=countSeats(),p=partners[state.picks[0]],r=routes[state.picks[1]];
  const labels=[tr('كتلتك','Your bloc'),tr('الشريك','Partner'),tr('بقية المجلس','Others')];
  const counts=[38,c-38,100-c];
  return '<h3>'+tr('مجلس نبع','Naba Assembly')+'</h3>'+chamber()+'<div class="votes"><b>'+c+'</b> / 100</div><small aria-live="polite">'+(p?(c===51?tr('بلغت حدّ الأغلبية بمقعدك الأخير','You hold the minimum majority'):tr('تجاوزت حدّ الأغلبية بـ '+(c-51)+' مقاعد','Majority secured · '+(c-51)+' above the threshold')):tr('تحتاج إلى 13 مقعدًا إضافيًا','13 more seats needed'))+'</small><div class="bench"><div class="key">'+labels.map((l,i)=>'<span><i style="--dot:'+['#efc374','#65cbb2','#708d97'][i]+'"></i>'+l+' '+counts[i]+'</span>').join('')+'</div>'+(r&&state.step>=1?'<div class="fleet">'+distribution(r)+'</div>':'')+'</div>';
}
function distribution(r){const [a,b]=r.fleet;return tr('حافلات الأطراف '+a+' · حافلات المركز '+b,'Outskirts '+a+' · City centre '+b)}
function pledge(){
  return partners[state.picks[0]].pref===state.picks[1]?tr('يدعم شريكك التوزيع لأنه يفي بالاتفاق.','Your partner backs this plan because it honours the deal.'):tr('يطلب شريكك إعادة التفاوض لأن التوزيع يخالف الاتفاق.','Your partner wants to renegotiate because the allocation breaks your agreement.');
}
function brief(){
  const [p,r,q]=[partners[state.picks[0]],routes[state.picks[1]],responses[state.picks[2]]];
  const info=[
    [tr('الائتلاف','Coalition'),tr(...p.name)+' · '+tr(...p.deal)],
    [tr('خطة النقل','Transport plan'),distribution(r)+'. '+pledge()],
    [tr('تعهّدك للصحافة','Your commitment'),tr(...q.text)+' '+tr(...q.effect)],
    [tr('أولوية المتابعة','What to monitor'),tr('راقب ','Monitor ')+tr(...r.risk)+'.']
  ];
  return '<h3>'+tr('موجز قراراتك','Your cabinet brief')+'</h3><div class="report">'+info.map(([title,body])=>'<p><b>'+title+'</b>'+body+'</p>').join('')+'</div>';
}
const sim=$('#sim');
function redraw(focus=false){
  const {step,picks}=state;
  const stages=[tr('الائتلاف','Coalition'),tr('النقل','Transport'),tr('الصحافة','Press'),tr('الموجز','Brief')];
  const progress='<div class="progress">'+stages.map((s,i)=>'<span class="step-label '+(i<=step?'on':'')+'"'+(i===step?' aria-current="step"':'')+'><i>'+(i<step?icon('check'):i+1)+'</i>'+s+'</span>').join('')+'</div>';
  const r=routes[picks[1]],p=partners[picks[0]];
  const title=[tr('مع مَن تشكّل الحكومة؟','Who will govern with you?'),tr('أين تضع 12 حافلة جديدة؟','Where should 12 new buses go?'),tr('ماذا تقول للصحافة؟','How will you answer the press?')][step];
  const body=[tr('لديك 38 مقعدًا وتحتاج إلى 51 لنيل الثقة. لكل شريك شرط في خطة النقل. اختر اتفاقًا.','Your bloc has 38 seats. You need 51 for a majority. Each potential partner has a transport demand. Choose a deal.'),p?tr(...p.name)+' · '+tr(...p.deal):'',r?pledge()+' '+tr(...r.question):''][step];
  const choices=[partners,routes,responses][step];
  const middle=step===3?brief():'<h3>'+title+'</h3><p>'+body+'</p><div class="options">'+choices.map((item,i)=>{
    const detail=step===0?tr(...item.deal):step===1?distribution(item)+' · '+tr(...item.trade):tr(...item.text);
    return '<button class="pick" aria-pressed="'+(picks[step]===i)+'" data-choice="'+i+'"><i class="radio"></i><span><b>'+tr(...item.name)+'</b><small>'+detail+'</small></span>'+(step===0?'<strong dir="ltr">+ '+item.seats+'</strong>':'')+'</button>';
  }).join('')+'</div>';
  const next=step===3?'<button class="primary" id="reset">'+tr('ابدأ مجددًا','Start over')+icon('repeat')+'</button>':'<button id="advance" class="primary" '+(picks[step]<0?'disabled':'')+'>'+[tr('اعقد الائتلاف','Form coalition'),tr('اعتمد التوزيع','Confirm routes'),tr('اعرض الموجز','View brief')][step]+icon('arrow','next')+'</button>';
  sim.innerHTML='<div class="hall">'+leftPanel()+'</div><div class="round">'+progress+middle+'<div class="stage-actions">'+next+(step>0?'<button class="backstep">'+tr('رجوع','Back')+'</button>':'')+'</div></div>';
  const h=$('.round h3');h.tabIndex=-1;
  if(focus){
    h.focus({preventScroll:true});
    const bounds=sim.getBoundingClientRect();
    if(bounds.top<0||bounds.bottom>innerHeight)sim.scrollIntoView({block:'start',behavior:'instant'});
  }
}
sim.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.hasAttribute('data-choice')){
    const id=Number(b.dataset.choice);
    if(state.picks[state.step]!==id)state.picks.fill(-1,state.step+1);
    state.picks[state.step]=id;
    $$('.pick').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===id)));
    $('.hall').innerHTML=leftPanel();$('#advance').disabled=false;return;
  }
  if(b.id==='advance'&&state.picks[state.step]>=0)state.step++;
  else if(b.id==='reset'){state.step=0;state.picks.fill(-1)}
  else if(b.classList.contains('backstep')&&state.step>0)state.step--;
  redraw(true);
});
for(const el of $$('[data-en]'))el.dataset.ar=el.textContent;
for(const el of $$('[data-label]'))el.dataset.arLabel=el.getAttribute('aria-label');
function translate(){
  html.lang=en?'en':'ar';html.dir=en?'ltr':'rtl';
  document.title=tr('جمهورية نبع | محاكاة سياسية','Republic of Naba | Political Simulation');
  $$('[data-en]').forEach(el=>el.textContent=tr(el.dataset.ar,el.dataset.en));
  $$('[data-label]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.arLabel,el.dataset.label)));
  $('#lang').setAttribute('lang',en?'ar':'en');
  document.querySelector('meta[name=description]').content=tr('قارن قرارات أحمد ونضال وسامر وأثرها على الثقة والانتخابات في جمهورية نبع عبر 24 أسبوعًا.','Compare the decisions of Ahmed, Nidal and Samer over 24 weeks in office, from coalition talks to election day in the Republic of Naba.');
  renderSlide(shown);redraw();updateNav();nabaCompare.language(en);
}
$('#lang').onclick=()=>{
  const marker=['#compare','#outcomes','#demo','#gallery','#research','#about'].findLast(sel=>$(sel).getBoundingClientRect().top<=100);
  const before=marker?$(marker).getBoundingClientRect().top:0;
  en=!en;translate();
  if(marker)window.scrollBy({top:$(marker).getBoundingClientRect().top-before,behavior:'instant'});
  const url=new URL(location.href);
  if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
  if(['https:','http:'].includes(location.protocol))history.replaceState(null,'',url);
};
translate();
