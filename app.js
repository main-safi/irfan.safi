// Live Age Engine & Dashboard Initializer
function initDashboard() {
  const ageContainer = document.getElementById('live-age');
  
  // Explicit birth timestamp setup (July 28, 2008)
  const birthDate = new Date('2008-07-28T00:00:00');

  function updateAge() {
    const now = new Date();
    const differenceInMilliseconds = now - birthDate;
    
    // Calculates fractional calendar mathematical scale factoring leap cycles
    const ageValue = differenceInMilliseconds / (1000 * 60 * 60 * 24 * 365.25);
    
    // Renders the calculations fixed cleanly to 8 decimal precision steps
    if (ageContainer) {
      ageContainer.textContent = ageValue.toFixed(8);
    }
  }

  // Instantly fires computation, updates framework container every 50ms
  updateAge();
  setInterval(updateAge, 50);
}

document.addEventListener('DOMContentLoaded', initDashboard);

