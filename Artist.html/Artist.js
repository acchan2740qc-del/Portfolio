// ── Navigation ──────────────────────────────────────────────────────────────
function go(id) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.getElementById('n-' + id).classList.add('on');
}

// ── Music: toggle Spotify embed ──────────────────────────────────────────────
function togglePlay(btn) {
  const card = btn.closest('.a-card');
  const slot = card.querySelector('.embed-slot');
  const isOpen = slot.classList.contains('open');

  // Close all open embeds first
  document.querySelectorAll('.embed-slot.open').forEach(s => s.classList.remove('open'));
  document.querySelectorAll('.play-btn.is-open').forEach(b => {
    b.classList.remove('is-open');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Play';
  });

  // Toggle the clicked card
  if (!isOpen) {
    slot.classList.add('open');
    btn.classList.add('is-open');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> Hide';
  }
}
// ── Videos: single openVid / closeVid — no duplicates ───────────────────────
function openVid(id) {
  // Gagamit ng youtube-nocookie at controls=1
  document.getElementById('vidFrame').src =
    'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&controls=1&rel=0&modestbranding=1';
    
  document.getElementById('vidModal').classList.add('open');
}

function closeVid() {
  document.getElementById('vidModal').classList.remove('open');
  // Clear src to stop playback immediately
  document.getElementById('vidFrame').src = '';
}