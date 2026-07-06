document.addEventListener('DOMContentLoaded', () => {
  
  // 1. LIVE AGE CHRONO TICKER ENGINE (Birthdate Parameters: July 28, 2008)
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

  // 2. SIDEBAR THEME SWITCH MATRIX CONTROLLER
  const themeDots = document.querySelectorAll('.theme-dot');
  const vibeDisplayElement = document.getElementById('current-vibe-display');

  const cachedVibe = localStorage.getItem('user-selected-vibe') || 'default';
  document.body.setAttribute('data-vibe', cachedVibe);
  updateThemeControlsUI(cachedVibe);

  themeDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetedVibe = dot.getAttribute('data-vibe-set');
      document.body.setAttribute('data-vibe', targetedVibe);
      localStorage.setItem('user-selected-vibe', targetedVibe);
      updateThemeControlsUI(targetedVibe);
    });
  });

  function updateThemeControlsUI(vibeName) {
    themeDots.forEach(d => {
      d.classList.toggle('active', d.getAttribute('data-vibe-set') === vibeName);
    });
    if (vibeDisplayElement) {
      vibeDisplayElement.textContent = vibeName.toUpperCase();
    }
  }

  // 3. PREMIUM INTERACTIVE VIDEO PLAYER INSTANCE RUNNER
  const customVideo = document.getElementById('custom-premium-player');
  const videoPlayBtn = document.getElementById('video-play-pause-btn');
  const videoMuteBtn = document.getElementById('video-mute-btn');
  const videoProgressBar = document.getElementById('video-progress-bar');
  const videoProgressFill = document.getElementById('video-progress-fill');

  if (customVideo) {
    const togglePlaybackState = () => {
      if (customVideo.paused) {
        customVideo.play();
        videoPlayBtn.textContent = '⏸';
      } else {
        customVideo.pause();
        videoPlayBtn.textContent = '▶';
      }
    };

    videoPlayBtn.addEventListener('click', togglePlaybackState);
    customVideo.addEventListener('click', togglePlaybackState);

    videoMuteBtn.addEventListener('click', () => {
      customVideo.muted = !customVideo.muted;
      videoMuteBtn.textContent = customVideo.muted ? '🔇' : '🔊';
    });

    customVideo.addEventListener('timeupdate', () => {
      const currentPct = (customVideo.currentTime / customVideo.duration) * 100;
      if (videoProgressFill) videoProgressFill.style.width = `${currentPct}%`;
    });

    videoProgressBar.addEventListener('click', (e) => {
      const barBounds = videoProgressBar.getBoundingClientRect();
      const clickPosRatio = (e.clientX - barBounds.left) / barBounds.width;
      customVideo.currentTime = clickPosRatio * customVideo.duration;
    });
  }

  // 4. ANONYMOUS MAIL CONTAINER HANDLERS
  const textareaNode = document.getElementById('anon-message');
  const counterCounterNode = document.getElementById('char-count');
  const anonFormNode = document.getElementById('anon-mail-form');
  const successPanelNode = document.getElementById('mail-success');
  const resetMailBtnNode = document.getElementById('mail-reset-btn');

  if (textareaNode && counterCounterNode) {
    textareaNode.addEventListener('input', (e) => {
      counterCounterNode.textContent = e.target.value.length;
    });
  }

  if (anonFormNode) {
    anonFormNode.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(anonFormNode);
      anonFormNode.style.opacity = '0.5';
      
      try {
        const response = await fetch(anonFormNode.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
          anonFormNode.style.display = 'none';
          successPanelNode.style.display = 'flex';
          anonFormNode.reset();
          if (counterCounterNode) counterCounterNode.textContent = '0';
        } else {
          alert("Submission failure. Confirm form token endpoints.");
        }
      } catch (error) {
        alert("Transmission dropped. Check networking.");
      } finally {
        anonFormNode.style.opacity = '1';
      }
    });
  }

  if (resetMailBtnNode) {
    resetMailBtnNode.addEventListener('click', () => {
      successPanelNode.style.display = 'none';
      anonFormNode.style.display = 'flex';
    });
  }

});
