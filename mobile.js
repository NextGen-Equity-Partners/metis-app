const key = 'tmm.cloud-tasks.v1';
const services = [
  {host:'claude.ai',pattern:/^\/code\/(session_|cse_)[a-zA-Z0-9_-]{4,150}\/?$/,name:'Claude Code'},
  {host:'chatgpt.com',pattern:/^\/codex\/tasks\/task_[a-zA-Z0-9_-]{4,150}\/?$/,name:'Codex Cloud'}
];
function parse(value) {
  try {
    const u = new URL(value);
    const service = services.find(s=>s.host===u.hostname && s.pattern.test(u.pathname));
    if (!service || u.protocol!=='https:' || u.username || u.password || u.port) return null;
    return {url:u.origin+u.pathname.replace(/\/$/,''),provider:service.name};
  } catch { return null; }
}
let tasks = [];
try { const value=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(value)) tasks=value.filter(t=>typeof t?.title==='string' && parse(t.url)).slice(0,200); } catch {}
const result=document.querySelector('#result');
function persist(next) {
  try { localStorage.setItem(key,JSON.stringify(next));tasks=next;draw();return true; }
  catch { result.textContent='This browser could not save the task. Check site storage permissions.';return false; }
}
function draw() {
  const list=document.querySelector('#tasks');list.replaceChildren();
  document.querySelector('#empty').hidden=tasks.length>0;
  for(const task of tasks){
    const canonical=parse(task.url);if(!canonical)continue;
    const item=document.createElement('li'), open=document.createElement('a'), label=document.createElement('small'), remove=document.createElement('button');
    open.href=canonical.url;open.rel='noreferrer';open.textContent=task.title;label.textContent=canonical.provider;open.append(label);
    remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+task.title);
    remove.onclick=()=>{if(persist(tasks.filter(t=>t.url!==task.url)))result.textContent='Link removed.';};item.append(open,remove);list.append(item);
  }
}
document.querySelector('#add-task').onsubmit=e=>{
  e.preventDefault();const form=e.currentTarget;const task=parse(form.elements.url.value.trim());
  if(!task){result.textContent='Use a Claude Code session link or a ChatGPT Codex task link.';return;}
  const title=form.elements.title.value.trim()||task.url.split('/').pop();
  if(persist([{url:task.url,title},...tasks.filter(t=>t.url!==task.url)].slice(0,200))){form.reset();result.textContent='Saved. Open the task below to continue.';}
};
draw();

document.querySelector('#add-task button[type="submit"]').disabled = false;
