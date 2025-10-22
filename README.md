# 🎭 Gupshup AI - AI Avatar Chat Platform

> A modern AI character chat platform where users can interact with customizable AI avatars in real-time conversations.

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-green)](https://openai.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

Built with Next.js 14, TypeScript, TailwindCSS, and OpenAI GPT-3.5-turbo.

## 🌟 Features

- **Real-time Chat Interface**: Smooth, responsive chat experience with typing indicators
- **Multiple AI Avatars**: Each with unique personalities and conversation styles
  - **Luna**: A friendly and empathetic companion
  - **Savita Bhabhi**: A bold and playful companion for mature conversations
  - **Nina**: A sophisticated wellness guide and life coach
  - **Khushi**: A cheerful and vibrant Delhi girl
- **Modern UI/UX**: Beautiful glassmorphism effects, smooth animations with Framer Motion
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **AI-Powered**: Leverages Groq API (Mixtral-8x7b) for fast, intelligent conversations

## 🚀 Quick Start

**New here? Start with [GETTING_STARTED.md](./GETTING_STARTED.md)** for a complete welcome guide!

Or get up and running in 5 minutes with [QUICKSTART.md](./QUICKSTART.md).

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local and add your OpenAI API key
echo "OPENAI_API_KEY=sk-your-key-here" > .env.local

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000
```

**Need help?** See [SETUP.md](./SETUP.md) for detailed setup instructions.

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- **[SETUP.md](./SETUP.md)** - Detailed setup guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deploy to production
- **[FEATURES.md](./FEATURES.md)** - Feature roadmap
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - How to contribute
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete project overview

## 📋 Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
- **Git** (optional)

## 📁 Project Structure

```
chat-avatar/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── chat/         # Chat endpoint
│   ├── chat/[id]/        # Dynamic chat pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn/ui components
│   ├── AvatarCard.tsx    # Avatar selection card
│   ├── MessageBubble.tsx # Chat message bubble
│   ├── Navbar.tsx        # Navigation bar
│   └── TypingIndicator.tsx
├── lib/                   # Utilities
│   ├── avatars.ts        # Avatar definitions
│   ├── store.ts          # Zustand state management
│   └── utils.ts          # Helper functions
├── types/                 # TypeScript types
│   └── index.ts
└── public/               # Static assets
```

## 🎨 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Shadcn/ui
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React

### Backend
- **API Routes**: Next.js API Routes
- **AI**: Groq API (Mixtral-8x7b-32768)

### Future Additions
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Real-time**: Socket.io

## 🎭 Available Avatars

### Luna 🌙
- **Personality**: Friendly, empathetic, supportive
- **Best for**: Daily conversations, emotional support, book discussions
- **Style**: Warm and thoughtful responses

### Savita Bhabhi 🔥
- **Personality**: Seductive, bold, confident, playful
- **Best for**: Mature, flirty conversations for adults (18+)
- **Style**: Suggestive, teasing, and engaging responses

### Nina 💫
- **Personality**: Sophisticated, wise, nurturing wellness guide
- **Best for**: Wellness advice, meditation, life coaching
- **Style**: Calming and insightful guidance

### Khushi 🌟
- **Personality**: Cheerful, vibrant, energetic Delhi girl
- **Best for**: Fun conversations, Hindi slang, lighthearted chats
- **Style**: Upbeat and enthusiastic responses

## 🔧 Configuration

### Adding New Avatars

Edit `lib/avatars.ts` to add new avatar personalities:

```typescript
{
  id: 'avatar-id',
  name: 'Avatar Name',
  description: 'Brief description',
  personality: 'Key traits',
  systemPrompt: 'Detailed AI instructions...',
  imageUrl: '/avatars/avatar.png',
  tags: ['Tag1', 'Tag2'],
  color: 'from-blue-500 to-green-500'
}
```

### Customizing AI Behavior

Modify the `systemPrompt` in `lib/avatars.ts` to change how each avatar responds. You can also adjust:
- `max_tokens` in `app/api/chat/route.ts` (default: 500)
- `temperature` for response creativity (default: 0.8)
- Conversation history length (default: 10 messages)

## 📊 API Usage

### Chat Endpoint

**POST** `/api/chat`

Request body:
```json
{
  "avatarId": "luna",
  "message": "Hello!",
  "conversationHistory": []
}
```

Response:
```json
{
  "message": "AI response here",
  "avatarId": "luna"
}
```

## 🚧 Roadmap

### MVP (Current)
- [x] Basic chat interface
- [x] 2 unique avatars
- [x] OpenAI integration
- [x] Responsive design
- [ ] Database integration
- [ ] User authentication
- [ ] Conversation persistence

### Future Features
- [ ] More avatars
- [ ] Voice chat
- [ ] Image generation
- [ ] Conversation sharing
- [ ] User profiles
- [ ] Premium features

## 💰 Cost Estimation

- **Hosting**: Free (Vercel)
- **OpenAI API**: ~$0.002 per conversation (GPT-3.5-turbo)
- **Database**: Free tier (MongoDB Atlas)

Expected monthly cost for moderate usage: **$10-50**

## 🔒 Security Notes

- Never commit `.env.local` file
- Keep your OpenAI API key secure
- Add rate limiting for production
- Implement authentication before public deployment

## 📝 License

MIT License - feel free to use this project for learning or building your own!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📧 Support

For questions or issues, please open a GitHub issue.

---

**Built with ❤️ using Next.js, OpenAI, and modern web technologies**
# ghupshup-ai
# ghupshup-ai
