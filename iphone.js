const screens = {
  home: ['Start in your project.', 'Start a session, return to a recent chat or tap Details to reach project instructions, files, memory and schedules.'],
  projects: ['Find the project you share.', 'Open a pinned folder to see its chats. New starts a chat without a project. Use Move to project to file it later. A people icon marks projects with named viewers. Viewers can read the active chats you share with them.'],
  chat: ['Continue the same chat.', 'Open a conversation with its messages, model and branch. Tap its title to rename it, or move the chat and its subchats into another project.'],
  'native-chat': ['Open the connected iOS app.', 'This iPhone simulator is connected to an actual TMM runner. Use the project drawer to switch chats or Workspaces to change between your Mac and cloud runner.'],
  terminal: ['Type into a live shell.', 'Open Terminal and run a command on the connected computer. The output here is from a real keyboard test in the sample project.'],
  'project-context': ['Give every chat the project brief.', 'Save instructions and facts once. Native agents receive this context on future turns across the project. Merge projects to bring their chats and context together.'],
  'chat-memory': ['Remember details in this conversation.', 'Keep decisions or preferences with a chat. Saved notes stay with it when you change devices or move the conversation. You control which context is included in API text chat.'],
  integrations: ['See what the runner can use.', 'Inspect skills, connectors and plugins configured for the selected project and account. The phone reads the same configuration as the desktop.'],
  settings: ['Change it once.', 'Appearance and recent-tab preferences are saved on the runner. Open the same workspace from another device and the preference follows.']
};
document.getElementById('ios-choices').addEventListener('click', event => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  for (const choice of button.parentNode.children) choice.setAttribute('aria-pressed', String(choice === button));
  const id = button.dataset.view;
  const image = document.getElementById('ios-screen');
  image.src = 'assets/iphone/iphone-' + id + '.png';
  image.alt = 'TellMeMore ' + button.textContent + ' on a phone';
  document.getElementById('view-title').textContent = screens[id][0];
  document.getElementById('view-copy').textContent = screens[id][1];
});

for (const button of document.querySelectorAll('#ios-choices button')) button.disabled = false;
