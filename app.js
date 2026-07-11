const STORAGE_KEY = 'empty-chair-entries-v1';

const recipientInput = document.getElementById('recipient');
const messageInput = document.getElementById('message');
const leaveBtn = document.getElementById('leaveBtn');
const entriesEl = document.getElementById('entries');
const emptyNote = document.getElementById('emptyNote');
const glowField = document.getElementById('glowField');
const template = document.getElementById('entryTemplate');

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }) + ' · ' + d.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Fixed, deterministic-ish positions around the chair for glow dots,
// so they don't jump around on every render.
const GLOW_SPOTS = [
  { top: '58%', left: '78%' },
  { top: '40%', left: '82%' },
  { top: '72%', left: '85%' },
  { top: '25%', left: '75%' },
  { top: '85%', left: '70%' },
  { top: '15%', left: '60%' },
];

function renderGlow(count) {
  glowField.innerHTML = '';
  const n = Math.min(count, GLOW_SPOTS.length);
  for (let i = 0; i < n; i++) {
    const dot = document.createElement('div');
    dot.className = 'glow-dot';
    dot.style.top = GLOW_SPOTS[i].top;
    dot.style.left = GLOW_SPOTS[i].left;
    dot.style.animationDelay = `${i * 0.6}s`;
    glowField.appendChild(dot);
  }
}

function render() {
  const entries = loadEntries();
  entriesEl.innerHTML = '';

  entries
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((entry) => {
      const node = template.content.cloneNode(true);
      node.querySelector('.entry-to').textContent = `to ${entry.to}`;
      node.querySelector('.entry-time').textContent = formatTime(entry.createdAt);
      node.querySelector('.entry-body').textContent = entry.message;
      const delBtn = node.querySelector('.entry-delete');
      delBtn.addEventListener('click', () => removeEntry(entry.id));
      entriesEl.appendChild(node);
    });

  emptyNote.classList.toggle('hidden', entries.length > 0);
  renderGlow(entries.length);
}

function removeEntry(id) {
  const entries = loadEntries().filter((e) => e.id !== id);
  saveEntries(entries);
  render();
}

function leaveEntry() {
  const to = recipientInput.value.trim();
  const message = messageInput.value.trim();

  if (!to || !message) {
    leaveBtn.disabled = true;
    setTimeout(() => (leaveBtn.disabled = false), 400);
    return;
  }

  const entries = loadEntries();
  entries.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    to,
    message,
    createdAt: new Date().toISOString(),
  });
  saveEntries(entries);

  recipientInput.value = '';
  messageInput.value = '';
  render();
}

leaveBtn.addEventListener('click', leaveEntry);

messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    leaveEntry();
  }
});

render();

// Register service worker for offline support + auto-updates.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').then((reg) => {
      // Check for a new version every time the app is opened.
      reg.update();
    });
  });
}
