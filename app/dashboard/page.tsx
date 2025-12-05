'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { setUserAuthentication } from '../actions'

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Fetch stats from our Edge Runtime API
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data.data))
      .catch(console.error)
  }, [])

  const handleLogin = async () => {
    await setUserAuthentication(true)
    setIsAuthenticated(true)
  }

  const handleLogout = async () => {
    await setUserAuthentication(false)
    setIsAuthenticated(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <span className="text-2xl">🍳</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                  Recipe Share
                </h1>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all font-medium"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={handleLogin}
                  className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all font-medium"
                >
                  Login
                </button>
              )}
              <Link 
                href="/"
                className="text-gray-700 hover:text-orange-600 transition-colors font-medium flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">Overview of your Recipe Share community</p>
        </div>

        {stats ? (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">📚</span>
                  <span className="text-xs font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                    Active
                  </span>
                </div>
                <p className="text-3xl font-bold text-gray-900">{stats.totalRecipes}</p>
                <p className="text-sm text-gray-600 mt-1">Total Recipes</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">❤️</span>
                  <span className="text-xs font-semibold text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
                    +12%
                  </span>
                </div>
                <p className="text-3xl font-bold text-gray-900">{stats.totalLikes}</p>
                <p className="text-sm text-gray-600 mt-1">Total Likes</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">🌟</span>
                  <span className="text-xs font-semibold text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full">
                    Trending
                  </span>
                </div>
                <p className="text-lg font-bold text-gray-900">{stats.mostPopular}</p>
                <p className="text-sm text-gray-600 mt-1">Most Popular</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">🔥</span>
                  <span className="text-xs font-semibold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                    Live
                  </span>
                </div>
                <p className="text-3xl font-bold text-gray-900">24/7</p>
                <p className="text-sm text-gray-600 mt-1">Edge Runtime</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="text-3xl">📊</span>
                Recent Activity
              </h3>
              <div className="space-y-4">
                {stats.recentActivity.map((activity: any, index: number) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-rose-50 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                      <span className="font-medium text-gray-900">{activity.action}</span>
                    </div>
                    <span className="text-sm text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <span className="text-3xl">🏷️</span>
                Recipe Categories
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(stats.categories).map(([category, count]) => (
                  <div 
                    key={category}
                    className="p-4 bg-gradient-to-br from-orange-100 to-rose-100 rounded-xl text-center hover:shadow-md transition-shadow"
                  >
                    <p className="text-2xl font-bold text-gray-900">{count as number}</p>
                    <p className="text-sm text-gray-600 mt-1">{category}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Middleware Demo */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-3xl">🛡️</span>
                Middleware Protection
              </h3>
              <p className="text-blue-50 mb-4">
                This dashboard route is protected by Next.js Middleware. 
                {isAuthenticated 
                  ? " You're authenticated and can access this page!" 
                  : " Click login to authenticate (demo mode)."}
              </p>
              <div className="flex gap-4 text-sm">
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  ✓ Authentication Check
                </div>
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  ✓ Custom Headers
                </div>
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg">
                  ✓ Route Protection
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500"></div>
          </div>
        )}
      </main>
    </div>
  )
}
