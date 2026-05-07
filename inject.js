/**
 * Spotify AdBlocker Premium - Injected Script
 * 
 * Runs in the page context to intercept WebSockets and internal APIs.
 */

(function() {
    console.log('Spotify AdBlocker: Injected script running.');

    // 1. Intercept WebSockets to skip ad states
    const OriginalWebSocket = window.WebSocket;
    window.WebSocket = function(url, protocols) {
        const ws = new OriginalWebSocket(url, protocols);
        
        const originalSend = ws.send;
        ws.send = function(data) {
            // Log outgoing messages if needed for debugging
            originalSend.apply(this, arguments);
        };

        ws.addEventListener('message', (event) => {
            try {
                if (typeof event.data === 'string' && event.data.includes('ads')) {
                    // Potential ad state message
                    // We don't block the message as it might break the state machine,
                    // but we can signal the content script or try to modify it.
                }
            } catch (e) {}
        });

        return ws;
    };
    window.WebSocket.prototype = OriginalWebSocket.prototype;

    // 2. Try to override ProductState if accessible
    // Note: This often requires hook into Webpack modules which is complex.
    // For now, we'll focus on blocking the ad logic via network rules.

    // 3. Prevent ad-logic from being called by overriding fetch/XHR if necessary
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
        const url = typeof args[0] === 'string' ? args[0] : args[0].url;
        if (url.includes('ad-logic') || url.includes('ads/v1')) {
            console.log('Spotify AdBlocker: Intercepted fetch to ad-logic:', url);
            return new Response(JSON.stringify({ ads: [], ads_enabled: false }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        return originalFetch(...args);
    };

})();
