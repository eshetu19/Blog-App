const API_URL = 'https://jsonplaceholder.typicode.com/posts'

let createdPosts = []

export async function getPosts(signal) {
  const response = await fetch(API_URL, { signal })

  if (!response.ok) {
    throw new Error('Unable to load blog posts. Please try again.')
  }

  const posts = await response.json()

  return [...createdPosts, ...posts]
}

export async function getPostById(id, signal) {
  const localPost = createdPosts.find(
    (post) => String(post.id) === String(id)
  )

  if (localPost) {
    return localPost
  }

  const response = await fetch(`${API_URL}/${id}`, { signal })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Unable to load this post. Please try again.')
  }

  return response.json()
}

export function createPost(post) {
  const newPost = {
    ...post,
    id: `local-${Date.now()}`,
  }

  createdPosts.unshift(newPost)

  return newPost
}