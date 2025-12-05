'use client'

import Image from 'next/image'
import Link from 'next/link'
import { likeRecipe } from '../actions'
import { useState, useTransition } from 'react'

interface Recipe {
  id: string
  title: string
  description: string
  image: string
  cookTime: string
  difficulty: string
  likes: number
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [likes, setLikes] = useState(recipe.likes)
  const [isPending, startTransition] = useTransition()
  const [hasLiked, setHasLiked] = useState(false)

  const handleLike = () => {
    if (hasLiked) return
    
    startTransition(async () => {
      const result = await likeRecipe(recipe.id)
      if (result.success && result.likes) {
        setLikes(result.likes)
        setHasLiked(true)
      }
    })
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <Link href={`/recipe/${recipe.id}`} className="block relative h-56 overflow-hidden">
        {/* Optimized Image with Next.js Image component */}
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          priority={false}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Difficulty Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
          recipe.difficulty === 'Easy' ? 'bg-green-500' :
          recipe.difficulty === 'Medium' ? 'bg-yellow-500' :
          'bg-red-500'
        } text-white`}>
          {recipe.difficulty}
        </div>
      </Link>

      <div className="p-6">
        <Link href={`/recipe/${recipe.id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
            {recipe.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {recipe.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{recipe.cookTime}</span>
          </div>

          <button
            onClick={handleLike}
            disabled={isPending || hasLiked}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
              hasLiked 
                ? 'bg-rose-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-rose-100 hover:text-rose-600'
            } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg 
              className={`w-5 h-5 ${hasLiked ? 'fill-current' : ''}`} 
              fill={hasLiked ? "currentColor" : "none"} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="font-semibold">{likes}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
