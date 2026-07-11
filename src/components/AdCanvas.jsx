import AdCard from './AdCard'

function AdCanvas({ result, loading }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-500/10">
            <svg className="animate-spin h-8 w-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-gray-400 text-sm">Generating your brand kit...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center h-96 border-2 border-dashed border-gray-800 rounded-xl">
        <div className="text-center space-y-3 px-8">
          <div className="text-5xl">&#127912;</div>
          <p className="text-gray-400 text-lg font-medium">Your Ad Preview Canvas</p>
          <p className="text-gray-500 text-sm max-w-sm">
            Enter details on the left to spin up your automated ad campaign
          </p>
        </div>
      </div>
    )
  }

  const { branding, ads } = result

  return (
    <div className="space-y-6">
      {/* Vibe Summary Badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium px-3 py-1 rounded-full border"
          style={{
            backgroundColor: branding.colors.primary + '15',
            borderColor: branding.colors.primary + '40',
            color: branding.colors.primary
          }}>
          Vibe: {branding.vibe_summary}
        </span>
        <div className="flex gap-1">
          {Object.entries(branding.colors).map(([key, color]) => (
            <div
              key={key}
              className="w-5 h-5 rounded-full border border-gray-700"
              style={{ backgroundColor: color }}
              title={`${key}: ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Instagram / Meta Post Card */}
      <AdCard
        title="Instagram / Meta Post"
        icon="&#128247;"
        aspectClass="aspect-square"
        colors={branding.colors}
        copyText={`${ads.headline}\n\n${ads.instagram_caption}`}
      >
        <div
          className="aspect-square rounded-lg p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
          style={{ backgroundColor: branding.colors.primary }}
        >
          <div className="absolute inset-0 opacity-10"
            style={{
              background: `radial-gradient(circle at 30% 70%, ${branding.colors.secondary}, transparent 50%), radial-gradient(circle at 70% 30%, ${branding.colors.background}, transparent 50%)`
            }}
          />
          <div className="relative z-10 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold leading-tight" style={{ color: branding.colors.background }}>
              {ads.headline}
            </h3>
            <p className="text-sm sm:text-base opacity-90 max-w-xs" style={{ color: branding.colors.background }}>
              {ads.instagram_caption}
            </p>
          </div>
        </div>
      </AdCard>

      {/* X / Twitter Banner Card */}
      <AdCard
        title="X / Twitter Banner"
        icon="&#128038;"
        aspectClass="aspect-[3/1]"
        colors={branding.colors}
        copyText={ads.twitter_x_post}
      >
        <div
          className="aspect-[3/1] rounded-lg p-6 flex items-center justify-center text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${branding.colors.primary}, ${branding.colors.secondary})`
          }}
        >
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.1) 35px, rgba(255,255,255,0.1) 70px)'
            }}
          />
          <p className="relative z-10 text-lg sm:text-xl font-bold max-w-lg" style={{ color: branding.colors.background }}>
            {ads.twitter_x_post}
          </p>
        </div>
      </AdCard>

      {/* Mobile Display Banner */}
      <AdCard
        title="Mobile Display Banner"
        icon="&#128241;"
        aspectClass="aspect-[4/3]"
        colors={branding.colors}
        copyText={ads.headline}
      >
        <div
          className="aspect-[4/3] rounded-lg p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
          style={{ backgroundColor: branding.colors.background }}
        >
          <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: branding.colors.primary }} />
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold" style={{ color: branding.colors.text }}>
              {ads.headline}
            </h3>
            <p className="text-sm" style={{ color: branding.colors.text + 'cc' }}>
              {ads.instagram_caption}
            </p>
            <button
              className="px-6 py-2.5 rounded-full font-semibold text-sm transition hover:opacity-90"
              style={{
                backgroundColor: branding.colors.primary,
                color: branding.colors.background
              }}
            >
              Get Started Now
            </button>
          </div>
        </div>
      </AdCard>
    </div>
  )
}

export default AdCanvas
