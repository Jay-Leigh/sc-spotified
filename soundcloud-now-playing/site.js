const tabs = document.querySelector('.gallery-tabs');
const buttons = [...tabs.querySelectorAll('button')];
tabs.hidden = false;
tabs.setAttribute('role', 'tablist');
tabs.setAttribute('aria-label', 'Player views');

function selectView(index, focus = false) {
  buttons.forEach((button, i) => {
    const panel = document.getElementById(button.dataset.panel);
    const active = index === i;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    panel.hidden = !active;
  });
  if (focus) buttons[index].focus();
}

buttons.forEach((button, index) => {
  const panel = document.getElementById(button.dataset.panel);
  button.id = 'tab-' + panel.id;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', button.id);
  button.addEventListener('click', () => selectView(index));
  button.addEventListener('keydown', event => {
    const moves = {
      ArrowLeft: (index + buttons.length - 1) % buttons.length,
      ArrowRight: (index + 1) % buttons.length,
      Home: 0,
      End: buttons.length - 1
    };
    if (!Object.hasOwn(moves, event.key)) return;
    event.preventDefault();
    selectView(moves[event.key], true);
  });
});
selectView(0);

document.getElementById('load-video').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/K9rC2dePTZQ?autoplay=1';
  frame.title = 'SoundCloud Now Playing demonstration';
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  document.getElementById('demo-player').replaceChildren(frame);
  frame.focus();
});
