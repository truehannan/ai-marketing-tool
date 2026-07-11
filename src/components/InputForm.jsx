import { useState } from 'react'

const AUDIENCES = [
  'Student Builders',
  'SaaS Founders',
  'Fitness Enthusiasts',
  'Busy Professionals',
  'General Consumers',
]

function InputForm({ onGenerate, loading }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [audience, setAudience] = useState(AUDIENCES[0])
  const [includeEmoji, setIncludeEmoji] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !description.trim()) return
    onGenerate({ name, description, audience, includeEmoji })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-gray-100">Product Details</h2>

        <div>
          <label htmlFor="product-name" className="block text-sm font-medium text-gray-300 mb-1.5">
            Product Name
          </label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Devinos"
            className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            required
          />
        </div>

        <div>
          <label htmlFor="product-desc" className="block text-sm font-medium text-gray-300 mb-1.5">
            Product Description
          </label>
          <textarea
            id="product-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., A modern social and community platform designed for student builders and indie hackers."
            rows={4}
            className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
            required
          />
        </div>

        <div>
          <label htmlFor="target-audience" className="block text-sm font-medium text-gray-300 mb-1.5">
            Target Audience
          </label>
          <select
            id="target-audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          >
            {AUDIENCES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input
            id="emoji-hooks"
            type="checkbox"
            checked={includeEmoji}
            onChange={(e) => setIncludeEmoji(e.target.checked)}
            className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-gray-900"
          />
          <label htmlFor="emoji-hooks" className="text-sm text-gray-300">
            Include Emoji Hooks
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !name.trim() || !description.trim()}
          className="w-full py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 disabled:cursor-not-allowed text-white font-semibold transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            'Generate Brand Kit'
          )}
        </button>
      </div>
    </form>
  )
}

export default InputForm
