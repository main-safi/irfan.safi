document.addEventListener('DOMContentLoaded', () => {
  
  // 1. HIGH-VALUE LIVE AGE TICKER ENGINE (Birthdate Parameters: July 28, 2008)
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
      
      // Clear tracking flags across control states
      actionButtons.forEach(b => b.classList.remove('active'));
      systemPageNodes.forEach(p => p.classList.remove('active'));
      
      // Activate selected block context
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
      
      // Inject theme variable attribute keys on system body base
      document.body.setAttribute('data-vibe', targetedVibe);
      
      // Update sidebar state tracking indicator
      if (vibeDisplayElement) {
        vibeDisplayElement.textContent = targetedVibe.toUpperCase();
      }
    });
  });

  // 4. ANONYMOUS GHOST MAILBOX CONTROLLER MODULE
  const textareaNode = document.getElementById('anon-message');
  const counterCounterNode = document.getElementById('char-count');
  const anonFormNode = document.getElementById('anon-mail-form');
  const successPanelNode = document.getElementById('mail-success');
  const resetMailBtnNode = document.getElementById('mail-reset-btn');

  // Real-time Text Monitoring Interface
  if (textareaNode && counterCounterNode) {
    textareaNode.addEventListener('input', (e) => {
      counterCounterNode.textContent = e.target.value.length;
    });
  }

  // Intercept Form Routing for Seamless In-App Submissions
  if (anonFormNode) {
    anonFormNode.addEventListener('submit', async (e) => {
      e.preventDefault(); // Stop raw page refresh mechanics
      
      const formData = new FormData(anonFormNode);
      anonFormNode.style.opacity = '0.5'; // Visual throttle cue
      
      try {
        const response = await fetch(anonFormNode.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
          // Animate panels out to present success screen component
          anonFormNode.style.display = 'none';
          successPanelNode.style.display = 'flex';
          anonFormNode.reset();
          if (counterCounterNode) counterCounterNode.textContent = '0';
        } else {
          alert("Transmission failed. Confirm form endpoint link configuration inside index.html.");
        }
      } catch (error) {
        alert("Network routing disruption detected. Try resending.");
      } finally {
        anonFormNode.style.opacity = '1';
      }
    });
  }

  // Reset Submission Interface Container States
  if (resetMailBtnNode) {
    resetMailBtnNode.addEventListener('click', () => {
      successPanelNode.style.display = 'none';
      anonFormNode.style.display = 'flex';
    });
  }

});
