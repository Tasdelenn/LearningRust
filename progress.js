// progress.js — LocalStorage ve progress.json ile uyumlu çalışmak için basit UI

const levels = [
  { id: 1, title: 'Level 1: Rust’a Giriş', file: 'levels/level1.md' },
  { id: 2, title: 'Level 2: Değişkenler ve Tipler', file: 'levels/level2.md' },
  { id: 3, title: 'Level 3: Fonksiyonlar ve Kontrol Akışı', file: 'levels/level3.md' }
];

function loadProgress() {
  const stored = localStorage.getItem('rust_progress');
  if (stored) return JSON.parse(stored);
  const initial = { completed: {} };
  localStorage.setItem('rust_progress', JSON.stringify(initial));
  return initial;
}

function saveProgress(progress) {
  localStorage.setItem('rust_progress', JSON.stringify(progress));
}

function toggleComplete(id) {
  const p = loadProgress();
  p.completed[id] = !p.completed[id];
  saveProgress(p);
  renderLevels();
}

function renderProgressBar() {
  const p = loadProgress();
  const total = levels.length;
  const done = levels.filter(l => p.completed[l.id]).length;
  const percent = Math.round((done/total)*100);
  const container = document.getElementById('progress');
  container.innerHTML = `
    <div class="mb-4">
      <div class="flex justify-between items-center">
        <strong>İlerleme</strong>
        <span>${percent}%</span>
      </div>
      <div class="w-full bg-gray-800 rounded h-3 mt-2">
        <div style="width:${percent}%" class="bg-green-500 h-3 rounded"></div>
      </div>
    </div>`;
}

function renderLevels() {
  renderProgressBar();
  const container = document.getElementById('levels');
  const p = loadProgress();
  container.innerHTML = '';
  levels.forEach(level => {
    const done = !!p.completed[level.id];
    const card = document.createElement('div');
    card.className = 'p-4 mb-3 bg-gray-800 rounded';
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-lg">${done ? '✅' : '⬜'} ${level.title}</h2>
          <a href="${level.file}" target="_blank" class="text-sm underline">Open lesson (markdown)</a>
        </div>
        <div>
          <button onclick="toggleComplete(${level.id})" class="px-3 py-1 rounded bg-blue-600">${done ? 'Mark incomplete' : 'Mark complete'}</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.addEventListener('DOMContentLoaded', renderLevels);
