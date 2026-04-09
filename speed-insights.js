// Vercel Speed Insights - Standalone initialization
// This script initializes Vercel Speed Insights for vanilla HTML sites

(function() {
  'use strict';
  
  // Initialize the queue
  function initQueue() {
    if (window.si) return;
    window.si = function(...params) {
      window.siq = window.siq || [];
      window.siq.push(params);
    };
  }

  // Check if we're in development
  function isDevelopment() {
    try {
      return window.location.hostname === 'localhost' || 
             window.location.hostname === '127.0.0.1' ||
             window.location.hostname === '';
    } catch {
      return false;
    }
  }

  // Get the script source URL
  function getScriptSrc() {
    if (isDevelopment()) {
      return 'https://va.vercel-scripts.com/v1/speed-insights/script.debug.js';
    }
    return '/_vercel/speed-insights/script.js';
  }

  // Inject the Speed Insights script
  function injectSpeedInsights() {
    if (typeof window === 'undefined') return;
    
    initQueue();
    
    const src = getScriptSrc();
    
    // Check if script is already loaded
    if (document.head.querySelector(`script[src*="${src}"]`)) {
      return;
    }
    
    // Create and inject the script
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    script.dataset.sdkn = '@vercel/speed-insights';
    script.dataset.sdkv = '2.0.0';
    
    script.onerror = function() {
      console.log(
        '[Vercel Speed Insights] Failed to load script from ' + src + 
        '. Please check if any content blockers are enabled and try again.'
      );
    };
    
    document.head.appendChild(script);
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSpeedInsights);
  } else {
    injectSpeedInsights();
  }
})();
