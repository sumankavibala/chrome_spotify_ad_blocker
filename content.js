/**
 * Spotify AdBlocker Premium - Content Script
 * 
 * Logic:
 * 1. Hide ad-related UI elements via CSS.
 * 2. Monitor player state for ad indicators.
 * 3. Mute volume during ads.
 * 4. Auto-skip ads when possible.
 */

(function() {
    console.log('Spotify AdBlocker: Content script loaded.');

    /**
     * Inject script into page context
     */
    function injectScript() {
        const script = document.createElement('script');
        script.src = chrome.runtime.getURL('inject.js');
        script.onload = function() {
            this.remove();
        };
        (document.head || document.documentElement).appendChild(script);
    }

    injectScript();

    const AD_SELECTORS = [
        '[data-testid="track-info-advertiser"]',
        '[data-testid="ad-indicator"]',
        '[aria-label="Advertisement"]',
        '.main-leaderboardComponent-container',
        '.sponsor-container',
        'div[data-testid*="hpto"]',
        '[aria-label="Upgrade to Premium"]',
        '.main-topBar-UpgradeButton'
    ];

    const SKIP_BUTTON_SELECTOR = '[data-testid="control-button-skip-forward"]';
    const AUDIO_ELEMENT_SELECTOR = 'audio';

    let isMutedByBlocker = false;
    let originalVolume = 1;

    /**
     * Inject CSS to hide ad elements
     */
    function injectStyles() {
        const style = document.createElement('style');
        style.innerHTML = `
            ${AD_SELECTORS.join(', ')} {
                display: none !important;
                visibility: hidden !important;
                height: 0 !important;
                overflow: hidden !important;
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Check if an ad is currently playing
     */
    function isAdPlaying() {
        // Check for advertiser info or ad indicators
        const advertiserInfo = document.querySelector('[data-testid="track-info-advertiser"]');
        const adIndicator = document.querySelector('[data-testid="ad-indicator"]');
        const adLabel = document.querySelector('[aria-label="Advertisement"]');
        
        // Also check track name for "Advertisement"
        const trackName = document.querySelector('[data-testid="now-playing-widget"]')?.innerText || '';
        
        return !!(advertiserInfo || adIndicator || adLabel || trackName.toLowerCase().includes('advertisement'));
    }

    /**
     * Handle Ad Playback
     */
    function handleAds() {
        const playingAd = isAdPlaying();
        const audio = document.querySelector(AUDIO_ELEMENT_SELECTOR);

        if (playingAd) {
            console.log('Spotify AdBlocker: Ad detected!');
            
            // 1. Mute
            if (audio && !audio.muted) {
                console.log('Spotify AdBlocker: Muting ad...');
                audio.muted = true;
                isMutedByBlocker = true;
            }

            // 2. Skip Forward
            const skipButton = document.querySelector(SKIP_BUTTON_SELECTOR);
            if (skipButton) {
                console.log('Spotify AdBlocker: Skipping ad...');
                skipButton.click();
            }

            // 3. Fast Forward logic (if skip didn't work immediately)
            if (audio && audio.duration > 0) {
                audio.currentTime = audio.duration - 0.1;
            }
        } else {
            // Unmute if previously muted by blocker
            if (isMutedByBlocker && audio) {
                console.log('Spotify AdBlocker: Ad finished, unmuting...');
                audio.muted = false;
                isMutedByBlocker = false;
            }
        }
    }

    /**
     * Initialize Observer
     */
    function init() {
        injectStyles();

        // Use MutationObserver to watch for changes in the player area
        const observer = new MutationObserver(() => {
            handleAds();
        });

        // Watch the body for any changes (needed because Spotify is a dynamic SPA)
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-label', 'data-testid']
        });

        // Also run on an interval as a fallback
        setInterval(handleAds, 500);
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
