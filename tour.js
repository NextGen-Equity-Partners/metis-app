const views = {
  'terminal-session': ['Dictate a command, review the text and run it in the shell.', 'Live terminal displaying keyboard tests and a dictation control.'],
  'git-diff': ['Inspect the file and the exact lines changed on this branch.', 'The Git diff displays file changes in the project worktree.'],
  workspace: ['One chat, its branch and its linked tasks.', 'The Quick find chat in the Orbit Notes example project, with linked tasks, Git branch and account usage.'],
  recap: ['Goal, progress and next step at a glance.', 'The Recap panel beside Quick find shows the task, progress and next step.'],
  map: ['See how project sessions connect.', 'The project map shows the lead, builder, keyboard reviewer and forked sessions in Orbit Notes.']
};
const choices = document.querySelector('.view-choices');
choices.addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  const key = button.dataset.view;
  const [caption, description] = views[key];
  for (const item of choices.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
  const file = 'assets/' + key + '.png';
  const screen = document.getElementById('screen');
  screen.src = file;
  screen.alt = description;
  const full = document.getElementById('full-size');
  full.href = file;
  full.setAttribute('aria-label', 'Open full-size ' + button.textContent.toLowerCase() + ' screenshot');
  document.getElementById('caption').textContent = caption;
});

const modes = {
  chat: ['Understand the project','Ask a question with read-only native tools. The conversation keeps its history when you switch to making changes.'],
  work: ['Get a task done','Use configured tools and your selected project skill to research, draft or organize work in the project.'],
  code: ['Build on a branch','For a Git project, TMM prepares a dedicated worktree. Inspect the diff, ask for a review and opt in to background pushes.']
};
document.querySelector('.mode-choices').addEventListener('click', e=>{
  const selected=e.target.closest('button[data-mode]');if(!selected)return;
  const key=selected.dataset.mode;
  for(const b of selected.parentElement.children)b.setAttribute('aria-pressed',String(b===selected));
  document.querySelector('#mode-name').textContent=modes[key][0];document.querySelector('#mode-body').textContent=modes[key][1];
  const image=document.querySelector('#mode-img');image.src='assets/mode-'+key+'.png';image.alt='TMM composer with '+selected.textContent+' selected';
});
const motion=document.querySelector('#motion');
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
function setPause(paused){document.querySelector('.rail-track').classList.toggle('paused',paused);motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Play motion':'Pause motion';}
setPause(systemMotion.matches);
motion.addEventListener('click',()=>setPause(motion.getAttribute('aria-pressed')!=='true'));
systemMotion.addEventListener('change', e=>setPause(e.matches));

const phoneViews = {
  native: ['iphone-native', 'Native iPhone app showing the cloud task library', 'iPhone app · cloud task library'],
  workspace: ['mobile-chat', 'Responsive TMM chat with project navigation and mode controls', 'TMM workspace · responsive chat view']
};
document.querySelector('.phone-choices').addEventListener('click', event => {
  const button = event.target.closest('button[data-phone]');
  if (!button) return;
  const [file, alt, caption] = phoneViews[button.dataset.phone];
  for (const choice of button.parentElement.children) choice.setAttribute('aria-pressed', String(choice === button));
  const image = document.getElementById('phone-image');
  image.src = 'assets/' + file + '.png';
  image.alt = alt;
  document.getElementById('phone-caption').textContent = caption;
});
