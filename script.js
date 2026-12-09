// from rubric: 8. Scripting - Notification (Interactive Alert Dialog)
function showGreeting() {
  alert(" ERMM TOLD U ALREADY DO NOT CLICK THAT :( ");
}

// from rubric: 8. Scripting - Live Digital Clock & Date Display
function updateClock() {
  const now = new Date();

  // Format Hours, Minutes, Seconds (12-hour format with leading zeros)
  let hours = now.getHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12; // Convert hour '0' to '12'

  const strHours = String(hours).padStart(2, "0");
  const strMinutes = String(now.getMinutes()).padStart(2, "0");
  const strSeconds = String(now.getSeconds()).padStart(2, "0");

  // Format Full Date (e.g., Sunday, 29 November 2026)
  const dateOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  };
  const formattedDate = now.toLocaleDateString("en-GB", dateOptions);

  // Update HTML Elements
  const timeEl = document.getElementById("live-time");
  const ampmEl = document.getElementById("live-ampm");
  const dateEl = document.getElementById("live-date");

  if (timeEl && ampmEl && dateEl) {
    timeEl.textContent = `${strHours}:${strMinutes}:${strSeconds}`;
    ampmEl.textContent = ampm;
    dateEl.textContent = formattedDate;
  }
}

// from rubric: 8. Scripting - Real-Time Timer Interval (Updates Every 1 Second)
setInterval(updateClock, 1000);
updateClock();

// from rubric: 7. Multimedia Elements (Sound) & 8. Scripting - Custom Audio Controls (Play, Pause, Reloop)
function playAudio(audioId) {
  const audio = document.getElementById(audioId);
  if (audio) audio.play();
}

function pauseAudio(audioId) {
  const audio = document.getElementById(audioId);
  if (audio) audio.pause();
}

function toggleLoop(audioId, btnId) {
  const audio = document.getElementById(audioId);
  const loopBtn = document.getElementById(btnId);
  if (audio && loopBtn) {
    audio.loop = !audio.loop;
    if (audio.loop) {
      loopBtn.textContent = "↻ Reloop: ON";
      loopBtn.classList.add("loop-active");
    } else {
      loopBtn.textContent = "↻ Reloop: OFF";
      loopBtn.classList.remove("loop-active");
    }
  }
}

// from rubric: 7. Multimedia Elements (Video) & 8. Scripting - Interactive Video Modal Controls
// Journey Videos (Change "si110.mp4" and "band.mp4" if your video filenames are different)
const journeyVideos = [
  "si video.mp4", // Video 1 (opens when clicking si110.jpeg)
  "band video.mp4"   // Video 2 (opens when clicking band.jpeg)
];

function openJourneyVideo(picIndex) {
  const videoUrl = journeyVideos[picIndex];
  const modal = document.getElementById("journey-video-modal");
  const player = document.getElementById("journey-video-player");
  const source = document.getElementById("journey-video-source");

  if (!videoUrl || !modal || !player || !source) return;

  source.src = videoUrl;
  player.load();
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");

  const playPromise = player.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {});
  }
}

function closeJourneyVideo(event) {
  if (event && event.target !== event.currentTarget) return;

  const modal = document.getElementById("journey-video-modal");
  const player = document.getElementById("journey-video-player");

  if (player) {
    player.pause();
    player.currentTime = 0;
  }
  if (modal) {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }
}

// from rubric: 8. Scripting - Keyboard Event Listener (Escape Key to Close Modal)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeJourneyVideo();
  }
});