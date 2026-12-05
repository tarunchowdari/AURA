const $ = id => document.getElementById(id);
let active, pending, conversation = 0;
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
  const tests={parts:/part|buy|order|compatib|which (?:cell|battery)/i,tools:/tool|screwdriver/i,steps:/step|how do i|procedure/i,verification:/test|verify|worked/i,score:/score|rating|difficult|easy/i};
  return Object.keys(tests).filter(key=>tests[key].test(q));
}
const families = ['Mobiles','Tablets','Laptops','Desktops','Accessories'];
const familyTerms = [/\b(?:mobiles?|phones?|smartphones?)\b/i,/\btablets?\b/i,/\b(?:laptops?|notebooks?)\b/i,/\b(?:desktops?|pcs?)\b/i,/\baccessor(?:y|ies)\b/i];
function retrieve(q) {
  if (/sw[oe]ll|puff(?:ed|y)|smok|spark|burning|leaking|on fire|electric shock/i.test(q)) {
    active=pending=null;
    return {text:'Stop the repair and keep clear of the device. Avoid charging, opening or handling it. If there is smoke or fire, move away and contact local emergency services. For a damaged device, contact the manufacturer for service.'};
  }
  const matches=guides.filter(g=>g.model.test(q));
  if(matches.length===1) {
    const g=matches[0];
    active=null; pending=g;
    if(!g.symptom.test(q)) return {text:'My guide for '+g.device+' covers '+g.job.toLowerCase()+'. Is that the repair you want?'};
    active=g; pending=null;
    return {g,keys:Object.keys(headings)};
  }
  if(!matches.length) {
    const family = families[familyTerms.findIndex(term=>term.test(q))];
    if(family) {
      active=pending=null;
      return {text:'Which model and job match your '+family.toLowerCase()+' question?', choices:guides.filter(g=>g.category===family)};
    }
  }
  if(!matches.length && pending && (/^(yes|yeah|correct|please)[.! ]*$/i.test(q)||pending.symptom.test(q) && q.split(/\s+/).length<=3)) {
    active=pending;pending=null;return {g:active,keys:Object.keys(headings)};
  }
  const keys=sections(q);
  if(active && keys.length && /^(?:(?:what|which|how|do|can|is|where|show|tell|the|i|me|my|a|an|to|it|this|that|its|need|are|any|required|for|and|does|work|take|buy|should|of|use|you|check|your|repair|repairability|replacement|parts?|tools?|steps?|score|rating|difficult|easy|verify|test|worked|order|compatible|battery|cell|procedure|screwdriver)[\s?!.,]*)+$/i.test(q)) return {g:active,keys};
  active=pending=null;
  return {text:'I need a matching model and repair before suggesting a part. Choose a device family from the guide library, or tell me your model and the symptom.'};
}
async function ask(q) {
  q=q.trim(); if(!q)return;
  const turn=++conversation;
  document.body.classList.add('chatting');$('reset').hidden=false;
  message(q,true);$('question').value='';
  const {g,keys,text,choices}=retrieve(q);
  const reply=message(text);
  for(const option of choices || []) {
    element('button',option.device+' · '+option.job,reply).onclick=()=>ask(option.query);
  }
  if(g) {
    element('h3',g.device+' · '+g.job,reply);
    const evidence=blocks(g);
    for(const key of [...new Set(keys.includes('steps')?['preparation',...keys,'verification']:keys)]) {
      element('strong',headings[key],reply);
      if(key==='steps'){const ol=element('ol','',reply);g.steps.forEach(step=>element('li',step,ol));}
      else element('p',evidence[key],reply);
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
function renderCards(){
  $('cards').replaceChildren();
  guides.forEach((g,i)=>{
  if(g.category!==$('family').value)return;
  const button=element('button','',$('cards'));button.className='card';
  if(i<3){const canvas=element('canvas','',button);canvas.width=canvas.height=128;canvas.setAttribute('aria-hidden','true');draw(canvas,i);}
  const label=element('span','',button);element('strong',g.device,label);element('div',g.job,label);
  button.onclick=()=>ask(g.query);
  });
}
for(const family of families) {
  const count=guides.filter(g=>g.category===family).length;
  element('option',family+' ('+count+')',$('family')).value=family;
}
$('guide-count').textContent=guides.length+' guides';
$('family').value='Mobiles';
$('family').onchange=renderCards;
renderCards();
$('ask').onsubmit=e=>{e.preventDefault();ask($('question').value);};
$('reset').onclick=()=>{conversation++;active=pending=null;$('log').replaceChildren();document.body.classList.remove('chatting');$('reset').hidden=true;$('question').value='';$('question').focus();};
