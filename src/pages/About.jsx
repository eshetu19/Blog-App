import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="mx-auto max-w-4xl py-10">
      <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-14">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-black">
          About Blog
        </p>

        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
          A place where every idea deserves a voice.
        </h1>

        <p className="mt-8 text-lg leading-9 text-slate-600">
          Blog is a simple blogging platform designed to make sharing
          ideas and discovering interesting stories easy.
        </p>

        <p className="mt-5 leading-8 text-slate-500">
          Whether you enjoy reading, writing, or exploring different
          perspectives, our platform gives you a place to express yourself
          and connect with ideas.
        </p>

        <Link
          to="/new"
          className="mt-8 inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Write Your First Article
        </Link>
      </div>
    </section>
  )
}

export default About