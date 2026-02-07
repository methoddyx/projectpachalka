document.addEventListener('DOMContentLoaded', () => {
  const getBtn = document.getElementById('getBtn');
  const scareOverlay = document.getElementById('scareOverlay');
  const scareVideo = document.getElementById('scare-video');
  const scareSound = document.getElementById('scare-sound');
  const scareMessage = document.getElementById('scareMessage');
  const mainContainer = document.getElementById('mainContainer');
  const dragonImage = document.getElementById('dragonImage');

  let scareActive = false;

  // Direct video URL from your server
  const videoUrl = "https://freedownload.moy.su/videoscreamer/video.mp4";
  
  // Set video source
  scareVideo.src = videoUrl;
  scareVideo.preload = "auto";

  // Scary messages
  const scaryMessages = [
    "VIRUS!",
    "HACKED!",
    "ERROR!",
    "SCREAM!",
    "HELP!",
    "RUN!",
    "PANIC!"
  ];

  // Test if video URL is accessible
  function testVideoAccess() {
    fetch(videoUrl, { method: 'HEAD' })
      .then(response => {
        if (response.ok) {
          console.log('Video URL is accessible');
          return true;
        } else {
          console.log('Video URL returned status:', response.status);
          return false;
        }
      })
      .catch(error => {
        console.log('Video URL fetch error:', error);
        return false;
      });
  }

  // Play scare function
  function playScare() {
    if (scareActive) return;
    
    scareActive = true;
    
    // Hide main content
    mainContainer.style.display = 'none';
    
    // Show scare overlay
    scareOverlay.classList.add('active');
    
    // Random scary message
    const randomMessage = scaryMessages[Math.floor(Math.random() * scaryMessages.length)];
    scareMessage.textContent = randomMessage;
    
    // Show scary message
    scareMessage.style.display = 'block';
    
    // Try to play video
    scareVideo.muted = false;
    scareVideo.volume = 1.0;
    
    const playPromise = scareVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        console.log('Video playing successfully');
      }).catch(error => {
        console.log('Video play failed:', error);
        // Try with muted first
        scareVideo.muted = true;
        scareVideo.play().then(() => {
          console.log('Video playing muted');
          // Unmute after start
          setTimeout(() => {
            scareVideo.muted = false;
          }, 100);
        }).catch(err => {
          console.log('Muted play also failed:', err);
          // If video still fails, use image fallback
          useImageFallback();
        });
      });
    }
    
    // Play sound
    scareSound.volume = 1.0;
    scareSound.currentTime = 0;
    scareSound.play().catch(error => {
      console.log('Sound error:', error);
    });
    
    // Request fullscreen
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log('Fullscreen error:', err);
      });
    }
    
    // Vibrate if supported
    if (navigator.vibrate) {
      navigator.vibrate([1000, 500, 1000]);
    }
    
    // Hide scare after 4 seconds
    setTimeout(() => {
      stopScare();
    }, 4000);
  }

  // Fallback if video doesn't work
  function useImageFallback() {
    // Hide video
    scareVideo.style.display = 'none';
    
    // Create and show scary image
    const scaryImg = document.createElement('img');
    scaryImg.src = 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
    scaryImg.style.width = '100%';
    scaryImg.style.height = '100%';
    scaryImg.style.objectFit = 'cover';
    scaryImg.style.position = 'absolute';
    scaryImg.style.top = '0';
    scaryImg.style.left = '0';
    
    scareOverlay.appendChild(scaryImg);
    
    console.log('Using image fallback');
  }

  // Stop scare function
  function stopScare() {
    if (!scareActive) return;
    
    scareActive = false;
    
    // Stop video and sound
    scareVideo.pause();
    scareVideo.currentTime = 0;
    scareVideo.style.display = 'block'; // Restore video display
    
    // Remove any fallback images
    const fallbackImg = scareOverlay.querySelector('img');
    if (fallbackImg) {
      fallbackImg.remove();
    }
    
    scareSound.pause();
    scareSound.currentTime = 0;
    
    // Hide scare elements
    scareOverlay.classList.remove('active');
    scareMessage.style.display = 'none';
    
    // Show main content
    mainContainer.style.display = 'block';
    
    // Exit fullscreen
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
    
    // Change button text
    getBtn.textContent = "TRY AGAIN?";
    
    // Restore original text after 2 seconds
    setTimeout(() => {
      getBtn.textContent = "GET DRAGON";
    }, 2000);
  }

  // Event listeners
  getBtn.addEventListener('click', playScare);
  
  // Click on dragon image also triggers scare
  dragonImage.addEventListener('click', playScare);
  
  // Escape key stops scare
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && scareActive) {
      stopScare();
    }
  });
  
  // Click on scare overlay stops scare
  scareOverlay.addEventListener('click', (e) => {
    if (scareActive && e.target === scareOverlay) {
      stopScare();
    }
  });
  
  // Handle video errors
  scareVideo.addEventListener('error', () => {
    console.log('Video failed to load from URL:', videoUrl);
    // Try to reload video
    setTimeout(() => {
      scareVideo.load();
    }, 1000);
  });
  
  // Handle sound errors
  scareSound.addEventListener('error', () => {
    console.log('Sound failed to load');
  });
  
  // Preload video on page load
  window.addEventListener('load', () => {
    console.log('Page loaded, testing video URL:', videoUrl);
    testVideoAccess();
    
    // Load video
    scareVideo.load();
    
    // Try to preload by playing a tiny bit and pausing
    setTimeout(() => {
      scareVideo.muted = true;
      scareVideo.play().then(() => {
        scareVideo.pause();
        scareVideo.currentTime = 0;
        scareVideo.muted = false;
        console.log('Video preloaded successfully');
      }).catch(err => {
        console.log('Video preload failed:', err);
      });
    }, 1000);
  });
});