import { NextRequest, NextResponse } from 'next/server'

// Configure Edge Runtime for this route
export const runtime = 'edge'

// API Route Handler with caching
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q') || ''

  // Simulate searching recipes
  const mockResults = [
    { id: '1', title: 'Classic Margherita Pizza', match: 'pizza' },
    { id: '2', title: 'Creamy Pasta Carbonara', match: 'pasta' },
    { id: '3', title: 'Chocolate Lava Cake', match: 'chocolate' },
  ].filter(recipe => 
    query === '' || 
    recipe.title.toLowerCase().includes(query.toLowerCase()) ||
    recipe.match.toLowerCase().includes(query.toLowerCase())
  )

  return NextResponse.json(
    {
      success: true,
      query,
      results: mockResults,
      timestamp: new Date().toISOString(),
      runtime: 'edge'
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
        'X-Edge-Runtime': 'true'
      }
    }
  )
}

// POST handler for search suggestions
export async function POST(request: NextRequest) {
  const body = await request.json()
  const { query } = body

  // Return search suggestions
  const suggestions = [
    'pizza',
    'pasta',
    'chocolate',
    'salad',
    'soup',
    'dessert'
  ].filter(s => s.includes(query?.toLowerCase() || ''))

  return NextResponse.json({
    success: true,
    suggestions,
    runtime: 'edge'
  })
}
