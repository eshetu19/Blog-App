import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-black tracking-tight text-black">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-slate-900">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-slate-500">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
      >
        Return Home
      </Link>
    </div>
  )
}

export default NotFound