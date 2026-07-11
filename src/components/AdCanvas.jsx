import FacebookCard from './cards/FacebookCard'
import InstagramCard from './cards/InstagramCard'
import TwitterCard from './cards/TwitterCard'
import LinkedInCard from './cards/LinkedInCard'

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
          <p className="text-gray-400 text-sm">Crafting your platform creatives...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center h-96 border-2 border-dashed border-gray-800 rounded-xl">
        <div className="text-center space-y-3 px-8">
          <div className="text-5xl">&#9997;&#65039;</div>
          <p className="text-gray-400 text-lg font-medium">Your Creative Hub</p>
          <p className="text-gray-500 text-sm max-w-sm">
            Enter details on the left to generate platform-ready written creatives for Facebook, Instagram, X, and LinkedIn
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
          4 Creatives Generated
        </span>
      </div>

      <FacebookCard data={result.facebook} />
      <InstagramCard data={result.instagram} />
      <TwitterCard data={result.twitter} />
      <LinkedInCard data={result.linkedin} />
    </div>
  )
}

export default AdCanvas
