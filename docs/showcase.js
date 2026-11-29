const dialog = document.querySelector('#feedback-dialog');
const copy = document.querySelector('#feedback-copy');
const title = document.querySelector('#feedback-title');
const avatar = document.querySelector('#dialog-avatar');
const reaction = document.querySelector('#dialog-reaction');
const feedback = {
  boy: { title: 'EzyMap · Boy', initial: 'B', copy: 'From $20 to $500 now because I followed this chart last night.', emoji: '🔥', tone: 'green' },
  asad: { title: 'EzyMap · Asad', initial: 'A', copy: "Followed Jack's live. Really solid.", emoji: '👏', tone: 'gold' },
  tiktok: { title: '@marketmover', initial: 'T', copy: 'Finally, a signal page that explains the why.', emoji: '💬', tone: 'dark' },
};

document.querySelectorAll('.social-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    const clickedButton = event.target.closest('button');
    if (clickedButton?.classList.contains('react-button')) {
      const count = clickedButton.querySelector('span');
      if (count) count.textContent = String(Number(count.textContent) + 1);
      clickedButton.firstChild.textContent = '♥ ';
      return;
    }
    const item = feedback[card.dataset.feedback];
    if (!item || !dialog?.showModal) return;
    title.textContent = item.title;
    copy.textContent = `“${item.copy}”`;
    avatar.textContent = item.initial;
    avatar.className = `dialog-avatar is-${item.tone}`;
    reaction.textContent = item.emoji;
    dialog.showModal();
  });
});

document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
document.querySelector('.dialog-action')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || event.pointerType !== 'mouse') return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});
