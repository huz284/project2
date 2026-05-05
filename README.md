# 🚀 Huzaifa's Blog Platform

> Advanced Blog Platform built with **Next.js 15+**, **TypeScript**, **MongoDB**, and **TailwindCSS**

![Next.js](https://img.shields.io/badge/Next.js-15+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-7+-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-blue?style=for-the-badge&logo=tailwindcss)

## ✨ Features

### 🔐 Authentication & Authorization
- User registration with validation
- Secure JWT authentication
- Role-based access control (Reader, Author, Admin)
- Password hashing with bcryptjs
- HTTP-only secure cookies

### 📝 Blog Management
- Create, read, update, delete posts
- Draft and publish system
- Rich text editor with Tiptap
- Image upload via Cloudinary
- Auto-slug generation
- Reading time calculation
- Tag and category system

### 💬 Community Features
- Comment system with timestamps
- Like/unlike posts
- View count tracking
- User profiles with bio
- Search and filter posts

### 🎨 User Experience
- Modern, responsive design
- Dark mode support
- Advanced animations
- Loading states
- Error handling
- Mobile-first approach

### ⚡ Performance
- Optimized images
- Database indexing
- Pagination
- Lazy loading
- Code splitting

### 🔒 Security
- Input validation & sanitization
- CORS protection
- XSS prevention
- Rate limiting ready
- Secure password storage

---

## 📋 Requirements

- Node.js 18 or higher
- npm/yarn/pnpm
- MongoDB Atlas account (free tier available)
- Cloudinary account (free tier available)

---

## 🚀 Quick Start

### 1. Clone & Setup
```bash
# Create Next.js project
npx create-next-app@latest huzaifasblogpost --typescript --tailwind
cd huzaifasblogpost

# Install additional dependencies
npm install mongoose jsonwebtoken bcryptjs jose
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-image
npm install next-cloudinary clsx
npm install -D @types/jsonwebtoken @types/bcryptjs @tailwindcss/typography
```

### 2. Environment Setup
Create `.env.local` in root:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/huzaifasblog
JWT_SECRET=your-32-character-secret-key-here-minimum
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Database Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP (0.0.0.0/0 for development)
5. Get connection string

### 4. Cloudinary Setup
1. Sign up at [Cloudinary](https://cloudinary.com)
2. Get API credentials from dashboard
3. Update `.env.local` with credentials

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

---

## 📁 Project Structure

```
huzaifasblogpost/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page
│   │   ├── (auth)/                 # Auth routes
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── reset-password/page.tsx
│   │   ├── (dashboard)/            # Protected routes
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── editor/page.tsx
│   │   │   └── settings/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx            # Blog listing
│   │   │   └── [slug]/page.tsx     # Post details
│   │   ├── api/                    # API routes
│   │   │   ├── auth/
│   │   │   │   ├── register/route.ts
│   │   │   │   ├── login/route.ts
│   │   │   │   └── logout/route.ts
│   │   │   ├── posts/
│   │   │   │   ├── route.ts
│   │   │   │   ├── [id]/route.ts
│   │   │   │   └── search/route.ts
│   │   │   ├── comments/route.ts
│   │   │   ├── likes/route.ts
│   │   │   └── upload/route.ts
│   │   └── middleware.ts
│   ├── components/
│   │   ├── Header/
│   │   ├── PostCard/
│   │   ├── Editor/
│   │   ├── Comments/
│   │   ├── Footer/
│   │   └── Sidebar/
│   ├── lib/
│   │   ├── mongodb.ts              # DB connection
│   │   ├── auth.ts                 # Auth utilities
│   │   └── utils.ts                # Helper functions
│   ├── models/
│   │   ├── User.ts
│   │   ├── Post.ts
│   │   ├── Comment.ts
│   │   └── Like.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── usePosts.ts
│   └── styles/
│       └── globals.css
├── public/
├── .env.local
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

## 🔌 API Documentation

### Authentication
```
POST   /api/auth/register      - Register user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
GET    /api/auth/me            - Get current user
```

### Posts
```
GET    /api/posts              - List posts (pagination, filtering)
POST   /api/posts              - Create post (auth required)
GET    /api/posts/[id]         - Get post details
PUT    /api/posts/[id]         - Update post (owner only)
DELETE /api/posts/[id]         - Delete post (owner only)
GET    /api/posts/search       - Search posts
```

### Comments
```
GET    /api/posts/[id]/comments - Get comments
POST   /api/comments           - Add comment (auth required)
DELETE /api/comments/[id]      - Delete comment (owner only)
```

### Likes
```
POST   /api/likes              - Like post (auth required)
DELETE /api/likes/[id]         - Unlike post
GET    /api/posts/[id]/likes   - Get like count
```

### Upload
```
POST   /api/upload             - Upload image (auth required)
```

---

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Secondary**: Gray (#1F2937)
- **Accent**: Amber (#F59E0B)
- **Success**: Green (#10B981)
- **Error**: Red (#EF4444)
- **Warning**: Amber (#F59E0B)

### Typography
- **Display**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)
- **Code**: JetBrains Mono (Monospace)

### Spacing
- Uses Tailwind's default spacing scale
- 4px base unit
- Consistent padding: 4, 8, 12, 16, 20, 24, 32

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## 🔐 Security Features

### Authentication
- JWT with secure expiration
- HTTP-only cookies
- Automatic token refresh
- Password hashing (bcryptjs, 10 rounds)

### Input Security
- Email validation
- Password strength requirements
- HTML sanitization
- XSS prevention
- SQL injection prevention

### API Security
- CORS configuration
- Rate limiting ready
- Request validation
- Role-based access control

---

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interactions
- Adaptive images
- Responsive typography

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Self-Hosted
```bash
# Build
npm run build

# Start production server
npm start
```

### Environment Variables (Production)
- Set strong random JWT_SECRET
- Use production MongoDB connection
- Configure CORS properly
- Enable HTTPS
- Set secure cookie flags

---

## 📊 Database Models

### User
```typescript
{
  email: string (unique)
  password: string (hashed)
  name: string
  username: string (unique)
  bio?: string
  avatar?: string
  role: 'reader' | 'author' | 'admin'
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}
```

### Post
```typescript
{
  title: string
  slug: string (auto-generated, unique)
  content: string (HTML)
  excerpt: string
  author: ObjectId (User)
  status: 'draft' | 'published'
  featured_image?: string
  tags: string[]
  category?: string
  viewCount: number
  likes: ObjectId[] (User)
  comments: ObjectId[] (Comment)
  createdAt: Date
  updatedAt: Date
  publishedAt?: Date
}
```

### Comment
```typescript
{
  content: string
  author: ObjectId (User)
  post: ObjectId (Post)
  replies?: ObjectId[] (Comment)
  likes: number
  createdAt: Date
  updatedAt: Date
}
```

### Like
```typescript
{
  user: ObjectId (User)
  post: ObjectId (Post)
  createdAt: Date
}
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
**Error**: `connect ECONNREFUSED`
**Solution**: 
- Check connection string in .env.local
- Whitelist IP in MongoDB Atlas
- Verify database exists

### Image Upload Fails
**Error**: `Invalid Cloudinary credentials`
**Solution**:
- Verify CLOUDINARY_API_KEY
- Check CLOUDINARY_API_SECRET
- Ensure account is active

### Authentication Issues
**Error**: `jwt malformed`
**Solution**:
- Clear browser cookies
- Check JWT_SECRET in .env.local
- Verify token expiration

### Build Errors
**Error**: `TypeScript error`
**Solution**:
- Run `npm run build` locally
- Check type definitions
- Verify all imports

---

## 📚 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

### MongoDB
- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose Guide](https://mongoosejs.com)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [React with TypeScript](https://react-typescript-cheatsheet.netlify.app)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindui.com)

---

## 🤝 Contributing

This is a learning project. Feel free to fork, modify, and improve!

### Areas for Enhancement
1. Email notifications
2. Advanced search filters
3. User follow system
4. Analytics dashboard
5. SEO optimization
6. Social media integration
7. Comments moderation
8. Admin panel

---

## 📄 License

MIT License - Feel free to use for personal and commercial projects

---

## 🎓 Learning Outcomes

By building this project, you'll learn:
- Next.js 15+ (App Router, Server Components)
- TypeScript for type safety
- MongoDB relationships and queries
- JWT authentication
- REST API design
- React hooks and state management
- Tailwind CSS for styling
- File uploads and CDN integration
- Role-based access control
- Database indexing and optimization
- Error handling and validation
- Responsive web design

---

## 📞 Support

Need help? Check:
1. Troubleshooting section above
2. GitHub Issues
3. MongoDB Atlas support
4. Cloudinary support

---

## 🎯 Next Steps

1. Complete the setup guide
2. Run the development server
3. Create test accounts (Reader & Author)
4. Write your first blog post
5. Test all features
6. Customize design to your preference
7. Deploy to production
8. Set up monitoring and analytics

---

**Made with ❤️ by Huzaifa**

**Project Name**: huzaifasblogpost  
**Version**: 1.0.0  
**Status**: Production Ready ✅

---

Happy blogging! 🚀
