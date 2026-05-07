const defaultFilters = [
  "*://*.googlesyndication.com/*",
  "*://*.google-analytics.com/*",
  "*://*.doubleclick.net/*",
  "*://partner.googleadservices.com/*",
  "*://*.adbrite.com/*",
  "*://*.exponential.com/*",
  // Spotify Specific Ad Domains
  "*://spclient.wg.spotify.com/ads/*",
  "*://spclient.wg.spotify.com/ad-logic/*",
  "*://spclient.wg.spotify.com/state/v1/ad-logic/*",
  "*://ads-fa.spotify.com/*",
  "*://audio-ak-spotify-com.akamaized.net/*",
  "*://heads-fa-spotify-com.akamaized.net/*",
  "*://pagead2.googlesyndication.com/*",
  "*://tpc.googlesyndication.com/*"
];

// Convert filters into declarativeNetRequest rules
const rules = defaultFilters.map((filter, index) => ({
  id: index + 1,
  priority: 1,
  action: { type: "block" },
  condition: {
    urlFilter: filter,
    resourceTypes: [
      "main_frame",
      "sub_frame",
      "stylesheet",
      "script",
      "image",
      "font",
      "object",
      "xmlhttprequest",
      "ping",
      "csp_report",
      "media",
      "websocket",
      "other",
    ],
  },
}));

chrome.runtime.onInstalled.addListener(() => {
  console.log("Spotify AdBlocker: Initializing rules...");

  chrome.declarativeNetRequest.updateDynamicRules(
    {
      removeRuleIds: rules.map((r) => r.id),
      addRules: rules,
    },
    () => {
      if (chrome.runtime.lastError) {
        console.error(
          "Spotify AdBlocker Error updating rules:",
          chrome.runtime.lastError,
        );
      } else {
        console.log(
          "Spotify AdBlocker: Successfully initialized %d rules.",
          rules.length,
        );
      }
    },
  );
});

// This event fires when a rule is matched.
chrome.declarativeNetRequest.onRuleMatchedDebug?.addListener((info) => {
  const { request, rule } = info;
  console.log(`[Spotify AdBlocker] BLOCKED request: ${request.url}`);
});
