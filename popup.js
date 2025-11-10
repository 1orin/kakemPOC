// Popup script for Chrome extension

document.addEventListener('DOMContentLoaded', function() {
  const actionBtn = document.getElementById('actionBtn');
  const clearBtn = document.getElementById('clearBtn');
  const saveBtn = document.getElementById('saveBtn');
  const inputField = document.getElementById('inputField');
  const statusDiv = document.getElementById('status');

  // Load saved data
  chrome.storage.sync.get(['savedData'], function(result) {
    if (result.savedData) {
      inputField.value = result.savedData;
    }
  });

  // Action button handler
  actionBtn.addEventListener('click', function() {
    updateStatus('Performing action...');

    // Send message to content script
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {action: 'performAction'}, function(response) {
        if (chrome.runtime.lastError) {
          updateStatus('Error: ' + chrome.runtime.lastError.message);
        } else {
          updateStatus('Action completed!');
        }
      });
    });
  });

  // Clear button handler
  clearBtn.addEventListener('click', function() {
    chrome.storage.sync.clear(function() {
      inputField.value = '';
      updateStatus('Data cleared!');
    });
  });

  // Save button handler
  saveBtn.addEventListener('click', function() {
    const value = inputField.value;
    chrome.storage.sync.set({savedData: value}, function() {
      updateStatus('Data saved!');
    });
  });

  function updateStatus(message) {
    statusDiv.textContent = message;
    setTimeout(() => {
      statusDiv.textContent = 'Ready';
    }, 3000);
  }
});
