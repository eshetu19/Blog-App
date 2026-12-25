import { NavLink } from 'react-router-dom'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]

function Navbar() {
  const linkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? ' text-green-200'
        : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <NavLink to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
          Blog
        </NavLink>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/new"
            className="rounded-2xl bg-black px-6 py-2 text-sm font-semibold text-white transition hover:bg-gray-600"
          >
            Write a Post
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar