document.addEventListener('DOMContentLoaded', () => {
  
  // 1. HIGH-VALUE LIVE AGE TICKER ENGINE (Birthdate: July 28, 2008)
  const displayAgeNode = document.getElementById('live-age');
  const internalBirthEpoch = new Date('2008-07-28T00:00:00');

  function computeClockMetrics() {
    const timeDelta = new Date() - internalBirthEpoch;
    const dynamicFractionalAge = timeDelta / (1000 * 60 * 60 * 24 * 365.25);
    if (displayAgeNode) {
      displayAgeNode.textContent = dynamicFractionalAge.toFixed(8);
    }
  }
  computeClockMetrics();
  setInterval(computeClockMetrics, 50);

  // 2. SMOOTH SLIDING VIEW NAVIGATION ENGINE
  const actionButtons = document.querySelectorAll('.nav-btn');
  const systemPageNodes = document.querySelectorAll('.deck-page');

  actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeRouteID = btn.getAttribute('data-target');
      
      actionButtons.forEach(b => b.classList.remove('active'));
      systemPageNodes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const selectedTargetPage = document.getElementById(`page-${activeRouteID}`);
      if (selectedTargetPage) {
        selectedTargetPage.classList.add('active');
      }
    });
  });

  // 3. INTERACTIVE ENVIRONMENT MUTATOR (VIBE SWITCHER)
  const vibeTiles = document.querySelectorAll('[data-vibe-set]');
  const vibeDisplayElement = document.getElementById('current-vibe-display');

  vibeTiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const targetedVibe = tile.getAttribute('data-vibe-set');
      
      // Inject system variable classes directly into the baseline layout structural DOM
      document.body.setAttribute('data-vibe', targetedVibe);
      
      // Mirror update value onto profile status board rows
      if (vibeDisplayElement) {
        vibeDisplayElement.textContent = targetedVibe.toUpperCase();
      }
    });
  });

});
