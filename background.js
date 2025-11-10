// Background service worker for Chrome extension

// Installation handler
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details.reason);

  if (details.reason === 'install') {
    // Initialize storage with default values
    chrome.storage.sync.set({
      initialized: true,
      installDate: new Date().toISOString()
    });
  }
});

// Message handler from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received in background:', request);

  if (request.action === 'getData') {
    // Fetch and return data
    chrome.storage.sync.get(null, (data) => {
      sendResponse({ success: true, data: data });
    });
    return true; // Keep channel open for async response
  }

  if (request.action === 'logEvent') {
    console.log('Event logged:', request.event);
    sendResponse({ success: true });
    return true;
  }

  sendResponse({ success: false, error: 'Unknown action' });
  return true;
});

// Tab update listener
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('Tab updated:', tab.url);
    // Add your logic here when a tab finishes loading
  }
});

// Browser action handler (for when extension icon is clicked)
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension icon clicked on tab:', tab.id);
});

console.log('Background service worker started');
