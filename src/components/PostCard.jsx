import { Link } from 'react-router-dom'

function PostCard({ post }) {
  const excerpt =
    post.body.length > 150
      ? `${post.body.slice(0, 150)}...`
      : post.body

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-black">
          Article
        </span>

        <span className="text-xs text-slate-400">
          Post {post.id}
        </span>
      </div>

      <h2 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-indigo-600">
        {post.title}
      </h2>

      <p className="mb-6 flex-1 text-sm leading-7 text-slate-500">
        {excerpt}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-400">
          By {post.author || `Author ${post.userId}`}
        </span>

        <Link
          to={`/posts/${post.id}`}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Read article →
        </Link>
      </div>
    </article>
  )
}

export default PostCard