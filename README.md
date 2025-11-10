# AI Tutor Transcript Uploader - Proof of Concept

A Chrome extension proof of concept to test sending transcript payloads to the AI Tutor 2.0 API.

## Features

- Send transcript data to AI Tutor API (production or local)
- Test all required and optional fields
- Handle all API response types (201, 200, 400, 404, 429, 500)
- Display formatted JSON responses
- Clean, intuitive test interface
- Environment switching (production/local)

## Project Structure

```
kakemPOC/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface HTML
├── popup.js              # Popup logic
├── background.js         # Background service worker
├── content.js            # Content script for page interaction
├── styles.css            # Popup styling
├── icons/                # Extension icons
│   └── ICONS_README.txt  # Instructions for icons
└── README.md             # This file
```

## Installation

### Development Mode

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd kakemPOC
   ```

2. **Add icons (optional for development)**
   - See `icons/ICONS_README.txt` for icon requirements
   - Chrome will use default icons if custom icons are not provided

3. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `kakemPOC` directory
   - The extension should now appear in your extensions list

4. **Pin the extension (optional)**
   - Click the extensions icon (puzzle piece) in Chrome toolbar
   - Find "KakemPOC Extension" and click the pin icon

## API Configuration

### Endpoints

- **Production**: `https://ai-tutor-v2-production.up.railway.app/api/transcript/upload`
- **Local**: `http://localhost:3000/api/transcript/upload`

### Required Fields

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| `teacherCode` | string | `TEACH###` format | Unique teacher identifier |
| `courseName` | string | 1-200 chars | Course name |
| `lessonTitle` | string | 1-200 chars | Lesson title |
| `transcript` | string | 10-100,000 chars | Raw transcript text |
| `capturedAt` | string | ISO 8601 datetime | Auto-generated timestamp |

### Optional Metadata

| Field | Type | Description |
|-------|------|-------------|
| `metadata.duration` | number | Recording duration in seconds |
| `metadata.source` | string | Source of the transcript (e.g., "Google Meet") |

## Usage

### Testing the API

1. Click the extension icon to open the popup
2. Select environment (Production or Local)
3. Fill in the required fields (pre-filled with test data)
4. Optionally add metadata (duration, source)
5. Click "Send Transcript"
6. View the response in the Response section

### Response Types

- **201 Created**: New transcript created successfully
- **200 OK**: Transcript appended to existing pending transcript
- **400 Bad Request**: Validation error (check details)
- **404 Not Found**: Invalid teacher code
- **429 Too Many Requests**: Rate limit exceeded (10 requests per 15 min)
- **500 Internal Server Error**: Server error (contact API developer)

## Development

### Key Files

- **manifest.json**: Extension configuration with API host permissions
- **popup.html**: Test interface UI
- **popup.js**: API call logic and response handling
- **styles.css**: UI styling
- **background.js**: Background service worker
- **content.js**: Content script (not used in this POC)

### Modifying the Extension

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Permissions

Current permissions in `manifest.json`:
- `activeTab`: Access to the currently active tab
- `storage`: Chrome storage API
- `host_permissions`: API access for both production and local endpoints

## Testing Scenarios

### Test Case 1: Successful Upload (New Transcript)
Expected: 201 Created response with `pendingTranscriptId`

### Test Case 2: Successful Append
Upload the same transcript twice within 2 hours.
Expected: First upload returns 201, second upload returns 200

### Test Case 3: Validation Error
Clear the teacher code field or use invalid format.
Expected: 400 Bad Request with validation details

### Test Case 4: Invalid Teacher
Use a non-existent teacher code (e.g., "TEACH999").
Expected: 404 Not Found

### Test Case 5: Rate Limiting
Send more than 10 requests rapidly.
Expected: 429 Too Many Requests with `retryAfter` value

### Test Case 6: Short Transcript
Use a transcript with less than 10 characters.
Expected: 400 Bad Request with transcript validation error

## Debugging

### View Console Logs

- **Popup**: Right-click on popup → Inspect
- **Background**: Go to `chrome://extensions/` → Click "service worker"
- **Network**: Use the Network tab in popup DevTools to see requests/responses

### Common Issues

1. **CORS errors**: Ensure the API has `chrome-extension://*` in allowed origins
2. **404 errors**: Verify the API endpoint URL is correct
3. **Teacher not found**: Use a valid teacher code (contact API admin)
4. **Network error**: Check internet connection and API server status
5. **Icon warnings**: Icon files are optional for development

## Next Steps

This is a proof of concept for testing the API. To build the full extension:

1. Implement real transcript capture from Google Meet or other sources
2. Add authentication/authorization if required
3. Store teacher credentials securely
4. Add automatic transcript detection and upload
5. Implement retry logic for failed uploads
6. Add user notifications for upload status
7. Create proper extension icons
8. Test thoroughly before production use

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Extension Samples](https://github.com/GoogleChrome/chrome-extensions-samples)
- [Chrome Web Store](https://chrome.google.com/webstore/category/extensions)

## License

MIT License - Feel free to use this as a template for your own extensions.
