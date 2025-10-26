// DOM
const player = document.getElementById('player');
const playBtn = document.getElementById('playBtn');
const muteBtn = document.getElementById('muteBtn');
const progress = document.getElementById('progress');
const timeEl = document.getElementById('time');
const volume = document.getElementById('volume');
const bigPlay = document.getElementById('bigPlay');
const ccBtn = document.getElementById('ccBtn');
const fsBtn = document.getElementById('fsBtn');
const thumbs = document.getElementById('thumbs');

// --- Utility: format time ---
function formatTime(s){
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s/60);
  const sec = Math.floor(s%60).toString().padStart(2,'0');
  return `${m}:${sec}`;
}

// Play / Pause
function togglePlay(){
  if (player.paused) player.play(); else player.pause();
}
playBtn.addEventListener('click', togglePlay);
bigPlay.addEventListener('click', togglePlay);
player.addEventListener('play', ()=>{ playBtn.textContent='Pause'; bigPlay.style.opacity=0; });
player.addEventListener('pause', ()=>{ playBtn.textContent='Play'; bigPlay.style.opacity=1; });

// Mute
muteBtn.addEventListener('click', () => {
  player.muted = !player.muted;
  muteBtn.textContent = player.muted ? 'Unmute':'Mute';
});

// Volume
volume.addEventListener('input', e => {
  player.volume = parseFloat(e.target.value);
  player.muted = player.volume === 0;
});

// Progress / time update
player.addEventListener('loadedmetadata', () => {
  progress.max = player.duration;
  timeEl.textContent = `${formatTime(0)} / ${formatTime(player.duration)}`;
});
player.addEventListener('timeupdate', () => {
  progress.value = player.currentTime;
  timeEl.textContent = `${formatTime(player.currentTime)} / ${formatTime(player.duration)}`;
});

// Seek
progress.addEventListener('input', e => {
  player.currentTime = parseFloat(e.target.value);
});

// captions toggle
ccBtn.addEventListener('click', () => {
  const track = player.textTracks && player.textTracks[0];
  if (!track) return alert('No captions available');
  track.mode = (track.mode === 'showing') ? 'disabled' : 'showing';
  ccBtn.textContent = (track.mode === 'showing') ? 'CC ✓' : 'CC';
});

// fullscreen
fsBtn.addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else player.requestFullscreen?.();
});

// keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space'){ e.preventDefault(); togglePlay(); }
  if (e.key.toLowerCase() === 'm') player.muted = !player.muted;
  if (e.key === 'ArrowRight') player.currentTime = Math.min(player.duration, player.currentTime + 5);
  if (e.key === 'ArrowLeft') player.currentTime = Math.max(0, player.currentTime - 5);
  if (e.key.toLowerCase() === 'f') fsBtn.click();
});

// load thumbnails -> clicking swaps video
document.querySelectorAll('.thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.src;
    const poster = btn.dataset.poster || '';
    loadSource(src, poster);
  });
});

// Load a video source (preserves captions if set in HTML)
function loadSource(src, poster){
  // set source
  const srcEl = player.querySelector('source');
  srcEl.src = src;
  player.poster = poster || '';
  player.load();
  player.play().catch(()=>{ /* autoplay blocked */ });
}

// Auto shuffle playlist every N ms (3-5s random range)
const thumbButtons = Array.from(document.querySelectorAll('.thumb'));
function shufflePlay() {
  if (thumbButtons.length === 0) return;
  const idx = Math.floor(Math.random() * thumbButtons.length);
  const btn = thumbButtons[idx];
  const src = btn.dataset.src;
  const poster = btn.dataset.poster || '';
  loadSource(src, poster);
}
// start shuffle (optional) — comment out if not wanted
let shuffleInterval = setInterval(shufflePlay, 4000);

// stop shuffle when user interacts with controls (play/pause/click)
[player, playBtn, progress, volume].forEach(el => {
  el.addEventListener('mouseenter', ()=> clearInterval(shuffleInterval));
  el.addEventListener('click', ()=> clearInterval(shuffleInterval));
});