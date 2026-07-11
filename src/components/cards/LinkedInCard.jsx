import CopyButton from '../CopyButton'

function LinkedInCard({ data }) {
  if (!data) return null

  const fullText = `${data.headline}\n\n${data.post}`

  return (
    <div className="rounded-xl overflow-hidden border border-sky-500/20 bg-gradient-to-b from-sky-950/30 to-gray-900">
      {/* Platform Header */}
      <div className="px-5 py-3.5 border-b border-sky-500/20 flex items-center justify-between bg-sky-950/20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-sky-700 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-sky-300">LinkedIn Post</span>
            <p className="text-[11px] text-sky-400/60">Professional & Insightful</p>
          </div>
        </div>
        <CopyButton text={fullText} className="bg-sky-900/50 hover:bg-sky-800/50 text-sky-300 hover:text-sky-200" />
      </div>

      {/* Post Content */}
      <div className="p-5 space-y-4">
        {/* Mock profile header */}
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-sky-900/30 border border-sky-500/20 shrink-0"></div>
          <div>
            <div className="text-sm font-semibold text-gray-200">Your Name</div>
            <p className="text-xs text-gray-400 leading-snug">{data.headline}</p>
            <p className="text-[11px] text-gray-500 mt-0.5">1h · &#127758;</p>
          </div>
        </div>

        {/* Post text */}
        <div className="pl-0">
          <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
            {data.post}
          </p>
        </div>

        {/* Mock engagement bar */}
        <div className="pt-3 border-t border-sky-500/10 space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">&#128077; 47</span>
            <span>·</span>
            <span>12 comments</span>
            <span>·</span>
            <span>3 reposts</span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-sky-500/10">
            <span>&#128077; Like</span>
            <span>&#128172; Comment</span>
            <span>&#128257; Repost</span>
            <span>&#9993;&#65039; Send</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LinkedInCard
