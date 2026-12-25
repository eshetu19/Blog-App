import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPostById } from '../services/postService'
import Loading from '../components/Loading'

function PostDetail() {
  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPost() {
      try {
        setLoading(true)
        setError('')
        setPost(null)

        const data = await getPostById(id, controller.signal)

        setPost(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchPost()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return <Loading message="Loading article..." />
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Unable to load article
        </h2>

        <p className="mt-3 text-slate-500">{error}</p>

        <Link
          to="/"
          className="mt-6 inline-block text-indigo-600 hover:underline"
        >
          Back to articles
        </Link>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-3xl font-bold text-slate-900">
          Article Not Found
        </h2>

        <p className="mt-3 text-slate-500">
          The article you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-8 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800"
      >
        ← Back to articles
      </Link>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-12">
        <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600">
          ARTICLE
        </span>

        <h1 className="mt-8 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-6 border-b border-slate-100 pb-6 text-sm text-slate-500">
          Written by {post.author || `Author ${post.userId}`}
        </div>

        <div className="mt-8 whitespace-pre-line text-base leading-9 text-slate-600 sm:text-lg">
          {post.body}
        </div>
      </div>
    </article>
  )
}

export default PostDetail