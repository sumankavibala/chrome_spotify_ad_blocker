# 🎵 Spotify AdBlocker Premium

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.2-blue.svg)](https://github.com/sumankavibala/chrome_spotify_ad_blocker)
[![Platform](https://img.shields.io/badge/platform-Chrome%20|%20Edge%20|%20Brave-lightgrey.svg)](https://github.com/sumankavibala/chrome_spotify_ad_blocker)

A lightweight, powerful Chrome extension designed to provide a premium, ad-free experience on the Spotify Web Player and PWA. No more interruptions, just pure music.

---

## ✨ Features

- **🚫 Advanced Network Blocking:** Intercepts and blocks ad-related requests before they even load using Manifest V3's `declarativeNetRequest`.
- **🔇 Intelligent Muting:** Automatically mutes the volume if an advertisement starts playing, ensuring your listening flow isn't disrupted.
- **⏭️ Auto-Skip:** Instantly attempts to skip audio/video ads to get back to your playlist faster.
- **🎨 Clean UI:** Automatically hides "Upgrade to Premium" buttons, banners, and other ad-related clutter from the interface.
- **⚡ Performance Optimized:** Built with Manifest V3 for better security, privacy, and minimal impact on browser performance.

---

## 🚀 How to Use

### Installation

Since this is a developer version, follow these steps to install it in your browser:

1.  **Download the Extension:**
    - Clone this repository or download the ZIP file and extract it to a folder on your computer.
2.  **Open Extensions Page:**
    - Open Google Chrome (or any Chromium-based browser like Edge or Brave).
    - Navigate to `chrome://extensions/`.
3.  **Enable Developer Mode:**
    - Toggle the **Developer mode** switch in the top-right corner.
4.  **Load the Extension:**
    - Click the **Load unpacked** button.
    - Select the folder where you extracted/cloned this repository.
5.  **Pin it (Optional):**
    - Click the puzzle icon in your toolbar and pin "Spotify AdBlocker Premium" for easy access.

### Usage

Once installed, there is nothing more you need to do! 

1.  Go to [open.spotify.com](https://open.spotify.com).
2.  Log in to your account.
3.  Start playing music. The extension will automatically handle ads in the background.

---

## 🛠️ How it Works

The extension operates on three layers:
1.  **Network Layer (`background.js`):** Uses a pre-defined list of ad-serving domains (Doubleclick, Google Ads, etc.) and Spotify-specific ad endpoints to block traffic.
2.  **Style Layer (`content.js`):** Injects custom CSS to hide visual advertisements and "Go Premium" prompts.
3.  **Behavioral Layer (`content.js` & `inject.js`):** Monitors the Spotify player state. If an ad is detected, it mutes the audio and simulates a "Skip Forward" action.

---

## 🛡️ Privacy & Security

- **No Data Collection:** This extension does not collect, store, or transmit any user data.
- **Manifest V3:** Complies with the latest Chrome extension standards for better privacy and security.
- **Open Source:** Transparent code that anyone can audit.

---

## 🤝 Contributing

Contributions are welcome! If you find a bug or have a feature suggestion, feel free to open an issue or submit a pull request.

---

## ⚖️ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Disclaimer: This project is for educational purposes only. If you enjoy Spotify, consider supporting the artists by subscribing to Spotify Premium.*
