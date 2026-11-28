const views = {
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
