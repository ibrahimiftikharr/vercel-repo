import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { getRecipes } from './actions'
import RecipeCard from './components/RecipeCard'
import SearchBar from './components/SearchBar'

// Enable Router Cache with revalidation
export const revalidate = 60 // Revalidate every 60 seconds

// Optimize fonts
export const metadata = {
  title: 'Recipe Share - Delicious Recipes from Around the World',
  description: 'Discover and share amazing recipes with our community',
}

export default async function Home() {
  const recipes = await getRecipes()

  return (
    <>
      {/* Script optimization - Load analytics in the background */}
      <Script
        id="analytics-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            console.log('Recipe Share Analytics initialized');
            window.recipeAnalytics = { 
              pageView: () => console.log('Page viewed'),
              trackRecipe: (id) => console.log('Recipe viewed:', id)
            };
          `
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-orange-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <Link href="/" className="flex items-center space-x-3 group">
                {/* Optimized logo image */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <span className="text-2xl">🍳</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                    Recipe Share
                  </h1>
                  <p className="text-xs text-gray-500">Delicious recipes await</p>
                </div>
              </Link>

              <nav className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                  Home
                </Link>
                <Link href="/add-recipe" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                  Add Recipe
                </Link>
                <Link href="/dashboard" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                  Dashboard
                </Link>
                <Link 
                  href="/add-recipe" 
                  className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all font-medium"
                >
                  Share Recipe
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-100/40 to-rose-100/40" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Discover Amazing
                <span className="block bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                  Recipes
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                Share your culinary creations and explore delicious recipes from food lovers around the world
              </p>
              
              {/* Search component */}
              <SearchBar />
            </div>

            {/* Stats Banner */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-orange-600">{recipes.length}</p>
                <p className="text-sm text-gray-600 mt-1">Recipes</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-rose-600">{recipes.reduce((sum, r) => sum + r.likes, 0)}</p>
                <p className="text-sm text-gray-600 mt-1">Total Likes</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-purple-600">12</p>
                <p className="text-sm text-gray-600 mt-1">Chefs</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-blue-600">24/7</p>
                <p className="text-sm text-gray-600 mt-1">Available</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recipes Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-gray-900">Featured Recipes</h3>
            <button className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2">
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-gradient-to-r from-orange-500 to-rose-500 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h3 className="text-4xl font-bold mb-4">Ready to Share Your Recipe?</h3>
            <p className="text-xl mb-8 text-orange-50">Join our community of food lovers and share your culinary masterpieces</p>
            <Link 
              href="/add-recipe"
              className="inline-block px-8 py-4 bg-white text-orange-600 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all"
            >
              Get Started Now
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-lg font-bold mb-4">Recipe Share</h4>
                <p className="text-gray-400 text-sm">
                  Discover and share amazing recipes from around the world.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
                  <li><Link href="/add-recipe" className="hover:text-orange-400 transition-colors">Add Recipe</Link></li>
                  <li><Link href="/dashboard" className="hover:text-orange-400 transition-colors">Dashboard</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Categories</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-orange-400 transition-colors">Italian</a></li>
                  <li><a href="#" className="hover:text-orange-400 transition-colors">Desserts</a></li>
                  <li><a href="#" className="hover:text-orange-400 transition-colors">Quick Meals</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Connect</h4>
                <p className="text-gray-400 text-sm mb-4">Follow us on social media</p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span>𝕏</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                    <span>📷</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 Recipe Share. Built with Next.js 15 - Optimized for Vercel</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
