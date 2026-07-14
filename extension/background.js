let activeStartTime = null;
let activeDomain = null;

// Focus session state
let focusSession = null;

// Distracting sites list
const distractingSites = ["youtube.com", "instagram.com", "facebook.com", "tinder.com", "spotify.com"];

// Extract clean domain
function extractDomain(url) {
  try {
    const hostname = new URL(url).hostname;
    return hostname.replace('www.', '');
  } catch (e) {
    return null;
  }
}

// Track tab activation
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  handleTabSwitch(tab.url);
});

// Track URL updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.url) {
    handleTabSwitch(changeInfo.url);
  }
});

// Track window focus
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    handleTabSwitch(null); // left browser
  } else {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) handleTabSwitch(tabs[0].url);
    });
  }
});

// Handle switching sites/tabs
function handleTabSwitch(newUrl) {
  const now = Date.now();
  if (activeDomain && activeStartTime) {
    const timeSpent = now - activeStartTime;
    sendLogToBackend(activeDomain, timeSpent);
  }
  activeStartTime = newUrl ? now : null;
  activeDomain = newUrl ? extractDomain(newUrl) : null;
}

// Send log to backend
function sendLogToBackend(site, timeSpent) {
  if (!site || !timeSpent) return;
  fetch('http://localhost:5000/api/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ site, timeSpent })
  })
    .then(res => {
      if (!res.ok) throw new Error('Failed to log');
      console.log(`✅ Logged ${site}: ${Math.round(timeSpent / 1000)}s`);
    })
    .catch(err => console.error('❌ Error logging:', err.message));
}

// Listen for messages
chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  if (msg.type === "START_FOCUS") {
    const now = Date.now();
    focusSession = {
      site: msg.site.replace('www.', ''),
      endTime: now + msg.duration * 60 * 1000
    };
    console.log(`⏳ Focus session started on ${focusSession.site} for ${msg.duration} min`);

    // Remove old, then add new blocking rules
    const ruleIds = distractingSites.map((_, idx) => 1000 + idx);
    const newRules = distractingSites.map((site, idx) => ({
      id: 1000 + idx,
      priority: 1,
      action: { type: "redirect", redirect: { extensionPath: "/blocked.html" } },
      condition: { urlFilter: `||${site}^`, resourceTypes: ["main_frame"] }
    }));
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: ruleIds,
      addRules: newRules
    });
    sendResponse({ status: "ok" });
  }
  else if (msg.type === "STOP_FOCUS") {
    focusSession = null;
    const ruleIds = distractingSites.map((_, idx) => 1000 + idx);
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: ruleIds,
      addRules: []
    });
    console.log('🛑 Focus session ended, blocking removed.');
    sendResponse({ status: "ok" });
  }
  else if (msg.type === "GET_FOCUS_SITE") {
    console.log("📩 GET_FOCUS_SITE requested. Current session:", focusSession);
    sendResponse({ site: focusSession ? focusSession.site : null });
  }
});

// Show daily popup once per day
chrome.runtime.onStartup.addListener(() => {
  const today = new Date().toISOString().slice(0, 10);
  chrome.storage.local.get("lastDailyPopup", (data) => {
    if (data.lastDailyPopup !== today) {
      chrome.tabs.create({ url: chrome.runtime.getURL("dailyPopup.html") });
      chrome.storage.local.set({ lastDailyPopup: today });
    }
  });
});


