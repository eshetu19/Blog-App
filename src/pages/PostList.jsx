import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../services/postService'
import PostCard from '../components/PostCard'
import Loading from '../components/Loading'

function PostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPosts() {
      try {
        setLoading(true)
        setError('')

        const data = await getPosts(controller.signal)

        setPosts(data)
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

    fetchPosts()

    return () => controller.abort()
  }, [retry])

  return (
    <div>
      <section className="mb-12 rounded-3xl bg-white px-6 py-14 text-black sm:px-12 sm:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-black">
          Welcome Blog 
        </p>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          Ideas worth sharing. Stories worth reading.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-black">
          Discover interesting articles, explore different perspectives,
          and share your own thoughts with the world.
        </p>

        <Link
          to="/new"
          className="mt-8 inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-indigo-50"
        >
          Start Writing
        </Link>
      </section>

      <section>
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            

            <h2 className="text-3xl font-bold text-slate-900">
              Latest Articles
            </h2>
          </div>

          {!loading && !error && (
            <p className="text-sm text-slate-500">
              {posts.length} articles available
            </p>
          )}
        </div>

        {loading && <Loading message="Loading articles..." />}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <h3 className="text-lg font-bold text-red-700">
              Something went wrong
            </h3>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <button
              onClick={() => setRetry((value) => value + 1)}
              className="mt-5 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h3 className="text-xl font-bold text-slate-800">
              No articles yet
            </h3>

            <p className="mt-2 text-slate-500">
              Be the first to publish an article.
            </p>

            <Link
              to="/new"
              className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Create an Article
            </Link>
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default PostList