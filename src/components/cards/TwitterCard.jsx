import CopyButton from '../CopyButton'

function TwitterCard({ data }) {
  if (!data) return null

  const fullText = `${data.tweet}\n\n---\n\n${data.thread_hook}`

  return (
    <div className="rounded-xl overflow-hidden border border-gray-700/50 bg-gradient-to-b from-gray-900 to-gray-900">
      {/* Platform Header */}
      <div className="px-5 py-3.5 border-b border-gray-700/50 flex items-center justify-between bg-black/30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center border border-gray-700">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-200">X / Twitter</span>
            <p className="text-[11px] text-gray-500">Punchy & Viral</p>
          </div>
        </div>
        <CopyButton text={fullText} className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-gray-100" />
      </div>

      {/* Tweet Content */}
      <div className="p-5 space-y-4">
        {/* Main Tweet */}
        <div className="border border-gray-700/50 rounded-xl p-4 bg-black/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 shrink-0"></div>
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-200">Your Brand</span>
                <span className="text-xs text-gray-500">@yourbrand</span>
                <span className="text-xs text-gray-600">· now</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {data.tweet}
              </p>
              {/* Mock engagement */}
              <div className="flex items-center gap-6 pt-3 text-xs text-gray-600">
                <span>&#128172; 24</span>
                <span>&#128257; 182</span>
                <span>&#9825; 1.2K</span>
                <span>&#128202; 45K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Thread Hook */}
        <div className="border border-gray-700/50 rounded-xl p-4 bg-black/20 relative">
          <div className="absolute -top-3 left-7 w-0.5 h-3 bg-gray-700"></div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700 shrink-0"></div>
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-200">Your Brand</span>
                <span className="text-xs text-gray-500">@yourbrand</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {data.thread_hook}
              </p>
              <p className="text-xs text-blue-400 pt-1">Show this thread</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TwitterCard
