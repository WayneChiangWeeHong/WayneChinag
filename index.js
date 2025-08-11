// Set your tournament date/time here (YYYY-MM-DDTHH:MM:SS)
const tournamentDate = new Date("2025-08-30T18:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = tournamentDate - now;

  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  if (distance <= 0) {
    countdownEl.innerHTML = "🎮 Tournament is LIVE!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((distance % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();
