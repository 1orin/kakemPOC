// Content script - runs in the context of web pages

console.log('KakemPOC Extension content script loaded');

// Listen for messages from popup or background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Content script received message:', request);

  if (request.action === 'performAction') {
    // Example: Add a banner to the page
    const banner = createBanner('Action performed by KakemPOC Extension!');
    document.body.appendChild(banner);

    // Remove banner after 3 seconds
    setTimeout(() => {
      banner.remove();
    }, 3000);

    sendResponse({ success: true, message: 'Action completed' });
  }

  return true; // Keep channel open for async response
});

// Helper function to create a banner
function createBanner(message) {
  const banner = document.createElement('div');
  banner.textContent = message;
  banner.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background-color: #4CAF50;
    color: white;
    padding: 15px;
    text-align: center;
    z-index: 999999;
    font-family: Arial, sans-serif;
    font-size: 14px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  `;
  return banner;
}

// Example: Monitor DOM changes
const observer = new MutationObserver((mutations) => {
  // Add your DOM monitoring logic here
  // console.log('DOM changed:', mutations.length, 'mutations');
});

// Start observing (commented out by default)
// observer.observe(document.body, { childList: true, subtree: true });

// Example: Add a context menu listener
document.addEventListener('contextmenu', (event) => {
  // Add your context menu logic here
  // console.log('Right-click detected at:', event.clientX, event.clientY);
});

// Send a message to background script on load
chrome.runtime.sendMessage({
  action: 'logEvent',
  event: 'contentScriptLoaded',
  url: window.location.href
});
