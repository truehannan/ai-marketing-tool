import CopyButton from '../CopyButton'

function FacebookCard({ data }) {
  if (!data) return null

  const fullText = `${data.post}\n\n${data.hashtags}`

  return (
    <div className="rounded-xl overflow-hidden border border-blue-500/20 bg-gradient-to-b from-blue-950/40 to-gray-900">
      {/* Platform Header */}
      <div className="px-5 py-3.5 border-b border-blue-500/20 flex items-center justify-between bg-blue-950/30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-blue-300">Facebook Post</span>
            <p className="text-[11px] text-blue-400/60">Community & Engagement</p>
          </div>
        </div>
        <CopyButton text={fullText} className="bg-blue-900/50 hover:bg-blue-800/50 text-blue-300 hover:text-blue-200" />
      </div>

      {/* Post Content */}
      <div className="p-5 space-y-4">
        {/* Mock post header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/30"></div>
          <div>
            <div className="text-sm font-medium text-gray-200">Your Brand Page</div>
            <div className="text-xs text-gray-500">Just now · &#127758;</div>
          </div>
        </div>

        {/* Post text */}
        <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
          {data.post}
        </p>

        {/* Hashtags */}
        <p className="text-sm text-blue-400/80">
          {data.hashtags}
        </p>

        {/* Mock engagement bar */}
        <div className="pt-3 border-t border-blue-500/10 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">&#128077; Like</span>
            <span className="flex items-center gap-1">&#128172; Comment</span>
            <span className="flex items-center gap-1">&#8635; Share</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FacebookCard
