# Tab Trade

A Firefox extension that enforces a simple but powerful rule: **Trade 2 tabs for 1 new tab.**

Stop tab sprawl and keep your browser focused by requiring yourself to close 2 tabs before you can open a new one!

## How It Works

- **The Rule**: To open a new tab, you must first close 2 tabs
- **Credits System**: Each closed tab gives you 1 credit. You need 2 credits to open a new tab
- **Smart Exceptions**: When you have 3 or fewer tabs, the rule doesn't apply (you can freely open tabs)
- **Real-time Feedback**: Get notifications when you block or allow new tabs
- **Beautiful UI**: Check your current credits and tab count via the extension popup

## Installation

### Method 1: Temporary Installation (for testing)

1. Open Firefox and navigate to `about:debugging`
2. Click "This Firefox" in the left sidebar
3. Click "Load Temporary Add-on..."
4. Navigate to this extension directory and select the `manifest.json` file
5. The extension is now loaded! (Note: it will be removed when you restart Firefox)

### Method 2: Permanent Installation (unsigned)

Firefox requires extensions to be signed by Mozilla for permanent installation. For personal use:

1. Open Firefox and navigate to `about:config`
2. Search for `xpinstall.signatures.required`
3. Set it to `false` (use Firefox Developer Edition or Firefox Nightly for this)
4. Package the extension:
   ```bash
   cd /path/to/tab-trade
   zip -r tab-trade.zip manifest.json background.js popup.html popup.js icons/
   ```
5. Navigate to `about:addons`
6. Click the gear icon and select "Install Add-on From File..."
7. Select the `tab-trade.zip` file

### Method 3: Developer Edition

Use Firefox Developer Edition or Firefox Nightly, which allow unsigned extensions:

1. Follow Method 1 above
2. The extension will persist across restarts in Developer/Nightly builds

## Usage

### Opening Tabs

1. Start with any number of tabs
2. Close 2 tabs to earn credits
3. Try to open a new tab (Ctrl+T / Cmd+T)
4. If you have 2+ credits, the tab opens and you lose 2 credits
5. If you don't have enough credits, the tab closes immediately with a notification

### Checking Your Credits

Click the Tab Trade icon in your toolbar to see:
- Current number of tabs
- Current credits
- Visual progress bar showing your credit status

### Tips

- **Plan Ahead**: Close tabs you don't need before trying to open new ones
- **Stay Focused**: The extension encourages you to keep only the tabs you actually need
- **Build Credits**: Close multiple tabs at once to build up credits for later
- **Low Tab Count**: When you have 3 or fewer tabs, the rule is suspended so you can build back up

## Features

- Real-time tab tracking
- Credit system with persistent state
- Beautiful gradient popup interface
- Browser notifications for blocked/allowed tabs
- Smart exception handling for low tab counts
- No external dependencies

## How the Math Works

- **Net Effect**: Since you close 2 tabs to open 1, each "trade" reduces your total tab count by 1
- **Starting Fresh**: If you start with many tabs, you'll have 0 credits initially
- **Building Credits**: Close some tabs without opening new ones to build up credits
- **Enforcement Threshold**: Rule only applies when you have 3+ tabs

## Example Scenario

1. You start with 10 tabs (0 credits)
2. You close 3 tabs → Now 7 tabs (3 credits)
3. You try to open a new tab → Success! (6 tabs, 1 credit remaining)
4. You try to open another tab → Blocked! (You need 1 more credit)
5. You close 1 tab → Now 5 tabs (2 credits)
6. You try to open a tab → Success! (4 tabs, 0 credits)

## Technical Details

- **Manifest Version**: 2 (compatible with current Firefox)
- **Permissions**: Only requires `tabs` permission
- **Background Script**: Persistent background page for tab monitoring
- **Storage**: Uses in-memory storage for credits (resets on browser restart)
- **Notifications**: Uses browser notification API for feedback

## Files

- `manifest.json` - Extension configuration
- `background.js` - Core tab trading logic
- `popup.html` - Popup interface
- `popup.js` - Popup functionality
- `icons/` - Extension icons (48px and 96px)

## Development

To modify the extension:

1. Edit the source files
2. If testing with temporary installation, click "Reload" in `about:debugging`
3. Test your changes
4. The credit counter resets when you reload the extension

## Credits Persistence

Currently, credits reset when:
- You restart Firefox
- You reload the extension
- You close all browser windows

To make credits persist, the extension would need to use `browser.storage.local` API.

## License

Free to use and modify!

## Contributing

Feel free to fork and improve this extension. Some ideas for enhancements:

- Persistent credits using browser storage
- Configurable exchange rate (e.g., 3-for-1 instead of 2-for-1)
- Statistics tracking (tabs closed, tabs blocked, etc.)
- Whitelist certain websites
- Time-based credit bonuses
- Dark mode
- Sounds for notifications

---

**Keep your tabs under control. Trade wisely!** ⚖️
