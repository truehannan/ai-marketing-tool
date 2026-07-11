function Header() {
  return (
    <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="mr-2">&#9889;</span>
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            BrandPulse
          </span>
        </h1>
        <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
          Cloudflare Workers AI Powered
        </span>
      </div>
    </header>
  )
}

export default Header
