// Server actions for handling recipe operations
'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

export interface Recipe {
  id: string
  title: string
  description: string
  ingredients: string[]
  instructions: string[]
  image: string
  cookTime: string
  difficulty: string
  likes: number
}

// In-memory storage (in production, this would be a database)
const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    description: 'Authentic Italian pizza with fresh mozzarella, tomatoes, and basil',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Fresh basil', 'Olive oil', 'Salt'],
    instructions: [
      'Preheat oven to 475°F (245°C)',
      'Roll out pizza dough',
      'Spread tomato sauce evenly',
      'Add mozzarella cheese',
      'Bake for 12-15 minutes',
      'Top with fresh basil and olive oil'
    ],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80',
    cookTime: '25 min',
    difficulty: 'Easy',
    likes: 42
  },
  {
    id: '2',
    title: 'Creamy Pasta Carbonara',
    description: 'Rich and creamy Italian pasta with bacon and parmesan',
    ingredients: ['Spaghetti', 'Bacon', 'Eggs', 'Parmesan cheese', 'Black pepper', 'Salt'],
    instructions: [
      'Cook pasta according to package',
      'Fry bacon until crispy',
      'Mix eggs with parmesan',
      'Combine hot pasta with bacon',
      'Add egg mixture off heat',
      'Season and serve immediately'
    ],
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80',
    cookTime: '20 min',
    difficulty: 'Medium',
    likes: 38
  },
  {
    id: '3',
    title: 'Chocolate Lava Cake',
    description: 'Decadent molten chocolate dessert with a gooey center',
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour', 'Vanilla extract'],
    instructions: [
      'Melt chocolate and butter',
      'Whisk eggs and sugar',
      'Combine and add flour',
      'Pour into greased ramekins',
      'Bake at 425°F for 12 minutes',
      'Serve warm with ice cream'
    ],
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80',
    cookTime: '30 min',
    difficulty: 'Hard',
    likes: 56
  }
]

export async function getRecipes() {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 100))
  return recipes
}

export async function getRecipeById(id: string) {
  await new Promise(resolve => setTimeout(resolve, 100))
  return recipes.find(recipe => recipe.id === id)
}

export async function addRecipe(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const ingredients = (formData.get('ingredients') as string).split('\n').filter(i => i.trim())
  const instructions = (formData.get('instructions') as string).split('\n').filter(i => i.trim())
  const cookTime = formData.get('cookTime') as string
  const difficulty = formData.get('difficulty') as string
  const image = formData.get('image') as string

  const newRecipe: Recipe = {
    id: Date.now().toString(),
    title,
    description,
    ingredients,
    instructions,
    image: image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&q=80',
    cookTime,
    difficulty,
    likes: 0
  }

  recipes.push(newRecipe)
  
  // Revalidate the recipes page to show new data
  revalidatePath('/')
  
  return { success: true, id: newRecipe.id }
}

export async function likeRecipe(id: string) {
  const recipe = recipes.find(r => r.id === id)
  if (recipe) {
    recipe.likes++
    revalidatePath('/')
    revalidatePath(`/recipe/${id}`)
    return { success: true, likes: recipe.likes }
  }
  return { success: false }
}

export async function setUserAuthentication(authenticated: boolean) {
  const cookieStore = await cookies()
  
  if (authenticated) {
    cookieStore.set('user-token', 'demo-token-123', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7 // 1 week
    })
  } else {
    cookieStore.delete('user-token')
  }
  
  return { success: true }
}
