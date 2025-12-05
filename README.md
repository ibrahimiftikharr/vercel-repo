# Recipe Share - Next.js 15 Application

A beautiful, full-featured recipe sharing application built with Next.js 15, showcasing modern web development concepts and optimization techniques.

![Recipe Share](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat&logo=tailwind-css)

## 🚀 Features Implemented

### ✅ Route Handlers with Edge Runtime
- **`/api/search`** - Fast recipe search using Edge Runtime
- **`/api/stats`** - Dashboard statistics with edge caching
- Both endpoints configured with `export const runtime = 'edge'`

### ✅ Server Actions
- **`addRecipe()`** - Add new recipes with form data
- **`likeRecipe()`** - Like recipes with optimistic updates
- **`getRecipes()`** - Fetch all recipes server-side
- **`setUserAuthentication()`** - Handle authentication state
- All actions use `'use server'` directive and `revalidatePath()` for cache invalidation

### ✅ Middleware
- **`middleware.ts`** - Route protection and custom headers
- Authentication check for `/dashboard` route
- Custom headers for tracking and security
- Path matching configuration for optimal performance

### ✅ Image Optimization
- **Next.js Image Component** used throughout:
  - Recipe cards with lazy loading
  - Hero images with priority loading
  - Responsive sizing with `sizes` prop
  - Remote image patterns configured in `next.config.ts`

### ✅ Font Optimization
- Built-in Next.js font optimization
- System fonts with fallbacks for performance

### ✅ Script Optimization
- **Script Component** for analytics
- `strategy="afterInteractive"` for non-blocking load
- Custom analytics tracking implementation

### ✅ Cache Strategy (Router Cache)
- **`export const revalidate = 60`** on main page
- ISR (Incremental Static Regeneration) for recipe pages
- `generateStaticParams()` for pre-rendering popular recipes
- API routes with Cache-Control headers:
  - `public, s-maxage=60, stale-while-revalidate=120`
  - `public, s-maxage=300, stale-while-revalidate=600`

### ✅ Beautiful Styling
- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive design (mobile-first)
- Glassmorphism effects
- Hover states and interactive elements
- Beautiful color scheme (orange/rose gradient theme)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Runtime**: Node.js & Edge Runtime
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
recipe-share/
├── app/
│   ├── actions.ts              # Server Actions
│   ├── page.tsx                # Home page with ISR
│   ├── layout.tsx              # Root layout
│   ├── api/
│   │   ├── search/
│   │   │   └── route.ts        # Edge Runtime search API
│   │   └── stats/
│   │       └── route.ts        # Edge Runtime stats API
│   ├── components/
│   │   ├── RecipeCard.tsx      # Recipe card with Image optimization
│   │   └── SearchBar.tsx       # Search component
│   ├── recipe/
│   │   └── [id]/
│   │       └── page.tsx        # Dynamic recipe page with SSG
│   ├── add-recipe/
│   │   └── page.tsx            # Add recipe form with Server Actions
│   └── dashboard/
│       └── page.tsx            # Protected dashboard (middleware demo)
├── middleware.ts               # Middleware for route protection
├── next.config.ts              # Next.js configuration
├── vercel.json                 # Vercel deployment config
└── package.json

```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd recipe-share
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1: Deploy with Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: Deploy via Git
1. Push your code to GitHub/GitLab/Bitbucket
2. Import the project in [Vercel Dashboard](https://vercel.com/new)
3. Vercel will automatically detect Next.js and deploy

### Option 3: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/recipe-share)

## 🎯 Key Concepts Demonstrated

### 1. Route Handlers (Edge Runtime)
```typescript
// app/api/search/route.ts
export const runtime = 'edge'

export async function GET(request: NextRequest) {
  // Fast edge computation
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=60'
    }
  })
}
```

### 2. Server Actions
```typescript
// app/actions.ts
'use server'

export async function addRecipe(formData: FormData) {
  // Server-side logic
  revalidatePath('/')
  return { success: true }
}
```

### 3. Middleware
```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  // Route protection logic
  if (pathname.startsWith('/dashboard')) {
    // Check authentication
  }
  return NextResponse.next()
}
```

### 4. Image Optimization
```typescript
<Image
  src={recipe.image}
  alt={recipe.title}
  fill
  sizes="(max-width: 768px) 100vw, 33vw"
  loading="lazy"
/>
```

### 5. Cache Strategy
```typescript
// ISR with revalidation
export const revalidate = 60

// Static generation
export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }]
}
```

## 🔧 Configuration Files

### next.config.ts
- Image optimization for external URLs
- Remote patterns for Unsplash images
- Package import optimization

### vercel.json
- Build configuration
- Output directory settings
- Framework detection

## 📱 Pages & Features

1. **Home (`/`)** - Recipe listing with search, ISR enabled
2. **Recipe Detail (`/recipe/[id]`)** - SSG with dynamic params
3. **Add Recipe (`/add-recipe`)** - Form with Server Actions
4. **Dashboard (`/dashboard`)** - Protected route, Edge API integration

## 🎨 Design Highlights

- **Color Palette**: Orange to Rose gradient theme
- **Typography**: Clean, modern font stack
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first design approach
- **Accessibility**: Semantic HTML and ARIA labels

## 📊 Performance Optimizations

- ✅ Edge Runtime for API routes
- ✅ Image lazy loading with Next.js Image
- ✅ Static generation for recipe pages
- ✅ ISR for home page
- ✅ Font optimization
- ✅ Script optimization with proper loading strategy
- ✅ Router caching with revalidation
- ✅ Optimized bundle with tree-shaking

## 🔒 Security Features

- Middleware-based route protection
- Custom security headers
- HTTP-only cookies for authentication
- Input sanitization in Server Actions

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using Next.js 15 - Ready for Vercel deployment!**

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
