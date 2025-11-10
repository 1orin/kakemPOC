# KakemPOC Chrome Extension

A Chrome extension proof of concept with a complete structure including popup, background service worker, and content scripts.

## Features

- Modern Manifest V3 architecture
- Popup interface with interactive controls
- Background service worker for persistent logic
- Content script for page interaction
- Chrome storage integration
- Clean, responsive UI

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

## Usage

### Popup Interface

Click the extension icon to open the popup, which provides:

- **Perform Action**: Sends a message to the content script to display a banner on the current page
- **Clear Data**: Clears all stored data in Chrome storage
- **Input Field**: Save and retrieve data using Chrome's sync storage
- **Status Display**: Shows the current status of operations

### Content Script

The content script runs automatically on all web pages and:
- Listens for messages from the popup
- Can interact with the page DOM
- Displays banners and notifications on the page
- Monitors page events

### Background Service Worker

Runs persistently in the background and:
- Handles extension installation events
- Manages messages between different parts of the extension
- Monitors tab updates
- Stores and retrieves data

## Development

### Modifying the Extension

1. Edit the relevant files (`popup.js`, `content.js`, `background.js`, etc.)
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Key Files

- **manifest.json**: Configure permissions, scripts, and extension metadata
- **popup.js**: Add popup interaction logic
- **content.js**: Add page manipulation and monitoring features
- **background.js**: Add background processing and event handlers
- **styles.css**: Customize the popup appearance

### Permissions

Current permissions in `manifest.json`:
- `activeTab`: Access to the currently active tab
- `storage`: Chrome storage API for data persistence

Add more permissions as needed for your use case.

## Common Customizations

### Add New Permissions

Edit `manifest.json` and add to the `permissions` array:
```json
"permissions": [
  "activeTab",
  "storage",
  "notifications",  // Add notification support
  "tabs"            // Add full tab access
]
```

### Change Content Script Matching

Edit `manifest.json` to run content scripts on specific sites:
```json
"content_scripts": [
  {
    "matches": ["https://example.com/*"],
    "js": ["content.js"]
  }
]
```

### Add Additional Scripts

Edit `manifest.json` to include more JavaScript files:
```json
"content_scripts": [
  {
    "matches": ["<all_urls>"],
    "js": ["content.js", "utils.js", "helper.js"]
  }
]
```

## Debugging

### View Console Logs

- **Popup**: Right-click on popup → Inspect
- **Background**: Go to `chrome://extensions/` → Click "service worker" under your extension
- **Content Script**: Open DevTools on any webpage (F12) → Console tab

### Common Issues

1. **Extension not loading**: Check `manifest.json` for syntax errors
2. **Content script not running**: Check the `matches` pattern in manifest
3. **Permission errors**: Add required permissions to `manifest.json`
4. **Icon warnings**: Add icon files to the `icons/` directory

## Publishing

To publish to the Chrome Web Store:

1. Add proper icons (16x16, 48x48, 128x128)
2. Update extension name, description, and version in `manifest.json`
3. Create promotional images and screenshots
4. Zip the extension directory (excluding `.git` and other dev files)
5. Upload to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
6. Pay the one-time developer fee ($5)
7. Fill out the store listing
8. Submit for review

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome Extension Samples](https://github.com/GoogleChrome/chrome-extensions-samples)
- [Chrome Web Store](https://chrome.google.com/webstore/category/extensions)

## License

MIT License - Feel free to use this as a template for your own extensions.
