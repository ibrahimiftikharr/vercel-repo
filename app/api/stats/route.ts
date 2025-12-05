import { NextRequest, NextResponse } from 'next/server'

// Edge Runtime for fast response times
export const runtime = 'edge'

// GET handler to fetch recipe statistics
export async function GET() {
  // Simulated stats data
  const stats = {
    totalRecipes: 3,
    totalLikes: 136,
    mostPopular: 'Chocolate Lava Cake',
    recentActivity: [
      { action: 'Recipe added', time: '2 hours ago' },
      { action: 'Recipe liked', time: '3 hours ago' },
      { action: 'New user joined', time: '5 hours ago' }
    ],
    categories: {
      Italian: 2,
      Desserts: 1
    }
  }

  return NextResponse.json(
    {
      success: true,
      data: stats,
      cached: true
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        'X-Edge-Runtime': 'true'
      }
    }
  )
}
