// Tab Trade - Background Script
// Trade 2 tabs for 1 new tab to keep your browser clean!

let tabCredits = 0; // Number of tabs closed (credits earned)
const TABS_REQUIRED = 2; // Number of tabs you need to close to open a new one
const MIN_TABS_FOR_ENFORCEMENT = 3; // Don't enforce the rule when you have fewer than this many tabs

// Track tab creation
browser.tabs.onCreated.addListener(async (tab) => {
  // Get all tabs to check current count
  const allTabs = await browser.tabs.query({ currentWindow: true });
  const tabCount = allTabs.length;

  console.log(`[Tab Trade] New tab created. Current count: ${tabCount}, Credits: ${tabCredits}`);

  // Only enforce the rule if we have enough tabs
  if (tabCount <= MIN_TABS_FOR_ENFORCEMENT) {
    console.log(`[Tab Trade] Not enforcing rule - only ${tabCount} tabs`);
    return;
  }

  // Check if user has enough credits to open a new tab
  if (tabCredits >= TABS_REQUIRED) {
    // User has earned the right to open this tab
    tabCredits -= TABS_REQUIRED;
    console.log(`[Tab Trade] Tab allowed! Credits remaining: ${tabCredits}`);

    browser.notifications.create({
      type: "basic",
      iconUrl: browser.runtime.getURL("icons/icon-48.png"),
      title: "Tab Trade",
      message: `New tab opened! You traded ${TABS_REQUIRED} closed tabs. Credits remaining: ${tabCredits}`
    });
  } else {
    // Not enough credits - close the new tab
    const creditsNeeded = TABS_REQUIRED - tabCredits;
    console.log(`[Tab Trade] Not enough credits! Closing new tab. Need ${creditsNeeded} more.`);

    // Close the newly created tab
    browser.tabs.remove(tab.id);

    // Show notification
    browser.notifications.create({
      type: "basic",
      iconUrl: browser.runtime.getURL("icons/icon-48.png"),
      title: "Tab Trade - Tab Blocked!",
      message: `You need to close ${creditsNeeded} more tab${creditsNeeded > 1 ? 's' : ''} before opening a new one. (${tabCredits}/${TABS_REQUIRED} credits)`
    });
  }
});

// Track tab closure to give credits
browser.tabs.onRemoved.addListener(async (tabId, removeInfo) => {
  // Don't count credits if the window is closing
  if (removeInfo.isWindowClosing) {
    return;
  }

  // Get remaining tab count
  const allTabs = await browser.tabs.query({ currentWindow: true });
  const tabCount = allTabs.length;

  // Only award credits if we have enough tabs for enforcement
  if (tabCount >= MIN_TABS_FOR_ENFORCEMENT - 1) {
    tabCredits++;
    console.log(`[Tab Trade] Tab closed. Credits earned: ${tabCredits}`);
  }
});

// Listen for messages from popup
browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getStats") {
    browser.tabs.query({ currentWindow: true }).then(tabs => {
      sendResponse({
        tabCount: tabs.length,
        credits: tabCredits,
        creditsRequired: TABS_REQUIRED
      });
    });
    return true; // Keep the message channel open for async response
  }
});

console.log("[Tab Trade] Extension loaded!");
