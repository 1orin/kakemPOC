// AI Tutor Transcript Uploader POC

document.addEventListener('DOMContentLoaded', function() {
  const sendBtn = document.getElementById('sendBtn');
  const clearBtn = document.getElementById('clearBtn');
  const statusDiv = document.getElementById('status');
  const responseDiv = document.getElementById('response');

  // Form fields
  const envSelect = document.getElementById('envSelect');
  const teacherCodeInput = document.getElementById('teacherCode');
  const courseNameInput = document.getElementById('courseName');
  const lessonTitleInput = document.getElementById('lessonTitle');
  const transcriptInput = document.getElementById('transcript');
  const durationInput = document.getElementById('duration');
  const sourceInput = document.getElementById('source');

  // Send button handler
  sendBtn.addEventListener('click', async function() {
    try {
      updateStatus('Sending transcript...', 'info');
      sendBtn.disabled = true;

      // Get API endpoint based on environment
      const apiUrl = envSelect.value === 'production'
        ? 'https://ai-tutor-v2-production.up.railway.app/api/transcript/upload'
        : 'http://localhost:3000/api/transcript/upload';

      // Construct payload
      const payload = {
        teacherCode: teacherCodeInput.value.trim(),
        courseName: courseNameInput.value.trim(),
        lessonTitle: lessonTitleInput.value.trim(),
        transcript: transcriptInput.value.trim(),
        capturedAt: new Date().toISOString(),
        metadata: {}
      };

      // Add optional metadata if provided
      if (durationInput.value) {
        payload.metadata.duration = parseInt(durationInput.value);
      }
      if (sourceInput.value.trim()) {
        payload.metadata.source = sourceInput.value.trim();
      }

      // Log the request
      console.log('Sending request to:', apiUrl);
      console.log('Payload:', payload);

      // Send POST request
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      // Get response text
      const responseText = await response.text();
      let responseData;

      try {
        responseData = JSON.parse(responseText);
      } catch (e) {
        responseData = { error: 'Failed to parse response', raw: responseText };
      }

      // Log response
      console.log('Response status:', response.status);
      console.log('Response data:', responseData);

      // Handle different response types
      if (response.status === 201) {
        updateStatus('✓ Success! New transcript created (201)', 'success');
        displayResponse(response.status, responseData);
      } else if (response.status === 200) {
        updateStatus('✓ Success! Transcript appended (200)', 'success');
        displayResponse(response.status, responseData);
      } else if (response.status === 400) {
        updateStatus('✗ Validation Error (400)', 'error');
        displayResponse(response.status, responseData);
      } else if (response.status === 404) {
        updateStatus('✗ Teacher Not Found (404)', 'error');
        displayResponse(response.status, responseData);
      } else if (response.status === 429) {
        updateStatus('✗ Rate Limit Exceeded (429)', 'error');
        displayResponse(response.status, responseData);
      } else if (response.status === 500) {
        updateStatus('✗ Server Error (500)', 'error');
        displayResponse(response.status, responseData);
      } else {
        updateStatus(`✗ Unexpected Response (${response.status})`, 'error');
        displayResponse(response.status, responseData);
      }

    } catch (error) {
      console.error('Error sending request:', error);
      updateStatus('✗ Network Error: ' + error.message, 'error');
      displayResponse('ERROR', {
        error: 'Network error',
        message: error.message,
        details: error.toString()
      });
    } finally {
      sendBtn.disabled = false;
    }
  });

  // Clear button handler
  clearBtn.addEventListener('click', function() {
    responseDiv.textContent = 'No response yet';
    updateStatus('Response cleared', 'info');
  });

  function updateStatus(message, type = 'info') {
    statusDiv.textContent = message;
    statusDiv.className = 'status-box status-' + type;
  }

  function displayResponse(status, data) {
    const formattedResponse = {
      status: status,
      timestamp: new Date().toISOString(),
      response: data
    };
    responseDiv.textContent = JSON.stringify(formattedResponse, null, 2);
    responseDiv.className = 'response-box';
  }
});
