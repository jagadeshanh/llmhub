'use strict';

// The v1 extension did not write storage. Keep all unrelated keys untouched.
const KEY = 'llmhub.v2';
const CATEGORIES = ['Frontier AI', 'AI coding tools', 'Voice', 'Video', 'More AI tools'];
const BUILTINS = [
  {id:'chatgpt',name:'ChatGPT',category:'OpenAI',categories:['Frontier AI','AI coding tools','Voice'],url:'https://chatgpt.com/'},
  {id:'claude',name:'Claude',category:'Anthropic',categories:['Frontier AI','AI coding tools'],url:'https://claude.ai/new'},
  {id:'gemini',name:'Gemini',category:'Google',categories:['Frontier AI','Voice','Video'],url:'https://gemini.google.com/app'},
  {id:'mistral',name:'Mistral',category:'Mistral AI',categories:['Frontier AI'],url:'https://chat.mistral.ai/'},
  {id:'meta',name:'Meta AI',category:'Meta',categories:['Frontier AI'],url:'https://www.meta.ai/'},
  {id:'copilot',name:'Copilot',category:'Microsoft',categories:['Frontier AI'],url:'https://copilot.microsoft.com/'},
  {id:'cursor',name:'Cursor',category:'AI editor · Website',categories:['AI coding tools'],url:'https://cursor.com/'},
  {id:'codex',name:'Codex',category:'OpenAI · Coding agent',categories:['AI coding tools'],url:'https://chatgpt.com/codex'},
  {id:'claude-code',name:'Claude Code',category:'Anthropic · Coding agent',categories:['AI coding tools'],url:'https://claude.ai/code'},
  {id:'antigravity',name:'Google Antigravity',category:'AI editor · Website',categories:['AI coding tools'],url:'https://antigravity.google/'},
  {id:'github-copilot',name:'GitHub Copilot',category:'GitHub · Coding assistant',categories:['AI coding tools'],url:'https://github.com/features/copilot'},
  {id:'elevenlabs',name:'ElevenLabs',category:'Voice generation',categories:['Voice'],url:'https://elevenlabs.io/'},
  {id:'runway',name:'Runway',category:'Video generation',categories:['Video'],url:'https://app.runwayml.com/'},
  {id:'perplexity',name:'Perplexity',category:'AI search',categories:['More AI tools'],url:'https://www.perplexity.ai/'},
  {id:'reka',name:'Reka',category:'AI tools',categories:['More AI tools'],url:'https://app.reka.ai/'}
];
const STARTERS = [
  {id:'starter-error',title:'Explain an error',body:'Explain this error in plain language, identify likely causes, and suggest steps to fix it:\n\n[Paste the error and relevant context here]',tags:['debugging']},
  {id:'starter-review',title:'Review a change',body:'Review the following change for correctness, security, edge cases, and maintainability. Explain your findings and suggest improvements:\n\n[Paste the change here]',tags:['coding','review']},
  {id:'starter-tests',title:'Generate test cases',body:'Generate test cases for the following behavior. Include normal cases, boundary conditions, and failure cases:\n\n[Describe the behavior here]',tags:['testing']}
];
const $ = id => document.getElementById(id);
let state, selected = 0, copyPrompt = null;
const uid = () => crypto.randomUUID();
const defaults = () => ({version:2,theme:'system',pins:['chatgpt','claude','gemini'],customTools:[],prompts:structuredClone(STARTERS)});
function read() { const raw = localStorage.getItem(KEY); if (raw === null) return defaults(); const data = JSON.parse(raw); if (!data || data.version !== 2 || !Array.isArray(data.pins) || !Array.isArray(data.customTools) || !Array.isArray(data.prompts)) throw Error('Saved data has an unsupported format.'); return data; }
async function change(fn) {
  try {
    await navigator.locks.request('llmhub.v2', () => { const next = read(); fn(next); localStorage.setItem(KEY, JSON.stringify(next)); state = next; });
    render(); return true;
  } catch (error) { $('status').textContent = 'Could not save your changes. ' + error.message; return false; }
}
function element(tag, className, text) { const e = document.createElement(tag); if (className) e.className = className; if (text !== undefined) e.textContent = text; return e; }
function button(text, label, fn, className='icon-button') { const b=element('button',className,text); b.type='button'; b.setAttribute('aria-label',label); b.title=label; b.addEventListener('click',fn); return b; }
function tools() { return [...BUILTINS,...state.customTools]; }
function sortedTools() { const all=tools(); return [...state.pins.map(id=>all.find(t=>t.id===id)).filter(Boolean),...all.filter(t=>!state.pins.includes(t.id))]; }
function searchable(tool) { return `${tool.name} ${tool.category} ${(tool.categories||[]).join(' ')}`; }
function matches(item, query) { return query.split(/\s+/).filter(Boolean).every(word=>item.toLowerCase().includes(word)); }
function link(tool) { const a=element('a','',tool.name); a.href=tool.url; a.target='_blank'; a.rel='noopener noreferrer'; a.setAttribute('aria-label',`Open ${tool.name} in a new tab`); return a; }
function toolCard(tool, pinnedView=false, index=-1) {
  const card=element('article','card tool-card'); const logo=element('div','tool-logo',tool.name.slice(0,1).toUpperCase()); logo.setAttribute('aria-hidden','true');
  const info=element('div','tool-info'); info.append(link(tool),element('small','',tool.category)); const actions=element('div','actions');
  const isPinned=state.pins.includes(tool.id);
  actions.append(button(isPinned?'★':'☆',`${isPinned?'Unpin':'Pin'} ${tool.name}`,()=>change(s=>{s.pins=isPinned?s.pins.filter(id=>id!==tool.id):[...s.pins,tool.id];})));
  if(pinnedView) { const pos=state.pins.indexOf(tool.id); if(pos>0) actions.append(button('←',`Move ${tool.name} earlier`,()=>change(s=>{const i=s.pins.indexOf(tool.id);if(i>0)[s.pins[i-1],s.pins[i]]=[s.pins[i],s.pins[i-1]];}))); if(pos<state.pins.length-1) actions.append(button('→',`Move ${tool.name} later`,()=>change(s=>{const i=s.pins.indexOf(tool.id);if(i>=0&&i<s.pins.length-1)[s.pins[i+1],s.pins[i]]=[s.pins[i],s.pins[i+1]];}))); }
  if(state.customTools.some(t=>t.id===tool.id)) { actions.append(button('✎',`Edit ${tool.name}`,()=>openTool(tool))); actions.append(button('×',`Remove ${tool.name}`,()=>{if(confirm(`Remove ${tool.name}?`)) change(s=>{s.customTools=s.customTools.filter(t=>t.id!==tool.id);s.pins=s.pins.filter(id=>id!==tool.id);});})); }
  if(index===selected && !pinnedView) card.classList.add('selected'); card.append(logo,info,actions); return card;
}
function promptCard(prompt) {
  const card=element('article','card prompt-card'); card.append(element('h3','',prompt.title),element('div','prompt-body',prompt.body));
  const tags=element('div','tags'); (prompt.tags||[]).forEach(t=>tags.append(element('span','tag',t))); card.append(tags);
  const actions=element('div','prompt-actions');
  actions.append(button('Copy',`Copy ${prompt.title}`,async()=>{try{await navigator.clipboard.writeText(prompt.body);$('status').textContent=`Copied “${prompt.title}”.`;}catch{openCopy(prompt,true);}},'button secondary'));
  actions.append(button('Copy & open ↗',`Copy ${prompt.title} and open a tool`,()=>openCopy(prompt),'button primary'));
  actions.append(button('Edit',`Edit ${prompt.title}`,()=>openPrompt(prompt),'text-button'));
  actions.append(button('Delete',`Delete ${prompt.title}`,()=>{if(confirm(`Delete “${prompt.title}”?`)) change(s=>{s.prompts=s.prompts.filter(p=>p.id!==prompt.id);});},'text-button')); card.append(actions); return card;
}
function render() {
  const query=$('search').value.trim().toLowerCase(); const all=sortedTools(); const found=all.filter(t=>matches(searchable(t),query)); const prompts=state.prompts.filter(p=>matches(`${p.title} ${p.body} ${(p.tags||[]).join(' ')}`,query));
  selected=Math.min(selected,Math.max(0,found.length-1)); $('pinned').replaceChildren(); const pinned=state.pins.map(id=>all.find(t=>t.id===id)).filter(Boolean).filter(t=>matches(searchable(t),query)); pinned.forEach(t=>$('pinned').append(toolCard(t,true))); if(!pinned.length)$('pinned').append(element('p','empty',query?'No pinned tools match.':'Pin a tool to keep it here.'));
  $('tools').replaceChildren();
  const customCategories=[...new Set(found.filter(t=>!t.categories).map(t=>t.category))].filter(c=>!CATEGORIES.includes(c));
  for(const category of [...CATEGORIES,...customCategories]) { const group=found.filter(t=>t.categories?t.categories.includes(category):t.category===category); if(!group.length)continue; const section=element('section','tool-group'); section.append(element('h3','group-heading',category)); const grid=element('div','tool-grid'); group.forEach(t=>grid.append(toolCard(t,false,found.indexOf(t)))); section.append(grid); $('tools').append(section); }
  if(!found.length)$('tools').append(element('p','empty','No tools found. Try another search or add your own.')); $('tool-count').textContent=`(${found.length})`;
  $('prompts').replaceChildren(); prompts.forEach(p=>$('prompts').append(promptCard(p))); if(!prompts.length)$('prompts').append(element('p','empty',query?'No prompts match your search.':'Create a prompt to get started.')); $('prompt-count').textContent=`(${prompts.length})`;
  const light=state.theme==='light'||(state.theme==='system'&&matchMedia('(prefers-color-scheme: light)').matches); document.body.classList.toggle('light',light); $('theme').setAttribute('aria-label',`Switch to ${light?'dark':'light'} theme`);
}
function openTool(tool={}) { const f=$('tool-form'); f.reset(); f.elements.id.value=tool.id||''; f.elements.name.value=tool.name||''; f.elements.category.value=tool.category||''; f.elements.url.value=tool.url||''; f.querySelector('.form-error').textContent=''; $('tool-dialog').showModal(); }
function openPrompt(prompt={}) { const f=$('prompt-form'); f.reset(); f.elements.id.value=prompt.id||''; f.elements.title.value=prompt.title||''; f.elements.body.value=prompt.body||''; f.elements.tags.value=(prompt.tags||[]).join(', '); f.querySelector('.form-error').textContent=''; $('prompt-dialog').showModal(); }
function openCopy(prompt,failed=false) { copyPrompt=prompt; const select=$('copy-tool'); select.replaceChildren(); sortedTools().forEach(t=>{const o=element('option','',t.name);o.value=t.id;select.append(o);}); $('copy-body').value=prompt.body; $('copy-error').textContent=failed?'Copy failed. Select and copy the prompt manually.':''; $('copy-dialog').showModal(); if(failed){$('copy-body').focus();$('copy-body').select();} }
$('tool-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget;try{const u=new URL(f.elements.url.value);if(u.protocol!=='https:'||u.username||u.password)throw Error();const item={id:f.elements.id.value||`custom-${uid()}`,name:f.elements.name.value.trim(),category:f.elements.category.value.trim(),url:u.href};if(!item.name||!item.category)throw Error();if(await change(s=>{const i=s.customTools.findIndex(t=>t.id===item.id);if(i<0)s.customTools.push(item);else s.customTools[i]=item;}))$('tool-dialog').close();}catch{f.querySelector('.form-error').textContent='Enter a name, category, and valid HTTPS URL without credentials.';}});
$('prompt-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.currentTarget;const item={id:f.elements.id.value||uid(),title:f.elements.title.value.trim(),body:f.elements.body.value,tags:f.elements.tags.value.split(',').map(t=>t.trim()).filter(Boolean)};if(!item.title||!item.body.trim()){f.querySelector('.form-error').textContent='Enter a title and prompt.';return;}if(await change(s=>{const i=s.prompts.findIndex(p=>p.id===item.id);if(i<0)s.prompts.push(item);else s.prompts[i]=item;}))$('prompt-dialog').close();});
$('copy-open').addEventListener('click',async()=>{const tool=tools().find(t=>t.id===$('copy-tool').value);if(!tool)return;try{await navigator.clipboard.writeText(copyPrompt.body);const a=link(tool);a.click();$('copy-dialog').close();$('status').textContent=`Copied “${copyPrompt.title}”. Paste it into ${tool.name}.`;}catch{$('copy-error').textContent='Copy failed. Select and copy the prompt manually, then open your tool.';$('copy-body').focus();$('copy-body').select();}});
$('search').addEventListener('input',()=>{selected=0;render();});
$('search').addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing)return;const found=sortedTools().filter(t=>matches(searchable(t),$('search').value.trim().toLowerCase()));if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!found.length)return;e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+found.length)%found.length;render();}else if(e.key==='Enter'&&found.length){e.preventDefault();link(found[selected]).click();}else if(e.key==='Escape'){if($('search').value){e.preventDefault();$('search').value='';selected=0;render();}else $('search').blur();}});
$('theme').addEventListener('click',()=>change(s=>{s.theme=document.body.classList.contains('light')?'dark':'light';})); $('add-tool').addEventListener('click',()=>openTool()); $('add-prompt').addEventListener('click',()=>openPrompt()); document.querySelectorAll('.close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
window.addEventListener('storage',e=>{if(e.key===KEY){try{state=read();render();}catch(error){$('status').textContent='Could not read saved data: '+error.message;}}}); matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(state)render();});
(async()=>{if(await change(()=>{}))$('search').focus();})();
