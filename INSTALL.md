# 🚀 Installation & Quick Start

## Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account
- Cloudinary account

## Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

### 3. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## Environment Variables Required
- MONGODB_URI
- JWT_SECRET
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET

## Documentation
- `README.md` - Full documentation
- `docs/CHECKLIST.md` - Implementation checklist
- `docs/implementation-guide.md` - Detailed guide
- `docs/huzaifasblogpost-setup.md` - Setup guide

## Project Structure
```
huzaifasblogproject/
├── src/
│   ├── app/          - Next.js pages & API routes
│   ├── components/   - React components
│   ├── lib/          - Utilities & helpers
│   ├── models/       - MongoDB schemas
│   ├── hooks/        - Custom React hooks
│   └── styles/       - Global CSS
├── docs/             - Documentation
├── package.json
└── tsconfig.json
```

## Features
✅ Authentication (JWT)
✅ Blog posts (CRUD)
✅ Rich text editor (Tiptap)
✅ Comments & likes
✅ Image uploads (Cloudinary)
✅ Search functionality
✅ Dark mode
✅ Responsive design

## Production Build
```bash
npm run build
npm start
```

Happy coding! 🎉
