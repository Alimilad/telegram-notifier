# Telegram Notifier - Cloudflare Worker

A lightweight Telegram notification service built as a Cloudflare Worker using the Hono framework. This service allows you to send messages to Telegram chats through a simple HTTP API.

## 🚫 Bypassing Telegram Filtering in Iran

This project is specifically designed to help users in Iran bypass Telegram filtering restrictions. Due to Telegram being blocked in Iran, direct API calls to `api.telegram.org` often fail from local environments or servers hosted in Iran.

### How it Works

By deploying this service on Cloudflare Workers (which runs on Cloudflare's global edge network), you can:

- **Send Telegram messages from local development environments** that are blocked from accessing Telegram's API
- **Use Telegram notifications in Iranian-hosted projects** without VPN or proxy requirements
- **Relay messages through Cloudflare's infrastructure** which has unrestricted access to Telegram's servers

### Use Cases

- Local development environments where Telegram is filtered
- Iranian-hosted servers that need Telegram notifications
- CI/CD pipelines running in restricted networks
- Applications that need reliable Telegram integration in Iran

> **Note**: This service acts as a proxy/relay between your application and Telegram's API, helping you maintain communication with Telegram services despite regional restrictions.

## Features

- 🚀 **Fast & Lightweight**: Built on Cloudflare Workers edge network
- 📱 **Telegram Integration**: Send messages to any Telegram chat
- 🔧 **Flexible API**: Supports both GET and POST requests
- 📝 **Parse Mode Support**: Supports different Telegram parse modes (Markdown, HTML)
- 🌐 **Edge Computing**: Deploy globally with Cloudflare's edge network

## API Usage

### Endpoint

```
POST/GET /:year?/:month?/:day?
```

The URL parameters are optional and can be used for routing or logging purposes.

### Request Body (JSON)

```json
{
  "BotId": "YOUR_TELEGRAM_BOT_TOKEN",
  "ChatId": "TARGET_CHAT_ID",
  "Message": "Your message content here",
  "ParseMode": "Markdown" // Optional: "Markdown", "HTML", or omit
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `BotId` | string | Yes | Your Telegram bot token |
| `ChatId` | string | Yes | Target chat ID (can be user ID, group ID, or channel username) |
| `Message` | string | Yes | The message content to send |
| `ParseMode` | string | No | Message parse mode: "Markdown", "HTML", or omit for plain text |

### Example Usage

#### cURL
```bash
curl -X POST https://your-worker.your-subdomain.workers.dev/ \
  -H "Content-Type: application/json" \
  -d '{
    "BotId": "1234567890:ABCdefGHIjklMNOpqrsTUVwxyz",
    "ChatId": "-1001234567890",
    "Message": "Hello from Cloudflare Worker! 🚀",
    "ParseMode": "Markdown"
  }'
```

#### JavaScript
```javascript
const response = await fetch('https://your-worker.your-subdomain.workers.dev/', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    BotId: '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz',
    ChatId: '-1001234567890',
    Message: 'Hello from Cloudflare Worker! 🚀',
    ParseMode: 'Markdown'
  })
});

const result = await response.json();
console.log(result); // { status: 'OK' }
```

## Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Cloudflare account
- Wrangler CLI

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd cloudflare-worker
```

2. Install dependencies:
```bash
npm install
```

3. Install Wrangler CLI globally:
```bash
npm install -g wrangler
```

4. Login to Cloudflare:
```bash
wrangler login
```

### Development

Run the worker locally for development:

```bash
npm run dev
```

This will start the development server at `http://localhost:8787`

### Deployment

Deploy to Cloudflare Workers:

```bash
npm run deploy
```

## Project Structure

```
cloudflare-worker/
├── src/
│   ├── index.js          # Main worker entry point
│   └── services/
│       └── digi.js       # Telegram notification service
├── package.json          # Dependencies and scripts
├── wrangler.toml         # Cloudflare Worker configuration
└── README.md            # This file
```

## Getting Your Telegram Bot Token

1. Message [@BotFather](https://t.me/botfather) on Telegram
2. Create a new bot with `/newbot`
3. Follow the instructions to get your bot token
4. Use the token as the `BotId` in your requests

## Getting Chat ID

### For Personal Chats
1. Message your bot
2. Visit: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for the `chat.id` in the response

### For Groups/Channels
1. Add your bot to the group/channel
2. Make the bot an admin (for channels)
3. Use the same API endpoint above to get the chat ID

## Error Handling

The service returns appropriate HTTP status codes:

- `200 OK`: Message sent successfully
- `500 Internal Server Error`: Error occurred (check error message)

Example error response:
```json
{
  "error": "ارسال پیام به تلگرام با مشکل مواجه شد"
}
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
