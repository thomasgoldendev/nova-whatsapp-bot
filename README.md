<div align="center">

<img src="./assets/logo.jpg" alt="NOVA-MD Logo" width="220" style="border-radius: 20px;"/>

# NOVA-MD

A modular multi-device WhatsApp bot built with Node.js and `@whiskeysockets/baileys`.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)
![Baileys](https://img.shields.io/badge/WhatsApp-Multi--Device-25D366?style=flat-square&logo=whatsapp&logoColor=white)
![License](https://img.shields.io/badge/License-Apache%202.0-00b4d8?style=flat-square)

</div>

---

## Overview

**NOVA-MD** provides a plugin-driven architecture for WhatsApp automation, media handling, group administration, and AI utilities with SQLite/PostgreSQL persistence and `pm2` process management.

## Key Features

- **Group Administration** — Anti-link enforcement, bad-word filtering, welcome/admin event alerts, member management, mute/lock controls, polls, and tag-all.
- **Message & Status Automation** — Anti-delete recovery, anti-view-once forwarding, auto status view/react/reply, auto-reply, and presence controls.
- **Media & Stickers** — Multi-platform audio/video downloading, sticker creation and conversion, and image effects.
- **AI & Utilities** — AI chat and image generation, translation, text-to-speech, Wikipedia lookup, URL shortening, web screenshots, weather, and news.

## Quick Start

### Prerequisites

- Node.js 18+
- `ffmpeg` (for audio/video/sticker processing)

### Installation

```bash
git clone <repository-url>
cd NOVA-MD
npm install
```

### Configuration

Create a `config.env` file in the project root (or set environment variables directly):

```env
SESSION_ID=
PREFIX=.
MODE=public
BOT_NAME=NOVA-MD
OWNER_NAME=
OWNER_NUMBER=
MENU_IMAGE_URL=./assets/logo.jpg
ANTI_DELETE=true
ANTI_LINK=true
AUTO_STATUS_SEEN=true
```

Optional API keys for external plugins:

```env
OPENWEATHER_API_KEY=
NEWS_API_KEY=
NEXORACLE_API_KEY=
FGMODS_API_KEY=
```

### Running

```bash
# Start with pm2
npm start

# Stop / restart
npm stop
npm restart
```

If `SESSION_ID` is not set, the bot will prompt for your phone number in the terminal to authenticate via WhatsApp pairing code.

## Project Structure

```text
├── index.js        # Entrypoint, WhatsApp socket lifecycle, message router
├── command.js      # Command registration registry
├── config.js       # Environment-backed configuration defaults
├── plugins/        # Modular command plugins
├── lib/            # Database, message helpers, anti-delete & group events
├── data/           # Local stores, converters, and state models
└── assets/         # Bot logo and auto-response assets
```

## Disclaimer

This project is an independent open-source tool and is not affiliated with, endorsed by, or connected to WhatsApp or Meta. Use responsibly and in compliance with applicable terms of service.

## License

Licensed under the [Apache License 2.0](./LICENSE).
