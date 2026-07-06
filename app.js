// Chrono-Age Aggregator Machine (July 28, 2008)
function executeLiveAgeTracker() {
  const displayElement = document.getElementById('live-age');
  const birthTimestamp = new Date('2008-07-28T00:00:00');

  function recompute() {
    const currentEpoch = new Date();
    const runtimeDiff = currentEpoch - birthTimestamp;
    
    // Smoothly calculates standard modern fractional calendar coordinates
    const analyticalAge = runtimeDiff / (1000 * 60 * 60 * 24 * 365.25);
    
    if (displayElement) {
      displayElement.textContent = analyticalAge.toFixed(8);
    }
  }

  recompute();
  setInterval(recompute, 50);
}

document.addEventListener('DOMContentLoaded', executeLiveAgeTracker);
