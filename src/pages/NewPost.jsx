import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../services/postService'

function NewPost() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    body: '',
  })

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))
  }

  function validateForm() {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Please enter an article title.'
    } else if (formData.title.trim().length < 5) {
      newErrors.title = 'Title must contain at least 5 characters.'
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Please enter your name.'
    } else if (formData.author.trim().length < 2) {
      newErrors.author = 'Name must contain at least 2 characters.'
    }

    if (!formData.body.trim()) {
      newErrors.body = 'Please enter your article content.'
    } else if (formData.body.trim().length < 20) {
      newErrors.body = 'Article must contain at least 20 characters.'
    }

    return newErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm()

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)

    createPost({
      title: formData.title.trim(),
      author: formData.author.trim(),
      body: formData.body.trim(),
      userId: 1,
    })

    navigate('/')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10">
        

        <h1 className="text-4xl font-extrabold text-slate-900">
          Create a New Article
        </h1>

        <p className="mt-3 text-slate-500">
          Write something meaningful and share it with our readers.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Article Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter an interesting title"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error' : undefined}
            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-4 ${
              errors.title
                ? 'border-red-400 focus:ring-red-100'
                : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />

          {errors.title && (
            <p id="title-error" className="mt-2 text-sm text-red-600">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="author"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Your Name
          </label>

          <input
            id="author"
            name="author"
            type="text"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter your name"
            aria-invalid={Boolean(errors.author)}
            aria-describedby={errors.author ? 'author-error' : undefined}
            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-4 ${
              errors.author
                ? 'border-red-400 focus:ring-red-100'
                : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />

          {errors.author && (
            <p id="author-error" className="mt-2 text-sm text-red-600">
              {errors.author}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="body"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Article Content
          </label>

          <textarea
            id="body"
            name="body"
            rows="9"
            value={formData.body}
            onChange={handleChange}
            placeholder="Start writing your article..."
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? 'body-error' : undefined}
            className={`w-full resize-y rounded-xl border px-4 py-3 outline-none transition focus:ring-4 ${
              errors.body
                ? 'border-red-400 focus:ring-red-100'
                : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
            }`}
          />

          {errors.body && (
            <p id="body-error" className="mt-2 text-sm text-red-600">
              {errors.body}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-black px-7 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Publishing...' : 'Publish Article'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default NewPost