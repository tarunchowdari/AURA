const $ = id => document.getElementById(id);
let active, pending, activeManual, conversation = 0;
function element(tag, text, parent) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
function message(text, user=false) {
  const node = element('article','',$('log'));
  node.className = 'msg' + (user ? ' user' : '');
  element('small',user ? 'YOU' : 'AURA',node);
  if (text) element('p',text,node);
  return node;
}
function blocks(g) {
  return {
    parts:g.part, tools:g.tools, preparation:g.prep, steps:g.steps.join('\n'),
    verification:g.check, score:g.factors.reduce((a,b)=>a+b,0)+'/10 for this job. '+g.reason+' Access, tools, reversibility, part selection and handling: '+g.factors.join(' / ')+' (each out of 2).'
  };
}
const headings={parts:'Replacement parts',tools:'Tools',preparation:'Before you begin',steps:'Repair steps',verification:'Check your work',score:'AURA repairability estimate'};
function sections(q) {
  if (/product links?|shopping links?|where (?:can|do) i (?:buy|order)|^links?[?!. ]*$/i.test(q)) return ['parts','tools'];
  if (/image|illustration|diagram|picture/i.test(q)) return ['steps'];
  const tests={parts:/part|buy|order|compatib|which (?:cell|battery)/i,tools:/tool|screwdriver/i,steps:/step|how do i|procedure/i,verification:/test|verify|worked/i,score:/score|rating|difficult|easy/i};
  return Object.keys(tests).filter(key=>tests[key].test(q));
}
const families = ['Mobiles','Tablets','Laptops','Desktops','Accessories'];
const familyTerms = [/\b(?:mobiles?|phones?|smartphones?)\b/i,/\btablets?\b/i,/\b(?:laptops?|notebooks?)\b/i,/\b(?:desktops?|pcs?)\b/i,/\baccessor(?:y|ies)\b/i];
function retrieve(q) {
  if (/sw[oe]ll|puff(?:ed|y)|smok|spark|burning|leaking|on fire|electric shock/i.test(q)) {
    active=pending=activeManual=null;
    return {text:'Stop the repair and keep clear of the device. Avoid charging, opening or handling it. If there is smoke or fire, move away and contact local emergency services. For a damaged device, contact the manufacturer for service.'};
  }
  const matches=matchingGuides(q);
  const followup=/^(?:(?:show|the|me|a|an|for|parts?|tools?|steps?|links?|product|battery|display|screen|camera|speaker|replacement|repair|manual|and|please|what|about|images?|diagrams?)[ ?.!,]*)+$/i;
  const manual=findManual(q) || (!matches.length && activeManual && followup.test(q) ? activeManual : null);
  activeManual=null;
  const explicitGuide=matches.some(g=>g.query===q);
  if(manual && !explicitGuide && (/manual|replac|broken|crack/i.test(q)||!matches.some(g=>g.symptom.test(q)))){
    active=pending=null;activeManual=manual;return {manual};
  }
  if(!manual && !explicitGuide && /manual|replac|cracked|broken/i.test(q)){
    const family=q.match(/\b(macbook air|macbook pro|mac mini|mac studio|mac pro|ipad air|ipad pro|ipad mini|imac)\b/i);
    if(family){
      const qualifiers=normalizeModel(q).match(/\b(?:m[1-5]|20\d\d|11|13|14|15|16|24)\b/g) || [];
      const candidates=repairManuals.filter(m=>m.device.toLowerCase().startsWith(family[0].toLowerCase()) && qualifiers.every(t=>normalizeModel(m.device).split(' ').includes(t)));
      if(candidates.length){
        active=pending=null;
        return {text:'Choose the exact model shown in About before opening its repair manual.',choices:candidates};
      }
    }
  }
  if(matches.length===1) {
    const g=matches[0];
    active=null; pending=g;
    if(q!==g.query && !g.symptom.test(q)) return {text:'My guide for '+g.device+' covers '+g.job.toLowerCase()+'. Is that the repair you want?'};
    active=g; pending=null;
    return {g,keys:Object.keys(headings)};
  }
  if(matches.length>1){
    active=pending=null;
    return {text:'Which device and procedure do you mean?',choices:matches};
  }
  if(!matches.length) {
    const family = families[familyTerms.findIndex(term=>term.test(q))];
    if(family) {
      active=pending=null;
      return {text:'Which model and job match your '+family.toLowerCase()+' question?', family};
    }
  }
  if(!matches.length && pending && (/^(yes|yeah|correct|please)[.! ]*$/i.test(q)||pending.symptom.test(q) && q.split(/\s+/).length<=3)) {
    active=pending;pending=null;return {g:active,keys:Object.keys(headings)};
  }
  const keys=sections(q);
  if(active && keys.length && /^(?:(?:images?|illustrations?|diagrams?|pictures?|products?|shopping|links?|what|which|how|do|can|is|where|show|tell|the|i|me|my|a|an|to|it|this|that|its|need|are|any|required|for|and|does|work|take|buy|should|of|use|you|check|your|repair|repairability|replacement|parts?|tools?|steps?|score|rating|difficult|easy|verify|test|worked|order|compatible|battery|cell|procedure|screwdriver)[\s?!.,]*)+$/i.test(q)) return {g:active,keys};
  active=pending=null;
  return {text:'I need a matching model and repair before suggesting a part. Choose a device family from the guide library, or tell me your model and the symptom.'};
}
async function ask(q) {
  q=q.trim(); if(!q)return;
  const turn=++conversation;
  document.body.classList.add('chatting');$('reset').hidden=false;
  message(q,true);$('question').value='';
  const {g,keys,text,choices,family,manual}=retrieve(q);
  const reply=message(text);
  if(manual)renderManual(reply,manual,q);
  if(family){
    const browse=element('button','Browse '+family.toLowerCase(),reply);
    browse.onclick=()=>{$('family').value=family;$('search-model').value='';resetBrowser();$('search-model').focus();};
  }
  for(const option of choices || []) {
    element('button',option.device+' · '+option.job,reply).onclick=()=>ask(option.query);
  }
  if(g) {
    element('h3',g.device+' · '+g.job,reply);
    const evidence=blocks(g);
    for(const key of [...new Set(keys.includes('steps')?['preparation',...keys,'verification']:keys)]) {
      element('strong',headings[key],reply);
      if(key==='steps'){
        const list=element('ol','',reply);
        g.steps.forEach((instruction,index)=>{
          const item=element('li',instruction,list);
          const diagram=g.illustration;
          if(diagram?.step!==index+1)return;
          const figure=element('figure','',item);
          const image=element('img','',figure);
          image.src='illustrations/'+diagram.file;
          image.alt=diagram.caption;
          image.width=368;image.height=160;
        });
      } else {
        element('p',evidence[key],reply);
        if(g.products?.[key]){
          const list=element('ul','',reply);
          list.className='products';
          for(const [name,url] of g.products[key]){
            const link=element('a',name,element('li','',list));
            link.href=url;link.target='_blank';link.rel='noopener noreferrer';
          }
        }
      }
    }
    const source=element('a','Source · '+g.source,reply);
    source.href=g.url;source.target='_blank';source.rel='noopener noreferrer';
    const nav=element('div','',reply);
    for(const label of ['Parts and tools','Repair steps','Repairability score']) element('button',label,nav).onclick=()=>ask(label);
    if(location.protocol==='http:' && ['localhost','127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('llm')){
      try {
        const res=await fetch('/explain',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,device:g.device,evidence})});
        if(!res.ok)throw Error();
        const data=await res.json();
        if(turn===conversation){element('strong','Local model summary',reply);element('p',data.summary,reply);}
      } catch {if(turn===conversation)element('p','Local model unavailable. The guide-based answer is shown above.',reply);}
    }
  }
  if(turn===conversation)reply.scrollIntoView({block:'start'});
}
function draw(canvas,index){
  const c=canvas.getContext('2d'); c.scale(2,2);c.strokeStyle='#36593c';c.lineWidth=1.7;
  function oval(x,y,a,b){c.beginPath();c.ellipse(x,y,a,b,-.3,0,Math.PI*2);c.stroke();}
  if(index===0){oval(32,34,22,17);oval(32,31,22,17);oval(32,31,16,12);}
  if(index===1){for(const [x,y] of [[22,26],[44,34]]){oval(x,y,10,8);oval(x-5,y,4,5);c.strokeRect(x+3,y+6,5,14);}}
  if(index===2){c.strokeRect(10,23,44,25);c.strokeRect(17,17,30,6);c.strokeRect(21,33,23,6);}
}
let visibleCount=12;
function resetBrowser(){visibleCount=12;renderCards();}
function renderCards(){
  $('cards').replaceChildren();
  const query=normalizeModel($('search-model').value).replace(/\bscreen\b/g,'display');
  const words=query.split(' ').filter(Boolean);
  const hits=libraryEntries.filter(g=>{
    if($('family').value!=='All' && g.category!==$('family').value)return false;
    const text=normalizeModel([g.device,g.job,...(g.aliases || []),...Object.keys(g.chapters || {})].join(' ')).replace(/\bscreen\b/g,'display');
    return words.every(word=>text.includes(word));
  });
  $('result-count').textContent=hits.length ? 'Showing '+Math.min(visibleCount,hits.length)+' of '+hits.length+' entries' : 'No matching entries. Try a shorter model name or another family.';
  for(const g of hits.slice(0,visibleCount)){
    const button=element('button','',$('cards'));button.className='card';
    const i=originalGuides.indexOf(g);
    if(i>=0 && i<3){
      const canvas=element('canvas','',button);
      canvas.width=canvas.height=128;canvas.setAttribute('aria-hidden','true');draw(canvas,i);
    }
    const label=element('span','',button);
    element('strong',g.device,label);element('div',g.job,label);
    button.onclick=()=>ask(g.query);
  }
  $('more').hidden=hits.length<=visibleCount;
}
element('option','All families',$('family')).value='All';
for(const family of families){
  const count=libraryEntries.filter(g=>g.category===family).length;
  element('option',family+' ('+count+')',$('family')).value=family;
}
$('guide-count').textContent=guides.length+' guide entries · '+repairManuals.length+' manuals';
$('family').value='All';
$('family').onchange=resetBrowser;
$('search-model').oninput=resetBrowser;
$('more').onclick=()=>{visibleCount+=24;renderCards();};
renderCards();
$('ask').onsubmit=e=>{e.preventDefault();ask($('question').value);};
$('reset').onclick=()=>{conversation++;active=pending=activeManual=null;$('log').replaceChildren();document.body.classList.remove('chatting');$('reset').hidden=true;$('question').value='';$('question').focus();};

function renderManual(reply,manual,question){
  element('h3',manual.device+' · Apple repair manual',reply);
  element('p','Open the manufacturer’s illustrated procedure for your component. Review the safety and preparation sections before starting.',reply);
  function link(parent,label,url){
    const a=element('a',label,parent);
    a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  }
  link(reply,'Full manual and safety information',manual.url);
  const resources=element('ul','',reply);
  for(const [name,url] of Object.entries(manual.resources))link(element('li','',resources),name,url);
  element('strong','Component procedures',reply);
  const list=element('ul','',reply);
  const terms=normalizeModel(question.replace(/screen/ig,'display')).split(' ').filter(t=>t.length>2);
  const relevance=name=>terms.filter(t=>name.toLowerCase().includes(t)).length;
  const chapters=Object.entries(manual.chapters).sort(([a],[b])=>relevance(b)-relevance(a));
  for(const [name,url] of chapters)link(element('li','',list),name,url);
}
