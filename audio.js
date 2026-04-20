const audio = document.getElementById("audio");
const seek = document.getElementById("seek");
const current = document.getElementById("current");
const duration = document.getElementById("duration");

function togglePlay(){
  const btn = event.target;
  if(audio.paused){ audio.play(); btn.textContent="Pause"; }
  else { audio.pause(); btn.textContent="Play"; }
}

function skip(seconds){ audio.currentTime += seconds; }

function toggleMute(btn){
  audio.muted = !audio.muted;
  btn.textContent = audio.muted ? "Unmute" : "Mute";
}

function changeVolume(delta){
  let newVol = Math.min(1, Math.max(0, audio.volume + delta));
  audio.volume = newVol;
}

audio.ontimeupdate = () => {
  seek.value = (audio.currentTime / audio.duration) * 100;
  current.textContent = formatTime(audio.currentTime);
  const remaining = audio.duration - audio.currentTime;
  duration.textContent = "-" + formatTime(remaining);
};

audio.onloadedmetadata = () => {
  duration.textContent = "-" + formatTime(audio.duration);
};

seek.oninput = () => audio.currentTime = (seek.value/100) * audio.duration;

function formatTime(sec){
  if(!sec || sec<0) return "0:00";
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,"0");
  return `${m}:${s}`;
}
